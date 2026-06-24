/* API tests — run against the real Express app on an ephemeral port + temp DB.
   Usage: npm test  (sets DATA_DIR to a fresh temp dir). */
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");

process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "bk-test-"));
process.env.ADMIN_EMAIL = "admin@bankota.app";
process.env.ADMIN_PASSWORD = "adminpass1";
process.env.JWT_SECRET = "test-secret";

const app = require("../index.js");
let base, server;

test.before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(() => server && server.close());

// minimal cookie-aware client
function client() {
  let cookie = "";
  return async (path, { method = "GET", body } = {}) => {
    const res = await fetch(base + path, {
      method,
      headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...(cookie ? { cookie } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const sc = res.headers.get("set-cookie");
    if (sc) cookie = sc.split(";")[0];
    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
  };
}
async function adminClient() {
  const c = client();
  await c("/api/auth/login", { method: "POST", body: { email: "admin@bankota.app", password: "adminpass1" } });
  return c;
}
// create a user via the admin endpoint, return a client logged in as them
async function makeUser(email, name = "User", password = "secret1", role = "user") {
  const admin = await adminClient();
  await admin("/api/admin/users", { method: "POST", body: { email, name, password, role } });
  const c = client();
  await c("/api/auth/login", { method: "POST", body: { email, password } });
  return c;
}

test("health", async () => {
  const c = client();
  const { status, data } = await c("/healthz");
  assert.equal(status, 200);
  assert.equal(data.ok, true);
});

test("public self-registration is disabled", async () => {
  const c = client();
  const r = await c("/api/auth/register", { method: "POST", body: { email: "nope@x.com", name: "No", password: "secret1" } });
  assert.equal(r.status, 403);
});

test("admin-created user has no habits initially", async () => {
  const c = await makeUser("u1@x.com", "Uma");
  const me = await c("/api/auth/me");
  assert.equal(me.data.user.email, "u1@x.com");
  const h = await c("/api/habits");
  assert.equal(h.data.good.length, 0);
  assert.equal(h.data.bad.length, 0);
});

test("non-admin is blocked from admin routes", async () => {
  const c = await makeUser("u2@x.com", "Two");
  const r = await c("/api/admin/habits");
  assert.equal(r.status, 403);
});

test("admin assigns 'everyone' habit → user sees it; toggle builds a streak", async () => {
  const admin = await adminClient();
  const created = await admin("/api/admin/habits", { method: "POST", body: { type: "build", title: "Read", category: "Focus", icon: "BookOpen", scope: "all" } });
  assert.equal(created.status, 201);
  assert.equal(created.data.habit.scope, "all");
  const habitId = created.data.habit.id;

  const user = await makeUser("reader@x.com", "Reader");
  const seen = await user("/api/habits");
  assert.equal(seen.data.good.length, 1, "everyone-scoped habit is visible");
  assert.equal(seen.data.good[0].doneToday, false);

  const t = await user(`/api/habits/${habitId}/toggle`, { method: "POST", body: {} });
  assert.equal(t.data.habit.doneToday, true);
  assert.equal(t.data.habit.streak, 1);

  const ach = await user("/api/achievements");
  assert.ok(ach.data.totalCheckins >= 1);
  assert.ok(ach.data.tiers.find((x) => x.key === "first").earned);
});

test("assigned-scope habit only reaches picked users", async () => {
  const u1 = await makeUser("pick1@x.com", "Pick One");
  await makeUser("pick2@x.com", "Pick Two");
  const admin = await adminClient();
  const users = await admin("/api/admin/users");
  const target = users.data.users.find((u) => u.email === "pick1@x.com");
  const created = await admin("/api/admin/habits", { method: "POST", body: { type: "break", title: "No sugar", icon: "Cookie", scope: "assigned", userIds: [target.id] } });
  const hid = created.data.habit.id;

  const v1 = await u1("/api/habits");
  assert.ok(v1.data.bad.find((h) => h.id === hid), "pick1 sees assigned habit");

  const u2 = client();
  await u2("/api/auth/login", { method: "POST", body: { email: "pick2@x.com", password: "secret1" } });
  const v2 = await u2("/api/habits");
  assert.ok(!v2.data.bad.find((h) => h.id === hid), "pick2 does NOT see it");
  const blocked = await u2(`/api/habits/${hid}/toggle`, { method: "POST", body: {} });
  assert.equal(blocked.status, 404);
});

test("change password then log in with the new one", async () => {
  const c = await makeUser("pw@x.com", "Pw");
  const bad = await c("/api/auth/change-password", { method: "POST", body: { current: "wrong", next: "newpass1" } });
  assert.equal(bad.status, 403);
  const ok = await c("/api/auth/change-password", { method: "POST", body: { current: "secret1", next: "newpass1" } });
  assert.equal(ok.status, 200);
  const relog = client();
  const r = await relog("/api/auth/login", { method: "POST", body: { email: "pw@x.com", password: "newpass1" } });
  assert.equal(r.status, 200);
});

test("delete own account", async () => {
  const c = await makeUser("del@x.com", "Del");
  const del = await c("/api/auth/me", { method: "DELETE" });
  assert.equal(del.status, 200);
  const relog = client();
  const r = await relog("/api/auth/login", { method: "POST", body: { email: "del@x.com", password: "secret1" } });
  assert.equal(r.status, 401);
});

test("admin creates a user; that user can log in", async () => {
  const admin = await adminClient();
  const made = await admin("/api/admin/users", { method: "POST", body: { email: "added@x.com", name: "Added", password: "made1234", role: "user" } });
  assert.equal(made.status, 201);
  assert.equal(made.data.user.role, "user");
  const dup = await admin("/api/admin/users", { method: "POST", body: { email: "added@x.com", name: "Dup", password: "made1234" } });
  assert.equal(dup.status, 409);
  const c = client();
  const login = await c("/api/auth/login", { method: "POST", body: { email: "added@x.com", password: "made1234" } });
  assert.equal(login.status, 200);
  const r = await c("/api/admin/users", { method: "POST", body: { email: "x2@x.com", name: "No", password: "made1234" } });
  assert.equal(r.status, 403);
});

test("admin dashboard returns kpis, trend, leaderboard, activity", async () => {
  const admin = await adminClient();
  const { status, data } = await admin("/api/admin/dashboard");
  assert.equal(status, 200);
  assert.ok(data.kpis && typeof data.kpis.members === "number");
  assert.equal(data.trend.length, 14);
  assert.ok(Array.isArray(data.leaderboard));
  assert.ok(Array.isArray(data.activity));
  // the earlier Reader check-in should appear in the feed
  assert.ok(data.activity.some((a) => a.title === "Read"));
});

test("last admin cannot delete themselves", async () => {
  const admin = await adminClient();
  const del = await admin("/api/auth/me", { method: "DELETE" });
  assert.equal(del.status, 400);
});
