import React from "react";

/** Modal dialog with scrim. Render conditionally on `open`. */
export function Dialog({ open, onClose, title, subtitle, children, footer, width = 440 }) {
  React.useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "var(--scrim)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--s-5)",
        zIndex: 100,
        animation: "bk-scrim-in var(--dur) var(--ease-out)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        style={{
          width: "100%",
          maxWidth: width,
          background: "var(--surface-overlay)",
          borderRadius: "var(--r-xl)",
          boxShadow: "var(--shadow-pop)",
          padding: "var(--s-6)",
          animation: "bk-pop-in var(--dur-slow) var(--ease-spring)",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {(title || subtitle) && (
          <div style={{ marginBottom: "var(--s-5)" }}>
            {title && <h3 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--fw-bold)", fontSize: "var(--text-xl)", color: "var(--text-strong)", margin: 0, letterSpacing: "var(--ls-snug)" }}>{title}</h3>}
            {subtitle && <p style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-muted)", margin: "6px 0 0" }}>{subtitle}</p>}
          </div>
        )}
        {children}
        {footer && <div style={{ display: "flex", gap: "var(--s-3)", justifyContent: "flex-end", marginTop: "var(--s-6)" }}>{footer}</div>}
      </div>
    </div>
  );
}
