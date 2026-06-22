/* Ban Kota — Mobile app (habit tracker). Exposes window.MobileApp. */
const MDS = window.BanKotaHabitTrackerDesignSystem_7c6538;
const { Card, Badge, Switch, SegmentedControl, ProgressRing, HabitToggle, StreakChip, Input, Select, Button, Avatar } = MDS;
const MI = MDS;

function MHabitIcon({ name, tone }) {
  const Comp = MI[name] || MI.Target;
  const c = tone === "break" ? "var(--reduce)" : "var(--positive)";
  const bg = tone === "break" ? "var(--reduce-soft)" : "var(--positive-soft)";
  return <span style={{ width: 38, height: 38, flex: "none", borderRadius: "var(--r-sm)", background: bg, color: c, display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Comp size={18} /></span>;
}

function MiniWeek() {
  const dows = ["M", "T", "W", "T", "F", "S", "S"];
  const today = new Date().getDay();
  const idx = (today + 6) % 7;
  return (
    <div style={{ display: "flex", gap: 6 }}>
      {dows.map((d, i) => {
        const sel = i === idx;
        const done = i < idx;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "8px 0", borderRadius: "var(--r-md)", background: sel ? "var(--accent)" : "transparent" }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: sel ? "rgba(255,255,255,.8)" : "var(--text-muted)" }}>{d}</span>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: done ? "var(--positive)" : sel ? "#fff" : "var(--border-strong)" }} />
          </div>
        );
      })}
    </div>
  );
}

function TodayScreen({ good, bad, toggleGood, toggleBad }) {
  const done = good.filter((h) => h.doneToday).length;
  return (
    <div style={{ padding: "0 18px 18px", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 8 }}>
        <div>
          <div className="bk-eyebrow" style={{ fontSize: 10 }}>{window.BKData.todayLabel()}</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--text-strong)", letterSpacing: "-0.02em" }}>{window.BKData.greeting()}, {window.BKData.user.name}</div>
        </div>
        <Avatar name="Rushmun K" size={42} />
      </div>

      <Card pad="md" style={{ display: "flex", alignItems: "center", gap: 16, background: "var(--accent)", border: "none", color: "#fff" }}>
        <ProgressRing value={done} total={good.length} size={64} stroke={7} tone="streak" showLabel={false} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, opacity: .85, fontWeight: 600 }}>Today's focus</div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22 }}>{done} of {good.length} done</div>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 30 }}>{Math.round(done / good.length * 100)}%</span>
      </Card>

      <Card pad="sm"><MiniWeek /></Card>

      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
          <h3 style={{ fontSize: 17, margin: 0 }}>Build</h3>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-faint)" }}>{done}/{good.length}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {good.map((h) => (
            <Card key={h.id} pad="sm" elevation="sm" style={{ display: "flex", alignItems: "center", gap: 12, opacity: h.doneToday ? .72 : 1 }}>
              <MHabitIcon name={h.icon} tone="build" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-strong)", textDecoration: h.doneToday ? "line-through" : "none", textDecorationColor: "var(--text-faint)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h.title}</div>
                <div style={{ marginTop: 4 }}><StreakChip days={h.streak} size="sm" /></div>
              </div>
              <HabitToggle done={h.doneToday} onToggle={() => toggleGood(h.id)} size={40} />
            </Card>
          ))}
        </div>
      </div>

      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 10 }}>
          <h3 style={{ fontSize: 17, margin: 0 }}>Break</h3>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--text-faint)" }}>{bad.filter(b => b.safeToday).length}/{bad.length} safe</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {bad.map((h) => (
            <Card key={h.id} pad="sm" elevation="sm" accent={h.safeToday ? null : "break"} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <MHabitIcon name={h.icon} tone="break" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-strong)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{h.title}</div>
                <div style={{ marginTop: 3, fontSize: 13, color: "var(--text-muted)" }}><span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: h.cleanDays ? "var(--reduce)" : "var(--text-muted)" }}>{h.cleanDays}</span> days clean</div>
              </div>
              <Switch checked={h.safeToday} onChange={() => toggleBad(h.id)} tone="break" />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function AddSheet({ open, onClose, onAdd }) {
  const [type, setType] = React.useState("build");
  const [title, setTitle] = React.useState("");
  const [cat, setCat] = React.useState("Health");
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 30, pointerEvents: open ? "auto" : "none" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "var(--scrim)", opacity: open ? 1 : 0, transition: "opacity var(--dur)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "var(--surface-overlay)", borderRadius: "var(--r-2xl) var(--r-2xl) 0 0", padding: 22, paddingBottom: 30, boxShadow: "var(--shadow-pop)", transform: open ? "translateY(0)" : "translateY(110%)", transition: "transform var(--dur-slow) var(--ease-spring)" }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: "var(--border-strong)", margin: "0 auto 18px" }} />
        <h3 style={{ fontSize: 20, margin: "0 0 4px" }}>New habit</h3>
        <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "0 0 18px" }}>Make it tiny. Make it daily.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <SegmentedControl value={type} onChange={setType} options={[{ value: "build", label: "Good", tone: "build" }, { value: "break", label: "Bad", tone: "break" }]} />
          <Input label="Habit name" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={type === "build" ? "Read 20 minutes" : "No doom-scrolling"} />
          <Select label="Category" value={cat} onChange={(e) => setCat(e.target.value)} options={window.BKData.categories} />
          <Button fullWidth variant={type === "build" ? "build" : "break"} onClick={() => { if (title.trim()) { onAdd({ type, title: title.trim(), category: cat }); setTitle(""); } }}>Add habit</Button>
        </div>
      </div>
    </div>
  );
}

