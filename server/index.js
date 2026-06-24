/* Ban Kota — habit tracker server. REST API + static SPA.
   Model: admins manage a habit catalog and assign habits; users check them off. */
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db, today, dateMinus, streakFor, habitsForUser, isAssigned, decorateHabit } = require("./db");

const PORT = process.env.PORT || 8080;
const JWT_SECRET = process.env.JWT_SECRET || "dev-insecure-secret-change-me";
const COOKIE = "bk_token";
const PROD = process.env.NODE_ENV === "production";

const log = (level, msg, extra) => console.log(JSON.stringify({ t: new Date().toISOString(), level, msg, ...extra }));

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json());
app.use(cookieParser());

// lightweight request log (skip health checks)
app.use((req, res, next) => {
  if (req.path === "/healthz") return next();
  const start = Date.now();
  res.on("finish", () => log("info", "req", { m: req.method, p: req.path, s: res.statusCode, ms: Date.now() - start }));
  next();
});

// ---------- helpers ----------
function signToken(user) { return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "30d" }); }
function setAuthCookie(res, token) {
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: PROD, maxAge: 30 * 24 * 3600 * 1000 });
}
function publicUser(u) { return { id: u.id, email: u.email, name: u.name, role: u.role, active: u.active, createdAt: u.created_at }; }
function auth(req, res, next) {
  const token = req.cookies[COOKIE];
  if (!token) return res.status(401).json({ error: "Not signed in" });
  try {
    const { id } = jwt.verify(token, JWT_SECRET);
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
    if (!user || !user.active) return res.status(401).json({ error: "Account unavailable" });
    req.user = user;
    next();
  } catch { return res.status(401).json({ error: "Session expired" }); }
}
function adminOnly(req, res, next) {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Admins only" });
  next();
}
const isEmail = (s) => typeof s === "string" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s);
const BUILD_ICONS = ["Target", "BookOpen", "Droplet", "Dumbbell", "Brain", "Moon"];
const BREAK_ICONS = ["X", "Cookie", "Smartphone", "Cigarette", "Wine", "Leaf"];

// ---------- health ----------
app.get("/healthz", (_req, res) => res.json({ ok: true }));

// ---------- auth ----------
// Public self-registration is disabled — this is a private family app; accounts
// are created by an admin (POST /api/admin/users).
app.post("/api/auth/register", (_req, res) =>
  res.status(403).json({ error: "Sign-up is disabled — ask your admin to create an account" }));

app.post("/api/auth/login", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash))
    return res.status(401).json({ error: "Wrong email or password" });
  if (!user.active) return res.status(403).json({ error: "This account has been disabled" });
  setAuthCookie(res, signToken(user));
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (_req, res) => { res.clearCookie(COOKIE); res.json({ ok: true }); });
app.get("/api/auth/me", auth, (req, res) => res.json({ user: publicUser(req.user) }));

app.patch("/api/auth/me", auth, (req, res) => {
  const name = String(req.body.name || "").trim();
  if (!name) return res.status(400).json({ error: "Tell us your name" });
  db.prepare("UPDATE users SET name = ? WHERE id = ?").run(name, req.user.id);
  res.json({ user: publicUser(db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id)) });
});

app.post("/api/auth/change-password", auth, (req, res) => {
  const current = String(req.body.current || "");
  const next = String(req.body.next || "");
  if (!bcrypt.compareSync(current, req.user.password_hash))
    return res.status(403).json({ error: "Current password is wrong" });
  if (next.length < 6) return res.status(400).json({ error: "New password needs at least 6 characters" });
  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(bcrypt.hashSync(next, 10), req.user.id);
  res.json({ ok: true });
});

app.delete("/api/auth/me", auth, (req, res) => {
  if (req.user.role === "admin" && db.prepare("SELECT COUNT(*) c FROM users WHERE role='admin'").get().c <= 1)
    return res.status(400).json({ error: "You're the last admin — promote someone else first" });
  db.prepare("DELETE FROM users WHERE id = ?").run(req.user.id);
  res.clearCookie(COOKIE);
  res.json({ ok: true });
});

