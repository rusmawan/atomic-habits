import React from "react";

/** Native-backed select with brand styling. */
export function Select({ label, options = [], value, onChange, style = {}, id, ...rest }) {
  const [focused, setFocused] = React.useState(false);
  const selId = id || React.useId();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
      {label && (
        <label htmlFor={selId} style={{ fontFamily: "var(--font-sans)", fontWeight: "var(--fw-semibold)", fontSize: "var(--text-sm)", color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        <select
          id={selId}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            appearance: "none",
            WebkitAppearance: "none",
            width: "100%",
            height: 48,
            padding: "0 40px 0 14px",
            background: "var(--surface-card)",
            border: `1.5px solid ${focused ? "var(--accent)" : "var(--border-strong)"}`,
            borderRadius: "var(--r-control)",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--text-base)",
            color: "var(--text-strong)",
            cursor: "pointer",
            outline: "none",
            boxShadow: focused ? "0 0 0 4px var(--focus-ring)" : "none",
            transition: "border-color var(--dur), box-shadow var(--dur)",
            ...style,
          }}
          {...rest}
        >
          {options.map((o) => {
            const opt = typeof o === "string" ? { value: o, label: o } : o;
            return <option key={opt.value} value={opt.value}>{opt.label}</option>;
          })}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", right: 14, pointerEvents: "none" }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}