function TabBar({ tab, setTab, onAdd }) {
  const tabs = [["home", MI.Home], ["calendar", MI.Calendar], ["add", null], ["stats", MI.BarChart], ["profile", MI.Award]];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, background: "var(--surface-card)", borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-around", padding: "0 12px 12px" }}>
      {tabs.map(([key, Icon]) => key === "add" ? (
        <button key="add" onClick={onAdd} style={{ width: 52, height: 52, borderRadius: "var(--r-full)", background: "var(--accent)", border: "none", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "var(--shadow-md)", marginTop: -14 }}><MI.Plus size={24} /></button>
      ) : (
        <button key={key} onClick={() => setTab(key)} style={{ background: "none", border: "none", cursor: "pointer", color: tab === key ? "var(--accent)" : "var(--text-faint)", padding: 8, marginTop: 8 }}><Icon size={23} /></button>
      ))}
    </div>
  );
}

function MobileApp({ theme = "light" }) {
  const [good, setGood] = React.useState(window.BKData.goodHabits);
  const [bad, setBad] = React.useState(window.BKData.badHabits);
  const [adding, setAdding] = React.useState(false);
  const [tab, setTab] = React.useState("home");
  function toggleGood(id) { setGood((g) => g.map((h) => h.id === id ? { ...h, doneToday: !h.doneToday, streak: h.doneToday ? Math.max(0, h.streak - 1) : h.streak + 1 } : h)); }
  function toggleBad(id) { setBad((b) => b.map((h) => h.id === id ? { ...h, safeToday: !h.safeToday, cleanDays: h.safeToday ? Math.max(0, h.cleanDays - 1) : h.cleanDays + 1 } : h)); }
  function addHabit({ type, title, category }) {
    if (type === "build") setGood((g) => [{ id: "g" + Date.now(), title, category, icon: "Target", streak: 0, doneToday: false }, ...g]);
    else setBad((b) => [{ id: "b" + Date.now(), title, category, icon: "X", cleanDays: 0, safeToday: false }, ...b]);
    setAdding(false);
  }
  return (
    <div className="bk" data-theme={theme} style={{
      position: "relative", width: 390, height: 844, background: "var(--surface-app)",
      borderRadius: 46, overflow: "hidden", boxShadow: "0 40px 90px rgba(24,23,27,.32), 0 0 0 11px #18171b, 0 0 0 13px #2a2930",
    }}>
      {/* status bar */}
      <div style={{ height: 50, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 26px 6px", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: 14, color: "var(--text-strong)" }}>
        <span>9:41</span>
        <div style={{ position: "absolute", left: "50%", top: 10, transform: "translateX(-50%)", width: 120, height: 30, background: "#18171b", borderRadius: 20 }} />
        <span style={{ display: "flex", gap: 5, alignItems: "center" }}><MI.Activity size={15} /><span style={{ fontSize: 12 }}>5G</span></span>
      </div>
      <div style={{ height: "calc(844px - 50px - 72px)", overflowY: "auto" }}>
        <TodayScreen good={good} bad={bad} toggleGood={toggleGood} toggleBad={toggleBad} />
      </div>
      <TabBar tab={tab} setTab={setTab} onAdd={() => setAdding(true)} />
      <AddSheet open={adding} onClose={() => setAdding(false)} onAdd={addHabit} />
    </div>
  );
}

window.MobileApp = MobileApp;
