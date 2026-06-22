import React from "react";

/** Circular avatar — initials or image. */
export function Avatar({ name = "", src = null, size = 40, tone = "brand", style = {} }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const tones = {
    brand: ["var(--accent-soft)", "var(--accent)"],
    build: ["var(--positive-soft)", "var(--positive-hover)"],
    break: ["var(--reduce-soft)", "var(--reduce-hover)"],
    streak: ["var(--streak-soft)", "var(--spark-700)"],
  };
  const [bg, fg] = tones[tone] || tones.brand;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flex: "none",
        borderRadius: "var(--r-full)",
        background: src ? "var(--surface-sunken)" : bg,
        color: fg,
        fontFamily: "var(--font-sans)",
        fontWeight: "var(--fw-bold)",
        fontSize: size * 0.38,
        overflow: "hidden",
        ...style,
      }}
    >
      {src ? <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : initials}
    </span>
  );
}