// ---------- habits (current user checks off assigned habits) ----------
app.get("/api/habits", auth, (req, res) => {
  const day = /^\d{4}-\d{2}-\d{2}$/.test(req.query.date || "") && req.query.date <= today() ? req.query.date : today();
  const habits = habitsForUser(req.user.id).map((h) => decorateHabit(h, req.user.id, day));
  res.json({ day, good: habits.filter((h) => h.type === "build"), bad: habits.filter((h) => h.type === "break") });
});

app.post("/api/habits/:id/toggle", auth, (req, res) => {
  const id = Number(req.params.id);
  if (!isAssigned(req.user.id, id)) return res.status(404).json({ error: "Habit not found" });
  const day = /^\d{4}-\d{2}-\d{2}$/.test(req.body.date || "") ? req.body.date : today();
  if (day > today()) return res.status(400).json({ error: "Can't check off a future day" });
  const existing = db.prepare("SELECT 1 FROM logs WHERE user_id = ? AND habit_id = ? AND day = ?").get(req.user.id, id, day);
  if (existing) db.prepare("DELETE FROM logs WHERE user_id = ? AND habit_id = ? AND day = ?").run(req.user.id, id, day);
  else db.prepare("INSERT INTO logs (user_id, habit_id, day, created_at) VALUES (?,?,?,?)").run(req.user.id, id, day, new Date().toISOString());
  res.json({ habit: decorateHabit(db.prepare("SELECT * FROM habits WHERE id = ?").get(id), req.user.id) });
});

// 7-day strip for the dashboard.
app.get("/api/stats", auth, (req, res) => res.json({ week: historyFor(req.user.id, 7) }));
// Longer history for the heatmap.
app.get("/api/stats/history", auth, (req, res) => {
  const days = Math.min(Math.max(Number(req.query.days) || 30, 7), 120);
  res.json({ days: historyFor(req.user.id, days) });
});

function historyFor(userId, n) {
  const buildTotal = db.prepare(`
    SELECT COUNT(*) c FROM habits
    WHERE type='build' AND archived=0 AND (scope='all' OR id IN (SELECT habit_id FROM assignments WHERE user_id=?))`)
    .get(userId).c;
  const out = [];
  let day = today();
  for (let i = 0; i < n; i++) {
    const done = db.prepare(`
      SELECT COUNT(*) c FROM logs l JOIN habits h ON h.id = l.habit_id
      WHERE l.user_id = ? AND h.type='build' AND l.day = ?`).get(userId, day).c;
    out.unshift({ day, done, total: buildTotal });
    day = dateMinus(day, 1);
  }
  return out;
}

// Earned streak milestones across the user's habits.
app.get("/api/achievements", auth, (req, res) => {
  const habits = habitsForUser(req.user.id);
  const totalCheckins = db.prepare("SELECT COUNT(*) c FROM logs WHERE user_id = ?").get(req.user.id).c;
  const best = Math.max(0, ...habits.map((h) => streakFor(req.user.id, h.id)));
  const tiers = [
    { key: "first", label: "First check-in", icon: "Check", earned: totalCheckins >= 1 },
    { key: "week", label: "7-day streak", icon: "Flame", earned: best >= 7 },
    { key: "habit21", label: "21-day streak", icon: "Award", earned: best >= 21 },
    { key: "century", label: "100-day streak", icon: "TrendingUp", earned: best >= 100 },
  ];
  res.json({ best, totalCheckins, tiers });
});

// ---------- admin: habit catalog ----------
function decorateTemplate(h) {
  const assignees = db.prepare("SELECT COUNT(*) c FROM assignments WHERE habit_id = ?").get(h.id).c;
  const reach = h.scope === "all" ? db.prepare("SELECT COUNT(*) c FROM users WHERE role='user'").get().c : assignees;
  return { id: h.id, type: h.type, title: h.title, category: h.category, icon: h.icon, scope: h.scope, archived: h.archived,
    createdAt: h.created_at, assigneeCount: reach,
    assignedTo: db.prepare("SELECT user_id FROM assignments WHERE habit_id = ?").all(h.id).map((r) => r.user_id) };
}

