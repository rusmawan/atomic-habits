/* Ban Kota — habit tracker SPA.
   Users check off habits an admin assigned them; admins manage the catalog + people. */
const DS = window.BanKotaHabitTrackerDesignSystem_7c6538;
const { Button, IconButton, Card, Badge, Input, Select, Switch, SegmentedControl, Dialog, Avatar, HabitToggle, StreakChip, ProgressRing, CalendarStrip } = DS;
const I = DS; // icons live on the same namespace
const { useState, useEffect, useCallback } = React;

/* ---------------- API client ---------------- */
async function api(path, { method = "GET", body } = {}) {
  const res = await fetch("/api" + path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : {},
    body: body ? JSON.stringify(body) : undefined,
    credentials: "same-origin",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

/* ---------------- constants + small bits ---------------- */
const BUILD_ICONS = ["Target", "BookOpen", "Droplet", "Dumbbell", "Brain", "Moon"];
const BREAK_ICONS = ["X", "Cookie", "Smartphone", "Cigarette", "Wine", "Leaf"];
const CATEGORIES = ["Health", "Focus", "Mind", "Sleep", "Finance", "Social"];
const todayStr = () => new Date().toISOString().slice(0, 10);

function greeting() { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }
function todayLabel() { return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }
function prettyDay(d) { return new Date(d + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }

function HabitIcon({ name, tone }) {
  const Comp = I[name] || I.Target;
  const c = tone === "break" ? "var(--reduce)" : "var(--positive)";
  const bg = tone === "break" ? "var(--reduce-soft)" : "var(--positive-soft)";
  return <span style={{ width: 42, height: 42, flex: "none", borderRadius: "var(--r-md)", background: bg, color: c, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Comp size={20} /></span>;
}

function Toast({ msg, tone, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, [msg]);
  if (!msg) return null;
  return <div style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", zIndex: 200, background: tone === "error" ? "var(--reduce)" : "var(--text-strong)", color: "#fff", padding: "12px 18px", borderRadius: "var(--r-md)", fontWeight: 600, fontSize: "var(--text-sm)", boxShadow: "var(--shadow-pop)", maxWidth: 420 }}>{msg}</div>;
}

function PageHead({ eyebrow, title, sub, action }) {
  return (
    <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20, flexWrap: "wrap", marginBottom: "var(--s-7)" }}>
      <div>
        <div className="bk-eyebrow" style={{ marginBottom: 6 }}>{eyebrow}</div>
        <h1 style={{ fontSize: "var(--text-3xl)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "var(--ls-tight)", margin: 0 }}>{title}</h1>
        {sub && <p style={{ color: "var(--text-muted)", fontSize: "var(--text-md)", margin: "8px 0 0" }}>{sub}</p>}
      </div>
      {action}
    </header>
  );
}

function EmptyHint({ text }) { return <Card pad="md" style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", textAlign: "center" }}>{text}</Card>; }
function Spinner() { return <div className="bk-center" style={{ minHeight: 240 }}><div className="bk-spinner" /></div>; }

/* ---------------- Auth screen ---------------- */
function AuthScreen({ onAuthed }) {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault(); setErr(""); setBusy(true);
    try {
      const { user } = await api("/auth/login", { method: "POST", body: { email, password } });
      onAuthed(user);
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  }
  return (
    <div className="bk" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "var(--s-6)", background: "var(--surface-app)" }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: "var(--s-7)" }}>
          <img src="/vendor/assets/logo-wordmark.svg" alt="Ban Kota" style={{ height: 38 }} />
          <p style={{ color: "var(--text-muted)", marginTop: 14, fontSize: "var(--text-md)" }}>Build good habits, break bad ones.<br />One small win at a time.</p>
        </div>
        <Card pad="lg" elevation="md">
          <h1 style={{ fontSize: "var(--text-2xl)", margin: "0 0 4px" }}>Welcome back</h1>
          <p style={{ color: "var(--text-muted)", margin: "0 0 var(--s-5)", fontSize: "var(--text-sm)" }}>Sign in to keep your streaks going.</p>
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
            <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" />
            {err && <div style={{ color: "var(--reduce)", fontSize: "var(--text-sm)", fontWeight: 600 }}>{err}</div>}
            <Button type="submit" variant="primary" fullWidth disabled={busy}>{busy ? "One moment…" : "Sign in"}</Button>
          </form>
          <p style={{ textAlign: "center", marginTop: "var(--s-5)", fontSize: "var(--text-xs)", color: "var(--text-faint)" }}>Private family tracker — accounts are created by your admin.</p>
        </Card>
        <p style={{ textAlign: "center", color: "var(--text-faint)", fontSize: "var(--text-xs)", marginTop: "var(--s-5)" }}>Small habits, repeated daily, compound into remarkable results.</p>
      </div>
    </div>
  );
}

/* ---------------- Habit rows (read-only for users) ---------------- */
function GoodRow({ habit, onToggle }) {
  return (
    <Card pad="sm" elevation="sm" style={{ display: "flex", alignItems: "center", gap: 14, opacity: habit.doneToday ? 0.8 : 1, transition: "opacity var(--dur)" }}>
      <HabitIcon name={habit.icon} tone="build" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: "var(--text-md)", color: "var(--text-strong)", textDecoration: habit.doneToday ? "line-through" : "none", textDecorationColor: "var(--text-faint)" }}>{habit.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5 }}><Badge tone="neutral">{habit.category}</Badge><StreakChip days={habit.streak} size="sm" /></div>
      </div>
      <HabitToggle done={habit.doneToday} onToggle={onToggle} />
    </Card>
  );
}
function BadRow({ habit, onToggle }) {
  return (
    <Card pad="sm" elevation="sm" accent={habit.safeToday ? null : "break"} style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <HabitIcon name={habit.icon} tone="break" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: "var(--text-md)", color: "var(--text-strong)" }}>{habit.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "var(--text-sm)", color: habit.cleanDays > 0 ? "var(--reduce)" : "var(--text-muted)" }}>{habit.cleanDays}</span>
          <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{habit.cleanDays === 1 ? "day clean" : "days clean"}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
        <Switch checked={habit.safeToday} onChange={onToggle} tone="break" />
        <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: habit.safeToday ? "var(--positive)" : "var(--text-muted)" }}>{habit.safeToday ? "Safe today" : "Mark safe"}</span>
      </div>
    </Card>
  );
}
function SectionHead({ title, count }) {
  return <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: "var(--s-4)" }}><h2 style={{ fontSize: "var(--text-xl)", margin: 0 }}>{title}</h2><span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-faint)" }}>{count}</span></div>;
}

