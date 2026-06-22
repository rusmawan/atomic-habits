import React from "react";

/** On/off switch. */
export function Switch({ checked = false, onChange, tone = "brand", disabled = false, label, style = {}, ...rest }) {
  const track = checked
    ? { brand: "var(--accent)", build: "var(--positive)", break: "var(--reduce)" }[tone]
    : "var(--border-strong)";
  const toggle = (
    <button
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      style={{
        width: 48,
        height: 28,
        flex: "none",
        borderRadius: "var(--r-full)",
        background: track,
        border: "none",
        padding: 3,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background var(--dur) var(--ease-out)",
        display: "flex",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          width: 22,
          height: 22,
          borderRadius: "var(--r-full)",
          background: "#fff",
          boxShadow: "var(--shadow-sm)",
          transform: checked ? "translateX(20px)" : "translateX(0)",
          transition: "transform var(--dur) var(--ease-spring)",
        }}
      />
    </button>
  );
  if (!label) return toggle;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer" }}>
      {toggle}
      <span style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", fontWeight: "var(--fw-medium)", color: "var(--text-body)" }}>{label}</span>
    </label>
  );
}
