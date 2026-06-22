/* Ban Kota — Web dashboard (habit tracker). Exposes window.WebApp. */
const DS = window.BanKotaHabitTrackerDesignSystem_7c6538;
const { Button, IconButton, Card, Badge, Input, Select, Switch, SegmentedControl, Dialog, Avatar, HabitToggle, StreakChip, ProgressRing, CalendarStrip } = DS;
const I = DS;

function NavItem({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 12, width: "100%", textAlign: "left",
      padding: "11px 14px", borderRadius: "var(--r-md)", border: "none", cursor: "pointer",
      background: active ? "var(--accent-soft)" : "transparent",
      color: active ? "var(--accent)" : "var(--text-body)",
      fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "var(--text-sm)",
      transition: "background var(--dur)",
    }}
      onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "var(--surface-sunken)"; }}
      onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>
      {icon}{label}
    </button>
  );
}

function Sidebar({ theme, toggleTheme }) {
  const [active, setActive] = React.useState("Today");
  const nav = [["Today", <I.Home size={19} />], ["Calendar", <I.Calendar size={19} />], ["Progress", <I.BarChart size={19} />], ["Achievements", <I.Award size={19} />]];
  return (
    <aside style={{ width: "var(--rail-w)", flex: "none", borderRight: "1px solid var(--border-subtle)", background: "var(--surface-card)", padding: "var(--s-6) var(--s-4)", display: "flex", flexDirection: "column", gap: "var(--s-6)", height: "100vh", position: "sticky", top: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 6px" }}>
        <img src={theme === "dark" ? "../../assets/logo-wordmark-dark.svg" : "../../assets/logo-wordmark.svg"} alt="Ban Kota" style={{ height: 30 }} />
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {nav.map(([label, icon]) => <NavItem key={label} icon={icon} label={label} active={active === label} onClick={() => setActive(label)} />)}
      </nav>
      <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
        <NavItem icon={theme === "dark" ? <I.Sun size={19} /> : <I.Moon size={19} />} label={theme === "dark" ? "Light mode" : "Dark mode"} onClick={toggleTheme} />
        <NavItem icon={<I.Settings size={19} />} label="Settings" />
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 8px", marginTop: 4, borderTop: "1px solid var(--border-subtle)" }}>
          <Avatar name="Rushmun K" size={36} />
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontWeight: 700, fontSize: "var(--text-sm)", color: "var(--text-strong)" }}>Rushmun</div>
            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Ban Kota</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function HabitIcon({ name, tone }) {
  const Comp = I[name] || I.Target;
  const c = tone === "break" ? "var(--reduce)" : "var(--positive)";
  const bg = tone === "break" ? "var(--reduce-soft)" : "var(--positive-soft)";
  return (
    <span style={{ width: 42, height: 42, flex: "none", borderRadius: "var(--r-md)", background: bg, color: c, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
      <Comp size={20} />
    </span>
  );
}

function GoodRow({ habit, onToggle }) {
  return (
    <Card pad="sm" elevation="sm" style={{ display: "flex", alignItems: "center", gap: 14, opacity: habit.doneToday ? 0.78 : 1, transition: "opacity var(--dur)" }}>
      <HabitIcon name={habit.icon} tone="build" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: "var(--text-md)", color: "var(--text-strong)", textDecoration: habit.doneToday ? "line-through" : "none", textDecorationColor: "var(--text-faint)" }}>{habit.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5 }}>
          <Badge tone="neutral">{habit.category}</Badge>
          <StreakChip days={habit.streak} size="sm" />
        </div>
      </div>
      <HabitToggle done={habit.doneToday} onToggle={() => onToggle(habit.id)} />
    </Card>
  );
}

function BadRow({ habit, onToggle }) {
  return (
    <Card pad="sm" elevation="sm" accent={habit.safeToday ? null : "break"} style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <HabitIcon name={habit.icon} tone="break" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: "var(--text-md)", color: "var(--text-strong)" }}>{habit.title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 5 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "var(--text-sm)", color: habit.cleanDays > 0 ? "var(--reduce)" : "var(--text-muted)" }}>{habit.cleanDays}</span>
          <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{habit.cleanDays === 1 ? "day clean" : "days clean"}</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
        <Switch checked={habit.safeToday} onChange={() => onToggle(habit.id)} tone="break" />
        <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: habit.safeToday ? "var(--positive)" : "var(--text-muted)" }}>{habit.safeToday ? "Safe today" : "Mark safe"}</span>
      </div>
    </Card>
  );
}

function SectionHead({ eyebrow, title, count }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: "var(--s-4)" }}>
      <h2 style={{ fontSize: "var(--text-xl)", margin: 0 }}>{title}</h2>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)", color: "var(--text-faint)" }}>{count}</span>
    </div>
  );
}

function AddHabitDialog({ open, onClose, onAdd }) {
  const [type, setType] = React.useState("build");
  const [title, setTitle] = React.useState("");
  const [cat, setCat] = React.useState("Health");
  function submit() {
    if (!title.trim()) return;
    onAdd({ type, title: title.trim(), category: cat });
    setTitle(""); setType("build"); setCat("Health");
  }
  return (
    <Dialog open={open} onClose={onClose} title="New habit" subtitle="Small habits, repeated daily, compound into remarkable results."
      footer={<>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant={type === "build" ? "build" : "break"} onClick={submit} icon={<I.Plus size={16} />}>Add habit</Button>
      </>}>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--s-5)" }}>
        <div>
          <div style={{ fontFamily: "var(--font-sans)", fontWeight: 600, fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: 8 }}>Habit type</div>
          <SegmentedControl value={type} onChange={setType} options={[{ value: "build", label: "Good — build", tone: "build" }, { value: "break", label: "Bad — break", tone: "break" }]} />
        </div>
        <Input label="Habit name" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={type === "build" ? "Read 20 minutes" : "No doom-scrolling"} icon={<I.Target size={16} />} autoFocus />
        <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={window.BKData.categories} />
      </div>
    </Dialog>
  );
}