/* ---------------- Today (user checklist) ---------------- */
function Dashboard({ user, toast }) {
  const [good, setGood] = useState([]); const [bad, setBad] = useState([]);
  const [week, setWeek] = useState([]); const [ach, setAch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState(todayStr());

  const load = useCallback(async (d) => {
    try {
      const [h, s, a] = await Promise.all([api("/habits?date=" + d), api("/stats"), api("/achievements")]);
      setGood(h.good); setBad(h.bad); setWeek(s.week); setAch(a);
    } catch (e) { toast(e.message, "error"); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(day); }, [day]);

  async function toggle(id) {
    try { await api(`/habits/${id}/toggle`, { method: "POST", body: { date: day } }); await load(day); }
    catch (e) { toast(e.message, "error"); }
  }

  const doneCount = good.filter((h) => h.doneToday).length;
  const safeCount = bad.filter((h) => h.safeToday).length;
  const bestStreak = Math.max(0, ...good.map((h) => h.streak || 0));
  const calDays = week.map((w) => { const d = new Date(w.day + "T00:00:00"); return { key: w.day, dow: "SMTWTFS"[d.getDay()], date: d.getDate(), complete: w.total > 0 && w.done >= w.total }; });
  const isPast = day !== todayStr();

  if (loading) return <Spinner />;
  return (
    <div>
      <PageHead eyebrow={todayLabel()} title={`${greeting()}, ${user.name} 👋`} sub="Here's your focus for today — one small win at a time." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "var(--s-4)", marginBottom: "var(--s-7)" }}>
        <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}><ProgressRing value={doneCount} total={good.length || 1} size={72} /><div><div className="bk-eyebrow">{isPast ? "That day" : "Today"}</div><div style={{ fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--text-strong)" }}>Habits done</div></div></Card>
        <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ width: 72, height: 72, borderRadius: "var(--r-full)", background: "var(--streak-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}><I.Flame size={34} color="var(--streak)" fill="var(--streak)" /></div><div><div className="bk-eyebrow">Best streak</div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{bestStreak} <span style={{ fontSize: "var(--text-base)", color: "var(--text-muted)" }}>days</span></div></div></Card>
        <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ width: 72, height: 72, borderRadius: "var(--r-full)", background: "var(--reduce-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}><I.Leaf size={32} color="var(--reduce)" /></div><div><div className="bk-eyebrow">Avoiding</div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{safeCount}/{bad.length} <span style={{ fontSize: "var(--text-base)", color: "var(--text-muted)" }}>clean</span></div></div></Card>
      </div>

      <Card pad="md" style={{ marginBottom: "var(--s-5)" }}>
        <div className="bk-eyebrow" style={{ marginBottom: 12 }}>This week</div>
        <CalendarStrip days={calDays} selected={isPast ? day : null} onSelect={(k) => setDay(k)} />
      </Card>
      {isPast && <div style={{ marginBottom: "var(--s-6)", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}><Badge tone="brand">Viewing {prettyDay(day)}</Badge><span style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>You can backfill a missed day.</span><Button size="sm" variant="ghost" onClick={() => setDay(todayStr())}>Back to today</Button></div>}

      {ach && ach.tiers.some((t) => t.earned) && (
        <Card pad="md" style={{ marginBottom: "var(--s-8)" }}>
          <div className="bk-eyebrow" style={{ marginBottom: 12 }}>Achievements</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{ach.tiers.filter((t) => t.earned).map((t) => <Milestone key={t.key} tier={t} />)}</div>
        </Card>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "var(--s-8)" }}>
        <section>
          <SectionHead title="Good habits to build" count={`${doneCount}/${good.length} done`} />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card, 12px)" }}>
            {good.length === 0 && <EmptyHint text="No habits assigned yet — your admin will add some." />}
            {good.map((h) => <GoodRow key={h.id} habit={h} onToggle={() => toggle(h.id)} />)}
          </div>
        </section>
        <section>
          <SectionHead title="Bad habits to break" count={`${safeCount}/${bad.length} safe`} />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card, 12px)" }}>
            {bad.length === 0 && <EmptyHint text="Nothing to break right now. That's good." />}
            {bad.map((h) => <BadRow key={h.id} habit={h} onToggle={() => toggle(h.id)} />)}
          </div>
        </section>
      </div>
    </div>
  );
}

