import React from "react";

/** Square icon-only button. */
export function IconButton({
  children,
  size = "md",
  variant = "ghost",
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  const dim = { sm: 32, md: 40, lg: 48 }[size] || 40;
  const variants = {
    ghost: { background: "transparent", color: "var(--text-body)", border: "1.5px solid transparent" },
    soft: { background: "var(--surface-sunken)", color: "var(--text-strong)", border: "1.5px solid transparent" },
    outline: { background: "var(--surface-card)", color: "var(--text-strong)", border: "1.5px solid var(--border-strong)" },
    solid: { background: "var(--accent)", color: "#fff", border: "1.5px solid transparent" },
  };
  return (
    <button
      aria-label={label}
      title={label}
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: dim,
        height: dim,
        borderRadius: "var(--r-control)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "background var(--dur) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
        ...variants[variant],
        ...style,
      }}
      onMouseEnter={(e) => { if (variant === "ghost" && !disabled) e.currentTarget.style.background = "var(--surface-sunken)"; rest.onMouseEnter?.(e); }}
      onMouseLeave={(e) => { if (variant === "ghost") e.currentTarget.style.background = "transparent"; rest.onMouseLeave?.(e); }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.9)"; rest.onMouseDown?.(e); }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1)"; rest.onMouseUp?.(e); }}
      {...rest}
    >
      {children}
    </button>
  );
}
