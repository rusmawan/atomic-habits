import React from "react";

/** Horizontal 7-day calendar strip with selectable days. */
export function CalendarStrip({ days = defaultWeek(), selected, onSelect, style = {} }) {
  return (
    <div style={{ display: "flex", gap: 8, ...style }}>
      {days.map((d) => {
        const isSel = d.key === selected;
        return (
          <button
            key={d.key}
            onClick={() => onSelect?.(d.key)}
            style={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "10px 4px",
              borderRadius: "var(--r-md)",
              cursor: "pointer",
              border: "1.5px solid",
              borderColor: isSel ? "var(--accent)" : "var(--border-subtle)",
              background: isSel ? "var(--accent)" : "var(--surface-card)",
              transition: "all var(--dur) var(--ease-out)",
            }}
          >
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-2xs)", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: isSel ? "rgba(255,255,255,.85)" : "var(--text-muted)" }}>{d.dow}</span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-md)", fontWeight: 700, color: isSel ? "#fff" : "var(--text-strong)" }}>{d.date}</span>
            <span style={{ width: 5, height: 5, borderRadius: "var(--r-full)", background: d.complete ? (isSel ? "#fff" : "var(--positive)") : "transparent" }} />
          </button>
        );
      })}
    </div>
  );
}

function defaultWeek() {
  const dows = ["S", "M", "T", "W", "T", "F", "S"];
  const today = new Date();
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push({ key: d.toISOString().slice(0, 10), dow: dows[d.getDay()], date: d.getDate(), complete: i !== 0 && Math.random() > 0.4 });
  }
  return out;
}