function Milestone({ tier }) {
  const C = I[tier.icon] || I.Award;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: "var(--r-full)", background: "var(--streak-soft)", color: "var(--streak)", fontWeight: 700, fontSize: "var(--text-sm)" }}><C size={16} />{tier.label}</span>;
}

/* ---------------- Progress (heatmap + per-habit) ---------------- */
function ProgressView({ user, toast }) {
  const [days, setDays] = useState([]); const [good, setGood] = useState([]); const [ach, setAch] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try { const [hist, h, a] = await Promise.all([api("/stats/history?days=35"), api("/habits"), api("/achievements")]); setDays(hist.days); setGood(h.good); setAch(a); }
      catch (e) { toast(e.message, "error"); } finally { setLoading(false); }
    })();
  }, []);
  if (loading) return <Spinner />;
  function cellColor(d) {
    if (d.total === 0) return "var(--surface-sunken)";
    const r = d.done / d.total;
    if (r === 0) return "var(--surface-sunken)";
    if (r < 0.5) return "var(--positive-soft)";
    if (r < 1) return "color-mix(in srgb, var(--positive) 55%, white)";
    return "var(--positive)";
  }
  const activeDays = days.filter((d) => d.total > 0).length;
  const fullDays = days.filter((d) => d.total > 0 && d.done >= d.total).length;

  return (
    <div>
      <PageHead eyebrow="Progress" title="Your momentum" sub="Small habits, repeated daily, compound into remarkable results." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--s-4)", marginBottom: "var(--s-7)" }}>
        <MiniStat label="Perfect days (35d)" value={fullDays} tone="build" icon={<I.Check size={20} />} />
        <MiniStat label="Best streak" value={ach ? ach.best : 0} tone="streak" icon={<I.Flame size={20} />} />
        <MiniStat label="Total check-ins" value={ach ? ach.totalCheckins : 0} tone="brand" icon={<I.Activity size={20} />} />
      </div>

      <Card pad="md" style={{ marginBottom: "var(--s-7)" }}>
        <div className="bk-eyebrow" style={{ marginBottom: 14 }}>Last 35 days</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 24px)", gap: 6 }}>
          {days.map((d) => <div key={d.day} title={`${d.day}: ${d.done}/${d.total}`} style={{ width: 24, height: 24, borderRadius: 6, background: cellColor(d), border: "1px solid var(--border-subtle)" }} />)}
        </div>
        <div style={{ marginTop: 12, color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>{activeDays} tracked days · {fullDays} completed fully</div>
      </Card>

      <SectionHead title="Habit streaks" count={`${good.length} good habits`} />
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card, 12px)" }}>
        {good.length === 0 && <EmptyHint text="No good habits assigned yet." />}
        {good.map((h) => (
          <Card key={h.id} pad="sm" elevation="sm" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <HabitIcon name={h.icon} tone="build" />
            <div style={{ flex: 1 }}><div style={{ fontWeight: 700, color: "var(--text-strong)" }}>{h.title}</div><div style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)", marginTop: 3 }}>{h.totalDone} check-ins</div></div>
            <StreakChip days={h.streak} size="md" />
          </Card>
        ))}
      </div>

      {ach && (
        <div style={{ marginTop: "var(--s-8)" }}>
          <SectionHead title="Achievements" count={`${ach.tiers.filter((t) => t.earned).length}/${ach.tiers.length}`} />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {ach.tiers.map((t) => {
              const C = I[t.icon] || I.Award;
              return <span key={t.key} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", borderRadius: "var(--r-full)", background: t.earned ? "var(--streak-soft)" : "var(--surface-sunken)", color: t.earned ? "var(--streak)" : "var(--text-faint)", fontWeight: 700, fontSize: "var(--text-sm)", opacity: t.earned ? 1 : 0.7 }}><C size={16} />{t.label}</span>;
            })}
          </div>
        </div>
      )}
    </div>
  );
}
function MiniStat({ label, value, tone, icon }) {
  const soft = { brand: "var(--brand-50)", streak: "var(--streak-soft)", build: "var(--positive-soft)" }[tone];
  const col = { brand: "var(--brand-600)", streak: "var(--streak)", build: "var(--positive)" }[tone];
  return <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 44, height: 44, borderRadius: "var(--r-md)", background: soft, color: col, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{icon}</span><div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{value}</div><div className="bk-eyebrow">{label}</div></div></Card>;
}