app.get("/api/admin/habits", auth, adminOnly, (_req, res) => {
  res.json({ habits: db.prepare("SELECT * FROM habits ORDER BY archived ASC, created_at DESC").all().map(decorateTemplate) });
});

app.post("/api/admin/habits", auth, adminOnly, (req, res) => {
  const type = req.body.type === "break" ? "break" : "build";
  const title = String(req.body.title || "").trim();
  const category = String(req.body.category || "Health").trim() || "Health";
  let icon = String(req.body.icon || "").trim();
  const scope = req.body.scope === "all" ? "all" : "assigned";
  if (!title) return res.status(400).json({ error: "Give the habit a name" });
  if (!(type === "build" ? BUILD_ICONS : BREAK_ICONS).includes(icon)) icon = type === "build" ? "Target" : "X";
  const info = db.prepare("INSERT INTO habits (created_by, type, title, category, icon, scope) VALUES (?,?,?,?,?,?)")
    .run(req.user.id, type, title, category, icon, scope);
  setAssignments(info.lastInsertRowid, scope, req.body.userIds);
  res.status(201).json({ habit: decorateTemplate(db.prepare("SELECT * FROM habits WHERE id = ?").get(info.lastInsertRowid)) });
});

app.patch("/api/admin/habits/:id", auth, adminOnly, (req, res) => {
  const h = db.prepare("SELECT * FROM habits WHERE id = ?").get(req.params.id);
  if (!h) return res.status(404).json({ error: "Habit not found" });
  const title = req.body.title != null ? String(req.body.title).trim() : h.title;
  const category = req.body.category != null ? String(req.body.category).trim() : h.category;
  const icon = req.body.icon != null ? String(req.body.icon).trim() : h.icon;
  const scope = req.body.scope != null ? (req.body.scope === "all" ? "all" : "assigned") : h.scope;
  const archived = req.body.archived != null ? (req.body.archived ? 1 : 0) : h.archived;
  if (!title) return res.status(400).json({ error: "Give the habit a name" });
  db.prepare("UPDATE habits SET title=?, category=?, icon=?, scope=?, archived=? WHERE id=?")
    .run(title, category, icon, scope, archived, h.id);
  if (req.body.scope != null || req.body.userIds != null) setAssignments(h.id, scope, req.body.userIds);
  res.json({ habit: decorateTemplate(db.prepare("SELECT * FROM habits WHERE id = ?").get(h.id)) });
});

app.delete("/api/admin/habits/:id", auth, adminOnly, (req, res) => {
  const h = db.prepare("SELECT * FROM habits WHERE id = ?").get(req.params.id);
  if (!h) return res.status(404).json({ error: "Habit not found" });
  db.prepare("DELETE FROM habits WHERE id = ?").run(h.id); // cascades assignments + logs
  res.json({ ok: true });
});

app.post("/api/admin/habits/:id/assignments", auth, adminOnly, (req, res) => {
  const h = db.prepare("SELECT * FROM habits WHERE id = ?").get(req.params.id);
  if (!h) return res.status(404).json({ error: "Habit not found" });
  const scope = req.body.scope === "all" ? "all" : "assigned";
  db.prepare("UPDATE habits SET scope = ? WHERE id = ?").run(scope, h.id);
  setAssignments(h.id, scope, req.body.userIds);
  res.json({ habit: decorateTemplate(db.prepare("SELECT * FROM habits WHERE id = ?").get(h.id)) });
});

// Replace a habit's explicit assignment list (only meaningful for scope 'assigned').
function setAssignments(habitId, scope, userIds) {
  db.prepare("DELETE FROM assignments WHERE habit_id = ?").run(habitId);
  if (scope !== "assigned" || !Array.isArray(userIds)) return;
  const ins = db.prepare("INSERT OR IGNORE INTO assignments (habit_id, user_id) VALUES (?,?)");
  const valid = db.prepare("SELECT id FROM users WHERE id = ?");
  for (const uid of userIds) if (valid.get(uid)) ins.run(habitId, uid);
}

