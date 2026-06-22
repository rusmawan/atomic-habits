import React from "react";

/** Large circular completion toggle for a good habit. */
export function HabitToggle({ done = false, onToggle, size = 44, tone = "build", disabled = false, style = {} }) {
  const color = tone === "break" ? "var(--reduce)" : "var(--positive)";
  return (
    <button
      aria-pressed={done}
      aria-label={done ? "Mark incomplete" : "Mark complete"}
      disabled={disabled}
      onClick={() => !disabled && onToggle?.(!done)}
      style={{
        width: size,
        height: size,
        flex: "none",
        borderRadius: "var(--r-full)",
        cursor: disabled ? "not-allowed" : "pointer",
        border: done ? `2px solid ${color}` : "2px solid var(--border-strong)",
        background: done ? color : "var(--surface-card)",
        color: "#fff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out), transform var(--dur-fast)",
        ...style,
      }}
      onMouseEnter={(e) => { if (!done && !disabled) e.currentTarget.style.borderColor = color; }}
      onMouseLeave={(e) => { if (!done) e.currentTarget.style.borderColor = "var(--border-strong)"; }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.9)"; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
    >
      {done && (
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" style={{ animation: "bk-check-pop var(--dur-celebrate) var(--ease-spring)" }}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </button>
  );
}
