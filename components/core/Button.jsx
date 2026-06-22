import React from "react";

const sizes = {
  sm: { padding: "7px 12px", fontSize: "var(--text-sm)", height: 34, radius: "var(--r-sm)", gap: 6 },
  md: { padding: "10px 18px", fontSize: "var(--text-sm)", height: 42, radius: "var(--r-control)", gap: 8 },
  lg: { padding: "13px 24px", fontSize: "var(--text-md)", height: 52, radius: "var(--r-control)", gap: 10 },
};

const variants = {
  primary: { background: "var(--accent)", color: "var(--text-on-brand)", border: "1.5px solid transparent" },
  build:   { background: "var(--positive)", color: "#fff", border: "1.5px solid transparent" },
  break:   { background: "var(--reduce)", color: "#fff", border: "1.5px solid transparent" },
  secondary: { background: "var(--surface-card)", color: "var(--text-strong)", border: "1.5px solid var(--border-strong)" },
  ghost:   { background: "transparent", color: "var(--text-body)", border: "1.5px solid transparent" },
  danger:  { background: "transparent", color: "var(--reduce)", border: "1.5px solid var(--reduce)" },
};

/** Ban Kota primary action button. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  as = "button",
  style = {},
  ...rest
}) {
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const Comp = as;
  return (
    <Comp
      disabled={as === "button" ? disabled : undefined}
      style={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : "auto",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        fontFamily: "var(--font-sans)",
        fontWeight: "var(--fw-semibold)",
        fontSize: s.fontSize,
        lineHeight: 1,
        minHeight: s.height,
        padding: s.padding,
        borderRadius: s.radius,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        textDecoration: "none",
        whiteSpace: "nowrap",
        transition: "transform var(--dur-fast) var(--ease-out), filter var(--dur) var(--ease-out), background var(--dur) var(--ease-out)",
        boxShadow: variant === "primary" || variant === "build" || variant === "break" ? "var(--shadow-sm)" : "none",
        ...v,
        ...style,
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.96)"; rest.onMouseDown?.(e); }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1)"; rest.onMouseUp?.(e); }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.filter = "none"; rest.onMouseLeave?.(e); }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = "brightness(0.96)"; rest.onMouseEnter?.(e); }}
      {...rest}
    >
      {icon}
      {children}
      {iconRight}
    </Comp>
  );
}
