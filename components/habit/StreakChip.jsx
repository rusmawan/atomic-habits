import React from "react";

/** Flame streak counter chip. */
export function StreakChip({ days = 0, label = "day streak", size = "md", style = {} }) {
  const sizes = {
    sm: { fs: "var(--text-xs)", pad: "4px 8px", icon: 13 },
    md: { fs: "var(--text-sm)", pad: "6px 11px", icon: 15 },
    lg: { fs: "var(--text-md)", pad: "8px 14px", icon: 19 },
  };
  const s = sizes[size] || sizes.md;
  const cold = days === 0;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: s.pad,
        borderRadius: "var(--r-full)",
        background: cold ? "var(--surface-sunken)" : "var(--streak-soft)",
        color: cold ? "var(--text-muted)" : "var(--spark-700)",
        fontFamily: "var(--font-sans)",
        fontWeight: "var(--fw-semibold)",
        fontSize: s.fs,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <svg width={s.icon} height={s.icon} viewBox="0 0 24 24" fill={cold ? "none" : "var(--streak)"} stroke={cold ? "currentColor" : "var(--streak)"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2c1 4 4 5 4 9a4 4 0 0 1-8 0c0-1 .5-2 1-2.5C9 10 9 7 12 2Z" />
        <path d="M12 22a6 6 0 0 0 6-6c0-3-2-5-3-7 .5 4-2 5-3 5-1.5 0-2-1.5-2-3-1.5 1.5-4 4-4 7a6 6 0 0 0 6 4Z" opacity="0" />
      </svg>
      <span className="bk-num" style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>{days}</span>
      <span style={{ fontWeight: "var(--fw-medium)" }}>{label}</span>
    </span>
  );
}