/* ---------------- Settings ---------------- */
function SettingsView({ user, setUser, theme, setTheme, toast, onLoggedOut }) {
  const [name, setName] = useState(user.name);
  const [cur, setCur] = useState(""); const [next, setNext] = useState("");
  const [busy, setBusy] = useState(false); const [confirmDel, setConfirmDel] = useState(false);

  async function saveName() { try { const { user: u } = await api("/auth/me", { method: "PATCH", body: { name } }); setUser(u); toast("Profile updated"); } catch (e) { toast(e.message, "error"); } }
  async function changePw() {
    setBusy(true);
    try { await api("/auth/change-password", { method: "POST", body: { current: cur, next } }); setCur(""); setNext(""); toast("Password changed"); }
    catch (e) { toast(e.message, "error"); } finally { setBusy(false); }
  }
  async function del() { try { await api("/auth/me", { method: "DELETE" }); onLoggedOut(); } catch (e) { toast(e.message, "error"); setConfirmDel(false); } }

  return (
    <div style={{ maxWidth: 560 }}>
      <PageHead eyebrow="Settings" title="Your account" sub="Manage your profile, password, and preferences." />
      <Card pad="lg" elevation="sm" style={{ marginBottom: "var(--s-5)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", margin: "0 0 var(--s-4)" }}>Profile</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
          <Input label="Display name" value={name} onChange={(e) => setName(e.target.value)} />
          <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>Email: <strong>{user.email}</strong> · Role: <Badge tone={user.role === "admin" ? "brand" : "neutral"}>{user.role}</Badge></div>
          <div><Button variant="primary" onClick={saveName} disabled={!name.trim() || name === user.name}>Save changes</Button></div>
        </div>
      </Card>
      <Card pad="lg" elevation="sm" style={{ marginBottom: "var(--s-5)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", margin: "0 0 var(--s-4)" }}>Password</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
          <Input label="Current password" type="password" value={cur} onChange={(e) => setCur(e.target.value)} autoComplete="current-password" />
          <Input label="New password" type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
          <div><Button variant="primary" onClick={changePw} disabled={busy || !cur || next.length < 6}>Change password</Button></div>
        </div>
      </Card>
      <Card pad="lg" elevation="sm" style={{ marginBottom: "var(--s-5)" }}>
        <h2 style={{ fontSize: "var(--text-lg)", margin: "0 0 var(--s-4)" }}>Appearance</h2>
        <Switch checked={theme === "dark"} onChange={() => setTheme(theme === "dark" ? "light" : "dark")} label="Dark mode" />
      </Card>
      <Card pad="lg" elevation="sm" accent="break">
        <h2 style={{ fontSize: "var(--text-lg)", margin: "0 0 6px" }}>Danger zone</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", margin: "0 0 var(--s-4)" }}>Permanently delete your account and all check-in history.</p>
        <Button variant="danger" onClick={() => setConfirmDel(true)}>Delete my account</Button>
      </Card>
      <Dialog open={confirmDel} onClose={() => setConfirmDel(false)} title="Delete your account?" subtitle="This can't be undone. Your check-in history will be removed."
        footer={<><Button variant="ghost" onClick={() => setConfirmDel(false)}>Cancel</Button><Button variant="danger" onClick={del}>Delete account</Button></>}>
        <p style={{ color: "var(--text-muted)" }}>You'll be signed out immediately.</p>
      </Dialog>
    </div>
  );
}

/* ---------------- Admin: habit catalog ---------------- */
function AdminHabits({ toast }) {
  const [habits, setHabits] = useState([]); const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); const [dialog, setDialog] = useState({ open: false, editing: null });

  const load = useCallback(async () => {
    try { const [h, u] = await Promise.all([api("/admin/habits"), api("/admin/users")]); setHabits(h.habits); setUsers(u.users.filter((x) => x.role === "user")); }
    catch (e) { toast(e.message, "error"); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, []);

  async function save(payload) {
    try {
      if (dialog.editing) await api(`/admin/habits/${dialog.editing.id}`, { method: "PATCH", body: payload });
      else await api("/admin/habits", { method: "POST", body: payload });
      setDialog({ open: false, editing: null }); await load(); toast(dialog.editing ? "Habit updated" : "Habit added");
    } catch (e) { toast(e.message, "error"); }
  }
  async function toggleArchive(h) { try { await api(`/admin/habits/${h.id}`, { method: "PATCH", body: { archived: h.archived ? 0 : 1 } }); await load(); } catch (e) { toast(e.message, "error"); } }
  async function remove(h) { if (!confirm(`Delete "${h.title}" and everyone's history for it?`)) return; try { await api(`/admin/habits/${h.id}`, { method: "DELETE" }); await load(); toast("Habit deleted"); } catch (e) { toast(e.message, "error"); } }

  if (loading) return <Spinner />;
  return (
    <div>
      <PageHead eyebrow="Admin" title="Habit catalog" sub="Create habits and assign them to everyone or specific people."
        action={<Button variant="primary" icon={<I.Plus size={16} />} onClick={() => setDialog({ open: true, editing: null })}>New habit</Button>} />
      {habits.length === 0 && <EmptyHint text="No habits yet. Create one and assign it to your members." />}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card, 12px)" }}>
        {habits.map((h) => (
          <Card key={h.id} pad="sm" elevation="sm" accent={h.archived ? null : h.type} style={{ display: "flex", alignItems: "center", gap: 14, opacity: h.archived ? 0.6 : 1 }}>
            <HabitIcon name={h.icon} tone={h.type === "break" ? "break" : "build"} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 700, color: "var(--text-strong)" }}>{h.title}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5, flexWrap: "wrap" }}>
                <Badge tone={h.type === "build" ? "build" : "break"}>{h.type === "build" ? "Build" : "Break"}</Badge>
                <Badge tone="neutral">{h.category}</Badge>
                <Badge tone="brand">{h.scope === "all" ? "Everyone" : `${h.assigneeCount} assigned`}</Badge>
                {h.archived ? <Badge tone="neutral">Archived</Badge> : null}
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <Button size="sm" variant="ghost" onClick={() => setDialog({ open: true, editing: h })}>Edit</Button>
              <Button size="sm" variant="ghost" onClick={() => toggleArchive(h)}>{h.archived ? "Restore" : "Archive"}</Button>
              <Button size="sm" variant="danger" onClick={() => remove(h)}>Delete</Button>
            </div>
          </Card>
        ))}
      </div>
      <HabitDialog open={dialog.open} editing={dialog.editing} users={users} onClose={() => setDialog({ open: false, editing: null })} onSave={save} />
    </div>
  );
}

