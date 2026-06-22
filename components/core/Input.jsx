import React from "react";

/** Text input with optional label and leading icon. */
export function Input({
  label,
  hint,
  icon = null,
  error = false,
  style = {},
  id,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id || React.useId();
  const borderColor = error ? "var(--reduce)" : focused ? "var(--accent)" : "var(--border-strong)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%" }}>
      {label && (
        <label htmlFor={inputId} style={{ fontFamily: "var(--font-sans)", fontWeight: "var(--fw-semibold)", fontSize: "var(--text-sm)", color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "var(--surface-card)",
          border: `1.5px solid ${borderColor}`,
          borderRadius: "var(--r-control)",
          padding: "0 14px",
          boxShadow: focused ? `0 0 0 4px var(--focus-ring)` : "none",
          transition: "border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)",
        }}
      >
        {icon && <span style={{ color: "var(--text-muted)", display: "inline-flex" }}>{icon}</span>}
        <input
          id={inputId}
          onFocus={(e) => { setFocused(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocused(false); rest.onBlur?.(e); }}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--text-base)",
            color: "var(--text-strong)",
            height: 46,
            ...style,
          }}
          {...rest}
        />
      </div>
      {hint && (
        <span style={{ fontSize: "var(--text-xs)", color: error ? "var(--reduce)" : "var(--text-muted)" }}>{hint}</span>
      )}
    </div>
  );
}