// ---------- admin: users & progress ----------
app.get("/api/admin/users", auth, adminOnly, (_req, res) => {
  const users = db.prepare("SELECT * FROM users ORDER BY created_at DESC").all().map((u) => {
    const assigned = habitsForUser(u.id).length;
    const checkins = db.prepare("SELECT COUNT(*) c FROM logs WHERE user_id = ?").get(u.id).c;
    return { ...publicUser(u), habitCount: assigned, checkins };
  });
  res.json({ users });
});

// Admin creates an account directly (no self-registration needed).
app.post("/api/admin/users", auth, adminOnly, (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const name = String(req.body.name || "").trim();
  const password = String(req.body.password || "");
  const role = req.body.role === "admin" ? "admin" : "user";
  if (!isEmail(email)) return res.status(400).json({ error: "Enter a valid email" });
  if (!name) return res.status(400).json({ error: "Tell us their name" });
  if (password.length < 6) return res.status(400).json({ error: "Password needs at least 6 characters" });
  if (db.prepare("SELECT 1 FROM users WHERE email = ?").get(email))
    return res.status(409).json({ error: "That email is already registered" });
  const info = db.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?,?,?,?)")
    .run(email, name, bcrypt.hashSync(password, 10), role);
  res.status(201).json({ user: publicUser(db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid)) });
});

app.get("/api/admin/stats", auth, adminOnly, (_req, res) => {
  res.json({
    userCount: db.prepare("SELECT COUNT(*) c FROM users").get().c,
    adminCount: db.prepare("SELECT COUNT(*) c FROM users WHERE role='admin'").get().c,
    habitCount: db.prepare("SELECT COUNT(*) c FROM habits WHERE archived=0").get().c,
    checkinsToday: db.prepare("SELECT COUNT(*) c FROM logs WHERE day = ?").get(today()).c,
  });
});

// Per-user completion summary for today (used in the admin progress overview).
app.get("/api/admin/progress", auth, adminOnly, (_req, res) => {
  const rows = db.prepare("SELECT * FROM users WHERE role='user' ORDER BY name").all().map((u) => {
    const good = habitsForUser(u.id).filter((h) => h.type === "build");
    const doneToday = good.filter((h) => db.prepare("SELECT 1 FROM logs WHERE user_id=? AND habit_id=? AND day=?").get(u.id, h.id, today())).length;
    return { id: u.id, name: u.name, email: u.email, total: good.length, done: doneToday };
  });
  res.json({ users: rows });
});

// Rich admin overview: KPIs, 14-day completion trend, family leaderboard, activity feed.
app.get("/api/admin/dashboard", auth, adminOnly, (_req, res) => {
  const users = db.prepare("SELECT * FROM users ORDER BY name").all();
  const t = today();

  // build-habit completion per user (today) + best streak + total check-ins
  let totalBuildToday = 0, doneBuildToday = 0;
  const leaderboard = users.map((u) => {
    const good = habitsForUser(u.id).filter((h) => h.type === "build");
    const done = good.filter((h) => db.prepare("SELECT 1 FROM logs WHERE user_id=? AND habit_id=? AND day=?").get(u.id, h.id, t)).length;
    totalBuildToday += good.length; doneBuildToday += done;
    const best = Math.max(0, ...habitsForUser(u.id).map((h) => streakFor(u.id, h.id)));
    const checkins = db.prepare("SELECT COUNT(*) c FROM logs WHERE user_id = ?").get(u.id).c;
    return { id: u.id, name: u.name, role: u.role, done, total: good.length, bestStreak: best, checkins };
  }).sort((a, b) => b.bestStreak - a.bestStreak || b.done - a.done);

  // 14-day family completion trend (build habits)
  const trend = [];
  let day = t;
  for (let i = 0; i < 14; i++) {
    const done = db.prepare(`SELECT COUNT(*) c FROM logs l JOIN habits h ON h.id=l.habit_id WHERE h.type='build' AND l.day=?`).get(day).c;
    trend.unshift({ day, done, total: totalBuildToday });
    day = dateMinus(day, 1);
  }

  // recent check-in activity
  const activity = db.prepare(`
    SELECT l.day, l.created_at AS at, u.name AS user, h.title, h.type
    FROM logs l JOIN users u ON u.id = l.user_id JOIN habits h ON h.id = l.habit_id
    ORDER BY COALESCE(l.created_at, l.day) DESC, l.id DESC LIMIT 20`).all();

  res.json({
    kpis: {
      members: users.length,
      habits: db.prepare("SELECT COUNT(*) c FROM habits WHERE archived=0").get().c,
      checkinsToday: db.prepare("SELECT COUNT(*) c FROM logs WHERE day = ?").get(t).c,
      completionToday: totalBuildToday ? Math.round((doneBuildToday / totalBuildToday) * 100) : 0,
      doneBuildToday, totalBuildToday,
    },
    trend, leaderboard, activity,
  });
});