function HabitDialog({ open, onClose, onSave, editing, users }) {
  const [type, setType] = useState("build"); const [title, setTitle] = useState("");
  const [cat, setCat] = useState("Health"); const [icon, setIcon] = useState("Target");
  const [scope, setScope] = useState("all"); const [picked, setPicked] = useState([]);

  useEffect(() => {
    if (!open) return;
    setType(editing ? editing.type : "build");
    setTitle(editing ? editing.title : "");
    setCat(editing ? editing.category : "Health");
    setIcon(editing ? editing.icon : "Target");
    setScope(editing ? editing.scope : "all");
    setPicked(editing ? editing.assignedTo || [] : []);
  }, [open, editing]);
  useEffect(() => { if (!editing) setIcon(type === "build" ? "Target" : "X"); }, [type, editing]);

  const iconChoices = type === "build" ? BUILD_ICONS : BREAK_ICONS;
  function togglePick(id) { setPicked((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]); }
  function submit() { if (!title.trim()) return; onSave({ type, title: title.trim(), category: cat, icon, scope, userIds: scope === "assigned" ? picked : [] }); }

  return (
    <Dialog open={open} onClose={onClose} title={editing ? "Edit habit" : "New habit"} subtitle={editing ? "Refine it — keep it tiny." : "Small habits, repeated daily, compound into remarkable results."}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant={type === "build" ? "build" : "break"} onClick={submit} icon={<I.Check size={16} />}>{editing ? "Save changes" : "Add habit"}</Button></>}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-5)" }}>
        {!editing && <div><div style={{ fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: 8 }}>Habit type</div><SegmentedControl value={type} onChange={setType} options={[{ value: "build", label: "Good — build", tone: "build" }, { value: "break", label: "Bad — break", tone: "break" }]} /></div>}
        <Input label="Habit name" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={type === "build" ? "Read 20 minutes" : "No doom-scrolling"} autoFocus />
        <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={CATEGORIES} />
        <div>
          <div style={{ fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: 8 }}>Icon</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {iconChoices.map((nm) => { const C = I[nm] || I.Target; const sel = icon === nm; return <button key={nm} type="button" onClick={() => setIcon(nm)} style={{ width: 44, height: 44, borderRadius: "var(--r-md)", cursor: "pointer", border: sel ? "2px solid var(--brand-500)" : "1px solid var(--border-subtle)", background: sel ? "var(--brand-50)" : "var(--surface-card)", color: sel ? "var(--brand-600)" : "var(--text-muted)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><C size={20} /></button>; })}
          </div>
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: 8 }}>Who gets this habit</div>
          <SegmentedControl value={scope} onChange={setScope} options={[{ value: "all", label: "Everyone" }, { value: "assigned", label: "Specific people" }]} />
          {scope === "assigned" && (
            <div style={{ marginTop: 12, maxHeight: 180, overflowY: "auto", border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", padding: 6 }}>
              {users.length === 0 && <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", padding: 8 }}>No members yet.</div>}
              {users.map((u) => (
                <label key={u.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: "var(--r-sm, 8px)", cursor: "pointer" }}>
                  <input type="checkbox" checked={picked.includes(u.id)} onChange={() => togglePick(u.id)} style={{ width: 16, height: 16, accentColor: "var(--brand-500)" }} />
                  <Avatar name={u.name} size={26} /><span style={{ fontSize: "var(--text-sm)", fontWeight: 600 }}>{u.name}</span><span style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>{u.email}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}

/* ---------------- Admin: dashboard ---------------- */
function relTime(at, day) {
  const d = at ? new Date(at) : new Date(day + "T12:00:00");
  const s = (Date.now() - d.getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return Math.floor(s / 60) + "m ago";
  if (s < 86400) return Math.floor(s / 3600) + "h ago";
  const days = Math.floor(s / 86400);
  return days < 7 ? days + "d ago" : d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function TrendChart({ data }) {
  const W = 720, H = 160, pad = 22, n = data.length;
  const bw = (W - pad * 2) / n;
  const pct = (d) => (d.total ? d.done / d.total : 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: "block", overflow: "visible" }} preserveAspectRatio="xMidYMid meet">
      {[0, 0.5, 1].map((g) => { const y = pad + (H - pad * 2) * (1 - g); return <line key={g} x1={pad} x2={W - pad} y1={y} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />; })}
      {data.map((d, i) => {
        const r = pct(d), h = Math.max(2, (H - pad * 2) * r);
        const x = pad + i * bw + bw * 0.18, w = bw * 0.64, y = H - pad - h;
        const full = d.total > 0 && d.done >= d.total;
        return (
          <g key={d.day}>
            <rect x={x} y={y} width={w} height={h} rx="3" fill={full ? "var(--positive)" : r > 0 ? "color-mix(in srgb, var(--positive) 55%, white)" : "var(--surface-sunken)"}>
              <title>{d.day}: {d.done}/{d.total}</title>
            </rect>
            {(i % 2 === 0) && <text x={x + w / 2} y={H - 6} textAnchor="middle" fontSize="9" fill="var(--text-faint)" fontFamily="var(--font-mono)">{d.day.slice(8)}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function AdminDashboard({ toast }) {
  const [d, setD] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { api("/admin/dashboard").then(setD).catch((e) => toast(e.message, "error")).finally(() => setLoading(false)); }, []);
  if (loading) return <Spinner />;
  if (!d) return null;
  const k = d.kpis;
  const medal = ["#f4a52a", "#b8b8c0", "#cd7f4d"];
  return (
    <div>
      <PageHead eyebrow="Admin" title="Dashboard" sub="How the family is doing — at a glance." />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "var(--s-4)", marginBottom: "var(--s-6)" }}>
        <StatCard icon={<I.Activity size={22} />} tone="brand" label="Members" value={k.members} />
        <StatCard icon={<I.Target size={22} />} tone="build" label="Active habits" value={k.habits} />
        <StatCard icon={<I.Check size={22} />} tone="streak" label="Check-ins today" value={k.checkinsToday} />
        <StatCard icon={<I.TrendingUp size={22} />} tone="build" label="Today's completion" value={k.completionToday + "%"} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "var(--s-5)", marginBottom: "var(--s-6)" }}>
        <Card pad="md">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 14 }}>
            <div className="bk-eyebrow">Completion · last 14 days</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{k.doneBuildToday}/{k.totalBuildToday} today</div>
          </div>
          <TrendChart data={d.trend} />
        </Card>

        <Card pad="md">
          <div className="bk-eyebrow" style={{ marginBottom: 14 }}>Leaderboard</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {d.leaderboard.length === 0 && <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>No members yet.</div>}
            {d.leaderboard.map((u, i) => {
              const pct = u.total ? Math.round((u.done / u.total) * 100) : 0;
              return (
                <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 18, textAlign: "center", fontFamily: "var(--font-mono)", fontWeight: 700, color: i < 3 ? medal[i] : "var(--text-faint)", fontSize: "var(--text-sm)" }}>{i + 1}</span>
                  <Avatar name={u.name} size={32} tone={u.role === "admin" ? "brand" : "build"} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: "var(--text-strong)", fontSize: "var(--text-sm)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{u.name}</div>
                    <div style={{ height: 6, borderRadius: 999, background: "var(--surface-sunken)", overflow: "hidden", marginTop: 5 }}><div style={{ width: pct + "%", height: "100%", background: "var(--positive)" }} /></div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--streak)", fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "var(--text-sm)" }}><I.Flame size={14} fill="var(--streak)" />{u.bestStreak}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card pad="md">
        <div className="bk-eyebrow" style={{ marginBottom: 14 }}>Recent activity</div>
        {d.activity.length === 0 ? <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>No check-ins logged yet.</div> : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {d.activity.map((a, i) => {
              const build = a.type === "build";
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderTop: i ? "1px solid var(--border-subtle)" : "none" }}>
                  <span style={{ width: 32, height: 32, flex: "none", borderRadius: "var(--r-full)", background: build ? "var(--positive-soft)" : "var(--reduce-soft)", color: build ? "var(--positive)" : "var(--reduce)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{build ? <I.Check size={16} /> : <I.Leaf size={16} />}</span>
                  <div style={{ flex: 1, minWidth: 0, fontSize: "var(--text-sm)" }}>
                    <strong style={{ color: "var(--text-strong)" }}>{a.user}</strong>
                    <span style={{ color: "var(--text-muted)" }}>{build ? " completed " : " stayed safe from "}</span>
                    <strong style={{ color: "var(--text-strong)" }}>{a.title}</strong>
                  </div>
                  <span style={{ color: "var(--text-faint)", fontSize: "var(--text-xs)", whiteSpace: "nowrap" }}>{relTime(a.at, a.day)}</span>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}

/* ---------------- Admin: people & progress ---------------- */
function StatCard({ icon, tone, label, value }) {
  const soft = { brand: "var(--brand-50)", streak: "var(--streak-soft)", build: "var(--positive-soft)", break: "var(--reduce-soft)" }[tone];
  const col = { brand: "var(--brand-600)", streak: "var(--streak)", build: "var(--positive)", break: "var(--reduce)" }[tone];
  return <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 14 }}><span style={{ width: 46, height: 46, borderRadius: "var(--r-md)", background: soft, color: col, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{icon}</span><div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{value}</div><div className="bk-eyebrow">{label}</div></div></Card>;
}

function AdminPeople({ user, toast }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true); const [drill, setDrill] = useState(null); const [reset, setReset] = useState(null); const [addOpen, setAddOpen] = useState(false);

  const load = useCallback(async () => {
    try { const u = await api("/admin/users"); setUsers(u.users); }
    catch (e) { toast(e.message, "error"); } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, []);

  async function patch(id, body) { try { await api(`/admin/users/${id}`, { method: "PATCH", body }); await load(); } catch (e) { toast(e.message, "error"); } }
  async function remove(id, email) { if (!confirm(`Delete ${email} and all their history?`)) return; try { await api(`/admin/users/${id}`, { method: "DELETE" }); await load(); toast("User deleted"); } catch (e) { toast(e.message, "error"); } }
  async function addUser(payload) { try { await api("/admin/users", { method: "POST", body: payload }); setAddOpen(false); await load(); toast(`${payload.name} added`); } catch (e) { toast(e.message, "error"); } }

  if (loading) return <Spinner />;
  return (
    <div>
      <PageHead eyebrow="Admin" title="People" sub="Create accounts and manage who's on Ban Kota."
        action={<Button variant="primary" icon={<I.Plus size={16} />} onClick={() => setAddOpen(true)}>Add member</Button>} />

      <Card pad="none" elevation="sm">
        <div style={{ overflowX: "auto" }}>
          <table className="bk-table">
            <thead><tr style={{ textAlign: "left", color: "var(--text-muted)" }}>{["Member", "Role", "Habits", "Check-ins", "Joined", "Status", ""].map((h, i) => <th key={i} style={{ padding: "14px 16px", fontWeight: 700, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: "1px solid var(--border-subtle)" }}>{h}</th>)}</tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "12px 16px" }}><div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={u.name} size={32} /><div><div style={{ fontWeight: 700, color: "var(--text-strong)" }}>{u.name}{u.id === user.id && <span style={{ color: "var(--text-faint)", fontWeight: 500 }}> (you)</span>}</div><div style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)" }}>{u.email}</div></div></div></td>
                  <td style={{ padding: "12px 16px" }}><Badge tone={u.role === "admin" ? "brand" : "neutral"}>{u.role}</Badge></td>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)" }}>{u.habitCount}</td>
                  <td style={{ padding: "12px 16px", fontFamily: "var(--font-mono)" }}>{u.checkins}</td>
                  <td style={{ padding: "12px 16px", color: "var(--text-muted)" }}>{new Date(u.createdAt + "Z").toLocaleDateString()}</td>
                  <td style={{ padding: "12px 16px" }}><Badge tone={u.active ? "build" : "break"}>{u.active ? "Active" : "Disabled"}</Badge></td>
                  <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap" }}>
                    <div style={{ display: "inline-flex", gap: 6 }}>
                      <Button size="sm" variant="ghost" onClick={() => setDrill(u)}>View</Button>
                      {u.id !== user.id && <>
                        <Button size="sm" variant="ghost" onClick={() => patch(u.id, { role: u.role === "admin" ? "user" : "admin" })}>{u.role === "admin" ? "Make user" : "Make admin"}</Button>
                        <Button size="sm" variant="ghost" onClick={() => patch(u.id, { active: u.active ? 0 : 1 })}>{u.active ? "Disable" : "Enable"}</Button>
                        <Button size="sm" variant="ghost" onClick={() => setReset(u)}>Reset pw</Button>
                        <Button size="sm" variant="danger" onClick={() => remove(u.id, u.email)}>Delete</Button>
                      </>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {drill && <UserDrillDialog target={drill} onClose={() => setDrill(null)} toast={toast} />}
      {reset && <ResetPwDialog target={reset} onClose={() => setReset(null)} toast={toast} />}
      <AddMemberDialog open={addOpen} onClose={() => setAddOpen(false)} onSave={addUser} />
    </div>
  );
}

function AddMemberDialog({ open, onClose, onSave }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); const [role, setRole] = useState("user");
  useEffect(() => { if (open) { setName(""); setEmail(""); setPassword(""); setRole("user"); } }, [open]);
  function submit() { if (!name.trim() || !email.trim() || password.length < 6) return; onSave({ name: name.trim(), email: email.trim(), password, role }); }
  return (
    <Dialog open={open} onClose={onClose} title="Add member" subtitle="Create an account and share the password with them."
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={submit} icon={<I.Plus size={16} />}>Create account</Button></>}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-4)" }}>
        <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" autoFocus />
        <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com" />
        <Input label="Temporary password" type="text" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" hint="They can change it later in Settings." />
        <div>
          <div style={{ fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: 8 }}>Role</div>
          <SegmentedControl value={role} onChange={setRole} options={[{ value: "user", label: "Member" }, { value: "admin", label: "Admin" }]} />
        </div>
      </div>
    </Dialog>
  );
}

function UserDrillDialog({ target, onClose, toast }) {
  const [data, setData] = useState(null);
  useEffect(() => { api(`/admin/users/${target.id}`).then(setData).catch((e) => toast(e.message, "error")); }, [target]);
  return (
    <Dialog open onClose={onClose} title={target.name} subtitle={target.email} width={560}
      footer={<Button variant="primary" onClick={onClose}>Close</Button>}>
      {!data ? <div className="bk-center" style={{ minHeight: 120 }}><div className="bk-spinner" /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-5)" }}>
          <div>
            <div className="bk-eyebrow" style={{ marginBottom: 10 }}>Good habits</div>
            {data.good.length === 0 ? <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>None assigned.</div> :
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{data.good.map((h) => <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 10 }}><HabitIcon name={h.icon} tone="build" /><div style={{ flex: 1, fontWeight: 600 }}>{h.title}</div>{h.doneToday && <Badge tone="build">Done today</Badge>}<StreakChip days={h.streak} size="sm" /></div>)}</div>}
          </div>
          <div>
            <div className="bk-eyebrow" style={{ marginBottom: 10 }}>Bad habits</div>
            {data.bad.length === 0 ? <div style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>None assigned.</div> :
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{data.bad.map((h) => <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 10 }}><HabitIcon name={h.icon} tone="break" /><div style={{ flex: 1, fontWeight: 600 }}>{h.title}</div><span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--reduce)" }}>{h.cleanDays} clean</span></div>)}</div>}
          </div>
        </div>
      )}
    </Dialog>
  );
}

function ResetPwDialog({ target, onClose, toast }) {
  const [pw, setPw] = useState(""); const [busy, setBusy] = useState(false);
  async function submit() { setBusy(true); try { await api(`/admin/users/${target.id}/reset-password`, { method: "POST", body: { next: pw } }); toast(`Password reset for ${target.name}`); onClose(); } catch (e) { toast(e.message, "error"); } finally { setBusy(false); } }
  return (
    <Dialog open onClose={onClose} title={`Reset password — ${target.name}`} subtitle="Set a temporary password and share it with them."
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={submit} disabled={busy || pw.length < 6}>Set password</Button></>}>
      <Input label="New password" type="text" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="At least 6 characters" autoFocus />
    </Dialog>
  );
}

/* ---------------- Shell ---------------- */
function NavItem({ icon, label, active, onClick }) {
  return <button onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", textAlign: "left", padding: "11px 14px", borderRadius: "var(--r-md)", border: "none", cursor: "pointer", background: active ? "var(--brand-50)" : "transparent", color: active ? "var(--brand-600)" : "var(--text-body)", fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "var(--text-sm)", transition: "background var(--dur)" }} onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "var(--surface-sunken)"; }} onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>{icon}{label}</button>;
}

function App() {
  const [user, setUser] = useState(undefined);
  const [theme, setTheme] = useState(localStorage.getItem("bk-theme") || "light");
  const [view, setView] = useState("today");
  const [toastMsg, setToastMsg] = useState(null);
  const toast = (msg, tone) => setToastMsg({ msg, tone, k: Date.now() });

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); localStorage.setItem("bk-theme", theme); }, [theme]);
  useEffect(() => { api("/auth/me").then(({ user }) => setUser(user)).catch(() => setUser(null)); }, []);

  async function logout() { await api("/auth/logout", { method: "POST" }).catch(() => {}); setUser(null); setView("today"); }

  if (user === undefined) return <div className="bk-center"><div className="bk-spinner" /></div>;
  if (!user) return <AuthScreen onAuthed={(u) => { setUser(u); setView("today"); }} />;

  const isAdmin = user.role === "admin";
  const nav = [["today", "Today", <I.Home size={19} />]];
  if (isAdmin) nav.push(["dashboard", "Dashboard", <I.BarChart size={19} />], ["habits", "Habits", <I.Target size={19} />], ["people", "People", <I.Activity size={19} />]);
  else nav.push(["progress", "Progress", <I.TrendingUp size={19} />]);
  nav.push(["settings", "Settings", <I.Settings size={19} />]);

  let page;
  if (view === "progress") page = <ProgressView user={user} toast={toast} />;
  else if (view === "dashboard" && isAdmin) page = <AdminDashboard toast={toast} />;
  else if (view === "settings") page = <SettingsView user={user} setUser={setUser} theme={theme} setTheme={setTheme} toast={toast} onLoggedOut={() => { setUser(null); setView("today"); }} />;
  else if (view === "habits" && isAdmin) page = <AdminHabits toast={toast} />;
  else if (view === "people" && isAdmin) page = <AdminPeople user={user} toast={toast} />;
  else page = <Dashboard user={user} toast={toast} />;

  const themeIcon = theme === "dark" ? <I.Sun size={19} /> : <I.Moon size={19} />;
  return (
    <div className="bk bk-shell" data-theme={theme}>
      {/* mobile top bar */}
      <header className="bk-topbar">
        <img src={theme === "dark" ? "/vendor/assets/logo-wordmark-dark.svg" : "/vendor/assets/logo-wordmark.svg"} alt="Ban Kota" style={{ height: 24 }} />
        <div style={{ display: "flex", gap: 6 }}>
          <IconButton variant="ghost" label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{themeIcon}</IconButton>
          <IconButton variant="ghost" label="Sign out" onClick={logout}><I.X size={18} /></IconButton>
        </div>
      </header>

      {/* desktop sidebar */}
      <aside className="bk-sidebar">
        <div style={{ padding: "0 6px" }}><img src={theme === "dark" ? "/vendor/assets/logo-wordmark-dark.svg" : "/vendor/assets/logo-wordmark.svg"} alt="Ban Kota" style={{ height: 28 }} /></div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>{nav.map(([id, label, icon]) => <NavItem key={id} icon={icon} label={label} active={view === id} onClick={() => setView(id)} />)}</nav>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
          <NavItem icon={themeIcon} label={theme === "dark" ? "Light mode" : "Dark mode"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")} />
          <NavItem icon={<I.X size={19} />} label="Sign out" onClick={logout} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 8px", marginTop: 4, borderTop: "1px solid var(--border-subtle)" }}>
            <Avatar name={user.name} size={36} tone={isAdmin ? "brand" : "build"} />
            <div style={{ lineHeight: 1.3, minWidth: 0 }}><div style={{ fontWeight: 700, fontSize: "var(--text-sm)", color: "var(--text-strong)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div><div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{isAdmin ? "Administrator" : "Member"}</div></div>
          </div>
        </div>
      </aside>

      <main className="bk-main">{page}</main>

      {/* mobile bottom tab bar */}
      <nav className="bk-bottomnav">
        {nav.map(([id, label, icon]) => (
          <button key={id} className={"bk-navbtn" + (view === id ? " active" : "")} onClick={() => setView(id)}>{icon}<span>{label}</span></button>
        ))}
      </nav>

      {toastMsg && <Toast key={toastMsg.k} msg={toastMsg.msg} tone={toastMsg.tone} onDone={() => setToastMsg(null)} />}
    </div>
  );
}

(function mount() {
  if (!window.BanKotaHabitTrackerDesignSystem_7c6538 || !window.React) return setTimeout(mount, 30);
  ReactDOM.createRoot(document.getElementById("root")).render(<App />);
})();
