import React from "react";

/** Surface container. */
export function Card({
  children,
  as = "div",
  pad = "md",
  elevation = "sm",
  accent = null,
  interactive = false,
  style = {},
  ...rest
}) {
  const Comp = as;
  const pads = { none: 0, sm: "var(--s-4)", md: "var(--pad-card)", lg: "var(--s-6)" };
  const shadows = { none: "none", sm: "var(--shadow-sm)", md: "var(--shadow-md)", lg: "var(--shadow-lg)" };
  const accentColor = accent ? { build: "var(--positive)", break: "var(--reduce)", brand: "var(--accent)", streak: "var(--streak)" }[accent] : null;
  return (
    <Comp
      style={{
        position: "relative",
        background: "var(--surface-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--r-card)",
        padding: pads[pad],
        boxShadow: shadows[elevation],
        transition: "box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)",
        overflow: "hidden",
        ...style,
      }}
      onMouseEnter={(e) => { if (interactive) { e.currentTarget.style.boxShadow = "var(--shadow-lg)"; e.currentTarget.style.transform = "translateY(-2px)"; } rest.onMouseEnter?.(e); }}
      onMouseLeave={(e) => { if (interactive) { e.currentTarget.style.boxShadow = shadows[elevation]; e.currentTarget.style.transform = "none"; } rest.onMouseLeave?.(e); }}
      {...rest}
    >
      {accentColor && (
        <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 4, background: accentColor }} />
      )}
      {children}
    </Comp>
  );
}
