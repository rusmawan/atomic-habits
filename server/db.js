/* Ban Kota — SQLite data layer.
   Model: admins own a habit catalog (templates) and assign habits to users
   (scope 'all' = everyone, or 'assigned' = explicit list). Users check habits
   off; each check-in is a per-user log. Schema is versioned via a migration runner. */
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");
const bcrypt = require("bcryptjs");

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(path.join(DATA_DIR, "bankota.db"));
db.pragma("journal_mode = WAL");

// ---- Migration runner -------------------------------------------------------
// FK off during migrations so table rebuilds (rename/copy/drop) don't trip
// cascade rules; re-enabled afterwards for normal operation.
db.pragma("foreign_keys = OFF");
db.exec(`CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`);
function schemaVersion() {
  const r = db.prepare("SELECT value FROM meta WHERE key = 'schema_version'").get();
  return r ? Number(r.value) : 0;
}
function setSchemaVersion(v) {
  db.prepare("INSERT INTO meta (key, value) VALUES ('schema_version', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(String(v));
}

const migrations = [
  // 1 — original self-serve schema (no-op on DBs already at this shape).
  () => db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL, title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Health',
      icon TEXT NOT NULL DEFAULT 'Target',
      archived INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      day TEXT NOT NULL, UNIQUE(habit_id, day)
    );
  `),
  // 2 — admin-owned templates + assignments + per-user logs. Migrates old rows:
  //     each old habit becomes an 'assigned' template owned by its user, with an
  //     assignment + logs carrying that user's id so streaks survive intact.
  () => db.exec(`
    ALTER TABLE habits RENAME TO habits_old;
    ALTER TABLE logs RENAME TO logs_old;
    CREATE TABLE habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      type TEXT NOT NULL, title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Health',
      icon TEXT NOT NULL DEFAULT 'Target',
      scope TEXT NOT NULL DEFAULT 'assigned',     -- 'all' | 'assigned'
      archived INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(habit_id, user_id)
    );
    CREATE TABLE logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      habit_id INTEGER NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
      day TEXT NOT NULL, UNIQUE(user_id, habit_id, day)
    );
    INSERT INTO habits (id, created_by, type, title, category, icon, scope, archived, created_at)
      SELECT id, user_id, type, title, category, icon, 'assigned', archived, created_at FROM habits_old;
    INSERT INTO assignments (habit_id, user_id) SELECT id, user_id FROM habits_old;
    INSERT INTO logs (user_id, habit_id, day)
      SELECT h.user_id, l.habit_id, l.day FROM logs_old l JOIN habits_old h ON h.id = l.habit_id;
    DROP TABLE logs_old;
    DROP TABLE habits_old;
    CREATE INDEX IF NOT EXISTS idx_assign_user ON assignments(user_id);
    CREATE INDEX IF NOT EXISTS idx_assign_habit ON assignments(habit_id);
    CREATE INDEX IF NOT EXISTS idx_logs_user_habit ON logs(user_id, habit_id);
  `),
  // 3 — record when each check-in happened (for the admin activity feed).
  () => db.exec(`ALTER TABLE logs ADD COLUMN created_at TEXT;`),
];

(function migrate() {
  const from = schemaVersion();
  for (let v = from; v < migrations.length; v++) {
    const run = db.transaction(() => { migrations[v](); setSchemaVersion(v + 1); });
    run();
    console.log(`[db] migrated to schema v${v + 1}`);
  }
})();
db.pragma("foreign_keys = ON");

// ---- Seed a default admin so the deployment is usable on first boot ----------
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@bankota.app").toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "changeme123";
const ADMIN_NAME = process.env.ADMIN_NAME || "Admin";
if (!db.prepare("SELECT 1 FROM users WHERE email = ?").get(ADMIN_EMAIL)) {
  db.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?,?,?, 'admin')")
    .run(ADMIN_EMAIL, ADMIN_NAME, bcrypt.hashSync(ADMIN_PASSWORD, 10));
  console.log(`[seed] created admin ${ADMIN_EMAIL}`);
}

// ---- Helpers ----------------------------------------------------------------
const today = () => new Date().toISOString().slice(0, 10);

function dateMinus(dStr, n) {
  const d = new Date(dStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

// Consecutive-day streak for one user+habit ending today (or yesterday, so the
// streak isn't "lost" merely because today isn't checked yet).
function streakFor(userId, habitId) {
  const rows = db.prepare("SELECT day FROM logs WHERE user_id = ? AND habit_id = ? ORDER BY day DESC").all(userId, habitId);
  const days = new Set(rows.map((r) => r.day));
  const t = today();
  let cursor = days.has(t) ? t : dateMinus(t, 1);
  if (!days.has(cursor)) return 0;
  let streak = 0;
  while (days.has(cursor)) { streak++; cursor = dateMinus(cursor, 1); }
  return streak;
}

// All non-archived habits visible to a user: scope 'all' ∪ explicit assignments.
function habitsForUser(userId) {
  return db.prepare(`
    SELECT * FROM habits
    WHERE archived = 0 AND (scope = 'all' OR id IN (SELECT habit_id FROM assignments WHERE user_id = ?))
    ORDER BY created_at DESC`).all(userId);
}

function isAssigned(userId, habitId) {
  return !!db.prepare(`
    SELECT 1 FROM habits
    WHERE id = ? AND archived = 0 AND (scope = 'all' OR id IN (SELECT habit_id FROM assignments WHERE user_id = ?))`)
    .get(habitId, userId);
}

// Shape a habit row + this user's status for `day` (streak is always vs today).
function decorateHabit(h, userId, day = today()) {
  const markedToday = !!db.prepare("SELECT 1 FROM logs WHERE user_id = ? AND habit_id = ? AND day = ?").get(userId, h.id, day);
  const streak = streakFor(userId, h.id);
  const totalDone = db.prepare("SELECT COUNT(*) c FROM logs WHERE user_id = ? AND habit_id = ?").get(userId, h.id).c;
  return {
    id: h.id, type: h.type, title: h.title, category: h.category, icon: h.icon,
    scope: h.scope, createdAt: h.created_at,
    doneToday: h.type === "build" ? markedToday : undefined,
    safeToday: h.type === "break" ? markedToday : undefined,
    streak: h.type === "build" ? streak : undefined,
    cleanDays: h.type === "break" ? streak : undefined,
    totalDone,
  };
}

module.exports = { db, today, dateMinus, streakFor, habitsForUser, isAssigned, decorateHabit };
