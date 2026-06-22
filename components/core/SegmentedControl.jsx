import React from "react";

/** Pill segmented control for 2–3 mutually exclusive options. */
export function SegmentedControl({ options = [], value, onChange, tone = "brand", style = {} }) {
  const active = { brand: "var(--accent)", build: "var(--positive)", break: "var(--reduce)" };
  return (
    <div
      role="tablist"
      style={{
        display: "inline-flex",
        background: "var(--surface-sunken)",
        borderRadius: "var(--r-full)",
        padding: 4,
        gap: 2,
        width: "100%",
        ...style,
      }}
    >
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        const sel = opt.value === value;
        const activeColor = active[opt.tone || tone];
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={sel}
            onClick={() => onChange?.(opt.value)}
            style={{
              flex: 1,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              border: "none",
              cursor: "pointer",
              padding: "9px 14px",
              borderRadius: "var(--r-full)",
              fontFamily: "var(--font-sans)",
              fontWeight: "var(--fw-semibold)",
              fontSize: "var(--text-sm)",
              background: sel ? "var(--surface-card)" : "transparent",
              color: sel ? activeColor : "var(--text-muted)",
              boxShadow: sel ? "var(--shadow-sm)" : "none",
              transition: "color var(--dur), background var(--dur)",
            }}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
