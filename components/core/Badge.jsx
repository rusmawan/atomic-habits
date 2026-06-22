import React from "react";

/** Small status/label pill. */
export function Badge({ children, tone = "neutral", variant = "soft", style = {}, ...rest }) {
  const tones = {
    neutral: { soft: ["var(--surface-sunken)", "var(--text-body)"], solid: ["var(--ink-700)", "#fff"] },
    brand: { soft: ["var(--accent-soft)", "var(--accent)"], solid: ["var(--accent)", "#fff"] },
    build: { soft: ["var(--positive-soft)", "var(--positive-hover)"], solid: ["var(--positive)", "#fff"] },
    break: { soft: ["var(--reduce-soft)", "var(--reduce-hover)"], solid: ["var(--reduce)", "#fff"] },
    streak: { soft: ["var(--streak-soft)", "var(--spark-700)"], solid: ["var(--streak)", "#fff"] },
  };
  const [bg, fg] = (tones[tone] || tones.neutral)[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: bg,
        color: fg,
        fontFamily: "var(--font-sans)",
        fontWeight: "var(--fw-semibold)",
        fontSize: "var(--text-xs)",
        lineHeight: 1,
        padding: "5px 9px",
        borderRadius: "var(--r-full)",
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
