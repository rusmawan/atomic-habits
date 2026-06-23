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

test("health", async () => {
  const c = client();
  const { status, data } = await c("/healthz");
  assert.equal(status, 200);
  assert.equal(data.ok, true);
});

test("register + me + a user has no habits initially", async () => {
  const c = client();
  const reg = await c("/api/auth/register", { method: "POST", body: { email: "u1@x.com", name: "Uma", password: "secret1" } });
  assert.equal(reg.status, 201);
  assert.equal(reg.data.user.role, "user");
  const me = await c("/api/auth/me");
  assert.equal(me.data.user.email, "u1@x.com");
  const h = await c("/api/habits");
  assert.equal(h.data.good.length, 0);
  assert.equal(h.data.bad.length, 0);
});

test("non-admin is blocked from admin routes", async () => {
  const c = client();
  await c("/api/auth/register", { method: "POST", body: { email: "u2@x.com", name: "Two", password: "secret1" } });
  const r = await c("/api/admin/habits");
  assert.equal(r.status, 403);
});

test("admin assigns 'everyone' habit → user sees it; toggle builds a streak", async () => {
  const admin = client();
  const login = await admin("/api/auth/login", { method: "POST", body: { email: "admin@bankota.app", password: "adminpass1" } });
  assert.equal(login.status, 200);
  const created = await admin("/api/admin/habits", { method: "POST", body: { type: "build", title: "Read", category: "Focus", icon: "BookOpen", scope: "all" } });
  assert.equal(created.status, 201);
  assert.equal(created.data.habit.scope, "all");
  const habitId = created.data.habit.id;

  const user = client();
  await user("/api/auth/login", { method: "POST", body: { email: "u1@x.com", password: "secret1" } });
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
  const admin = client();
  await admin("/api/auth/login", { method: "POST", body: { email: "admin@bankota.app", password: "adminpass1" } });
  const users = await admin("/api/admin/users");
  const u1 = users.data.users.find((u) => u.email === "u1@x.com");
  const created = await admin("/api/admin/habits", { method: "POST", body: { type: "break", title: "No sugar", icon: "Cookie", scope: "assigned", userIds: [u1.id] } });
  const hid = created.data.habit.id;

  const user1 = client();
  await user1("/api/auth/login", { method: "POST", body: { email: "u1@x.com", password: "secret1" } });
  const v1 = await user1("/api/habits");
  assert.ok(v1.data.bad.find((h) => h.id === hid), "u1 sees assigned habit");

  const user2 = client();
  await user2("/api/auth/login", { method: "POST", body: { email: "u2@x.com", password: "secret1" } });
  const v2 = await user2("/api/habits");
  assert.ok(!v2.data.bad.find((h) => h.id === hid), "u2 does NOT see it");
  // u2 cannot toggle a habit not assigned to them
  const blocked = await user2(`/api/habits/${hid}/toggle`, { method: "POST", body: {} });
  assert.equal(blocked.status, 404);
});

test("change password then log in with the new one", async () => {
  const c = client();
  await c("/api/auth/register", { method: "POST", body: { email: "u3@x.com", name: "Three", password: "secret1" } });
  const bad = await c("/api/auth/change-password", { method: "POST", body: { current: "wrong", next: "newpass1" } });
  assert.equal(bad.status, 403);
  const ok = await c("/api/auth/change-password", { method: "POST", body: { current: "secret1", next: "newpass1" } });
  assert.equal(ok.status, 200);
  const relog = client();
  const r = await relog("/api/auth/login", { method: "POST", body: { email: "u3@x.com", password: "newpass1" } });
  assert.equal(r.status, 200);
});

test("delete own account", async () => {
  const c = client();
  await c("/api/auth/register", { method: "POST", body: { email: "u4@x.com", name: "Four", password: "secret1" } });
  const del = await c("/api/auth/me", { method: "DELETE" });
  assert.equal(del.status, 200);
  const relog = client();
  const r = await relog("/api/auth/login", { method: "POST", body: { email: "u4@x.com", password: "secret1" } });
  assert.equal(r.status, 401);
});

test("admin creates a user; that user can log in", async () => {
  const admin = client();
  await admin("/api/auth/login", { method: "POST", body: { email: "admin@bankota.app", password: "adminpass1" } });
  const made = await admin("/api/admin/users", { method: "POST", body: { email: "added@x.com", name: "Added", password: "made1234", role: "user" } });
  assert.equal(made.status, 201);
  assert.equal(made.data.user.role, "user");
  // duplicate email rejected
  const dup = await admin("/api/admin/users", { method: "POST", body: { email: "added@x.com", name: "Dup", password: "made1234" } });
  assert.equal(dup.status, 409);
  // the created user can sign in
  const c = client();
  const login = await c("/api/auth/login", { method: "POST", body: { email: "added@x.com", password: "made1234" } });
  assert.equal(login.status, 200);
  // non-admin cannot create users
  const r = await c("/api/admin/users", { method: "POST", body: { email: "x2@x.com", name: "No", password: "made1234" } });
  assert.equal(r.status, 403);
});

test("last admin cannot delete themselves", async () => {
  const admin = client();
  await admin("/api/auth/login", { method: "POST", body: { email: "admin@bankota.app", password: "adminpass1" } });
  const del = await admin("/api/auth/me", { method: "DELETE" });
  assert.equal(del.status, 400);
});