// One user's habits + streaks (admin drill-down).
app.get("/api/admin/users/:id", auth, adminOnly, (req, res) => {
  const u = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!u) return res.status(404).json({ error: "User not found" });
  const habits = habitsForUser(u.id).map((h) => decorateHabit(h, u.id));
  res.json({ user: publicUser(u), good: habits.filter((h) => h.type === "build"), bad: habits.filter((h) => h.type === "break") });
});

app.patch("/api/admin/users/:id", auth, adminOnly, (req, res) => {
  const target = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!target) return res.status(404).json({ error: "User not found" });
  const role = req.body.role === "admin" || req.body.role === "user" ? req.body.role : target.role;
  const active = req.body.active != null ? (req.body.active ? 1 : 0) : target.active;
  if (target.id === req.user.id && (role !== "admin" || !active))
    return res.status(400).json({ error: "You can't demote or disable your own admin account" });
  db.prepare("UPDATE users SET role = ?, active = ? WHERE id = ?").run(role, active, target.id);
  res.json({ user: publicUser(db.prepare("SELECT * FROM users WHERE id = ?").get(target.id)) });
});

app.post("/api/admin/users/:id/reset-password", auth, adminOnly, (req, res) => {
  const target = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!target) return res.status(404).json({ error: "User not found" });
  const next = String(req.body.next || "");
  if (next.length < 6) return res.status(400).json({ error: "Password needs at least 6 characters" });
  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(bcrypt.hashSync(next, 10), target.id);
  res.json({ ok: true });
});

app.delete("/api/admin/users/:id", auth, adminOnly, (req, res) => {
  const target = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.id);
  if (!target) return res.status(404).json({ error: "User not found" });
  if (target.id === req.user.id) return res.status(400).json({ error: "You can't delete your own account" });
  db.prepare("DELETE FROM users WHERE id = ?").run(target.id);
  res.json({ ok: true });
});

// ---------- static SPA ----------
const PUB = path.join(__dirname, "public");
// Long-cache the immutable vendored libraries (React UMD, design-system bundle, fonts);
// everything else (our bundle.js, app.css, index.html) must revalidate so deploys land.
app.use(express.static(PUB, {
  etag: true,
  lastModified: true,
  setHeaders(res, fp) {
    const base = path.basename(fp);
    const hashed = /^bundle-[A-Za-z0-9]+\.js$/.test(base) || /^app-[A-Za-z0-9]+\.css$/.test(base);
    if (hashed || fp.includes(`${path.sep}vendor${path.sep}`)) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    else res.setHeader("Cache-Control", "no-cache");
  },
}));
app.get(/^(?!\/api\/).*/, (_req, res) => {
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(path.join(PUB, "index.html"));
});

if (require.main === module) {
  app.listen(PORT, () => log("info", "listening", { port: Number(PORT) }));
}

module.exports = app;