function WebApp() {
  const [theme, setTheme] = React.useState("light");
  const [good, setGood] = React.useState(window.BKData.goodHabits);
  const [bad, setBad] = React.useState(window.BKData.badHabits);
  const [day, setDay] = React.useState(null);
  const [adding, setAdding] = React.useState(false);

  React.useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);

  const doneCount = good.filter((h) => h.doneToday).length;
  const safeCount = bad.filter((h) => h.safeToday).length;
  const bestStreak = Math.max(...good.map((h) => h.streak), 0);

  function toggleGood(id) { setGood((g) => g.map((h) => h.id === id ? { ...h, doneToday: !h.doneToday, streak: h.doneToday ? Math.max(0, h.streak - 1) : h.streak + 1 } : h)); }
  function toggleBad(id) { setBad((b) => b.map((h) => h.id === id ? { ...h, safeToday: !h.safeToday, cleanDays: h.safeToday ? Math.max(0, h.cleanDays - 1) : h.cleanDays + 1 } : h)); }
  function addHabit({ type, title, category }) {
    if (type === "build") setGood((g) => [{ id: "g" + Date.now(), title, category, icon: "Target", streak: 0, doneToday: false }, ...g]);
    else setBad((b) => [{ id: "b" + Date.now(), title, category, icon: "X", cleanDays: 0, safeToday: false }, ...b]);
    setAdding(false);
  }

  return (
    <div className="bk" data-theme={theme} style={{ display: "flex", minHeight: "100vh", background: "var(--surface-app)" }}>
      <Sidebar theme={theme} toggleTheme={() => setTheme((t) => t === "dark" ? "light" : "dark")} />
      <main style={{ flex: 1, minWidth: 0, padding: "var(--s-8) var(--s-10)", maxWidth: "calc(var(--page-max) + var(--s-20))", margin: "0 auto", width: "100%", boxSizing: "border-box" }}>
        {/* Header */}
        <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20, flexWrap: "wrap", marginBottom: "var(--s-7)" }}>
          <div>
            <div className="bk-eyebrow" style={{ marginBottom: 6 }}>{window.BKData.todayLabel()}</div>
            <h1 style={{ fontSize: "var(--text-3xl)", fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "var(--ls-tight)", margin: 0 }}>{window.BKData.greeting()}, {window.BKData.user.name} 👋</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "var(--text-md)", margin: "8px 0 0" }}>Here's your focus for today — one small win at a time.</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <IconButton variant="outline" label="Notifications"><I.Bell size={18} /></IconButton>
            <Button variant="primary" icon={<I.Plus size={16} />} onClick={() => setAdding(true)}>New habit</Button>
          </div>
        </header>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "var(--s-4)", marginBottom: "var(--s-7)" }}>
          <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <ProgressRing value={doneCount} total={good.length} size={72} />
            <div><div className="bk-eyebrow">Today</div><div style={{ fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--text-strong)" }}>Habits done</div></div>
          </Card>
          <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 72, height: 72, borderRadius: "var(--r-full)", background: "var(--streak-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}><I.Flame size={34} color="var(--streak)" fill="var(--streak)" /></div>
            <div><div className="bk-eyebrow">Best streak</div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{bestStreak} <span style={{ fontSize: "var(--text-base)", color: "var(--text-muted)" }}>days</span></div></div>
          </Card>
          <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 72, height: 72, borderRadius: "var(--r-full)", background: "var(--reduce-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}><I.Leaf size={32} color="var(--reduce)" /></div>
            <div><div className="bk-eyebrow">Avoiding</div><div className="bk-num" style={{ fontSize: "var(--text-2xl)", fontWeight: 700, color: "var(--text-strong)" }}>{safeCount}/{bad.length} <span style={{ fontSize: "var(--text-base)", color: "var(--text-muted)" }}>clean</span></div></div>
          </Card>
        </div>

        {/* Calendar strip */}
        <Card pad="md" style={{ marginBottom: "var(--s-8)" }}>
          <div className="bk-eyebrow" style={{ marginBottom: 12 }}>This week</div>
          <CalendarStrip selected={day} onSelect={setDay} />
        </Card>

        {/* Two-column habit sections */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "var(--s-8)" }}>
          <section>
            <SectionHead title="Good habits to build" count={`${doneCount}/${good.length} done`} />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card)" }}>
              {good.map((h) => <GoodRow key={h.id} habit={h} onToggle={toggleGood} />)}
            </div>
          </section>
          <section>
            <SectionHead title="Bad habits to break" count={`${safeCount}/${bad.length} safe`} />
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap-card)" }}>
              {bad.map((h) => <BadRow key={h.id} habit={h} onToggle={toggleBad} />)}
            </div>
          </section>
        </div>
      </main>
      <AddHabitDialog open={adding} onClose={() => setAdding(false)} onAdd={addHabit} />
    </div>
  );
}

window.WebApp = WebApp;
