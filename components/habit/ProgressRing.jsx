import React from "react";

/** Circular progress ring for daily completion. */
export function ProgressRing({ value = 0, total = 1, size = 72, stroke = 8, tone = "build", showLabel = true, style = {} }) {
  const pct = total > 0 ? Math.min(1, value / total) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = { build: "var(--positive)", brand: "var(--accent)", streak: "var(--streak)", break: "var(--reduce)" }[tone] || "var(--positive)";
  return (
    <div style={{ position: "relative", width: size, height: size, ...style }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-sunken)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: "stroke-dashoffset var(--dur-slow) var(--ease-out)" }}
        />
      </svg>
      {showLabel && (
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: size * 0.26, color: "var(--text-strong)", lineHeight: 1 }}>{value}<span style={{ color: "var(--text-faint)" }}>/{total}</span></span>
        </div>
      )}
    </div>
  );
}
