/* @ds-bundle: {"format":3,"namespace":"BanKotaHabitTrackerDesignSystem_7c6538","components":[{"name":"Check","sourcePath":"assets/icons.jsx"},{"name":"Plus","sourcePath":"assets/icons.jsx"},{"name":"X","sourcePath":"assets/icons.jsx"},{"name":"ChevronLeft","sourcePath":"assets/icons.jsx"},{"name":"ChevronRight","sourcePath":"assets/icons.jsx"},{"name":"ChevronDown","sourcePath":"assets/icons.jsx"},{"name":"Flame","sourcePath":"assets/icons.jsx"},{"name":"BookOpen","sourcePath":"assets/icons.jsx"},{"name":"Droplet","sourcePath":"assets/icons.jsx"},{"name":"Moon","sourcePath":"assets/icons.jsx"},{"name":"Sun","sourcePath":"assets/icons.jsx"},{"name":"Activity","sourcePath":"assets/icons.jsx"},{"name":"Brain","sourcePath":"assets/icons.jsx"},{"name":"Dumbbell","sourcePath":"assets/icons.jsx"},{"name":"Cigarette","sourcePath":"assets/icons.jsx"},{"name":"Wine","sourcePath":"assets/icons.jsx"},{"name":"Smartphone","sourcePath":"assets/icons.jsx"},{"name":"Cookie","sourcePath":"assets/icons.jsx"},{"name":"Home","sourcePath":"assets/icons.jsx"},{"name":"Calendar","sourcePath":"assets/icons.jsx"},{"name":"BarChart","sourcePath":"assets/icons.jsx"},{"name":"TrendingUp","sourcePath":"assets/icons.jsx"},{"name":"Settings","sourcePath":"assets/icons.jsx"},{"name":"Bell","sourcePath":"assets/icons.jsx"},{"name":"Target","sourcePath":"assets/icons.jsx"},{"name":"MoreHorizontal","sourcePath":"assets/icons.jsx"},{"name":"Award","sourcePath":"assets/icons.jsx"},{"name":"Search","sourcePath":"assets/icons.jsx"},{"name":"Leaf","sourcePath":"assets/icons.jsx"},{"name":"Pencil","sourcePath":"assets/icons.jsx"},{"name":"Trash","sourcePath":"assets/icons.jsx"},{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Dialog","sourcePath":"components/core/Dialog.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"SegmentedControl","sourcePath":"components/core/SegmentedControl.jsx"},{"name":"Select","sourcePath":"components/core/Select.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"CalendarStrip","sourcePath":"components/habit/CalendarStrip.jsx"},{"name":"HabitToggle","sourcePath":"components/habit/HabitToggle.jsx"},{"name":"ProgressRing","sourcePath":"components/habit/ProgressRing.jsx"},{"name":"StreakChip","sourcePath":"components/habit/StreakChip.jsx"}],"sourceHashes":{"assets/icons.jsx":"b858f784f9ec","components/core/Avatar.jsx":"e537203b0404","components/core/Badge.jsx":"47a50571ce64","components/core/Button.jsx":"9fac7e3e19fb","components/core/Card.jsx":"52fa96b587ed","components/core/Dialog.jsx":"d44bb519d688","components/core/IconButton.jsx":"3fd6693d3e06","components/core/Input.jsx":"818de12e9893","components/core/SegmentedControl.jsx":"88c816313611","components/core/Select.jsx":"e62ceee4114a","components/core/Switch.jsx":"9fdbb49e8a8d","components/habit/CalendarStrip.jsx":"13830112ca40","components/habit/HabitToggle.jsx":"da1b07173bec","components/habit/ProgressRing.jsx":"b0a25423b538","components/habit/StreakChip.jsx":"f36f7b4c2f08","ui_kits/_shared/habits.js":"a553f855a44d","ui_kits/mobile_app/MobileApp.jsx":"7718eea082e7","ui_kits/web_dashboard/App.jsx":"d267317dd60e"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BanKotaHabitTrackerDesignSystem_7c6538 = window.BanKotaHabitTrackerDesignSystem_7c6538 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/icons.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Lucide-geometry icon set, bundled inline for reliability.
   In production prefer `lucide-react`. 24×24, 2px stroke, round caps. */
function make(paths, fillRule) {
  return function Icon({
    size = 22,
    color = "currentColor",
    strokeWidth = 2,
    fill = "none",
    style = {},
    ...rest
  }) {
    return /*#__PURE__*/React.createElement("svg", _extends({
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: fill,
      stroke: color,
      strokeWidth: strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: {
        display: "block",
        flex: "none",
        ...style
      }
    }, rest), paths.map((d, i) => typeof d === "string" ? /*#__PURE__*/React.createElement("path", {
      key: i,
      d: d
    }) : React.createElement(d.tag, {
      key: i,
      ...d.attr
    })));
  };
}
const Check = make(["M20 6 9 17l-5-5"]);
const Plus = make(["M5 12h14", "M12 5v14"]);
const X = make(["M18 6 6 18", "M6 6l12 12"]);
const ChevronLeft = make(["m15 18-6-6 6-6"]);
const ChevronRight = make(["m9 18 6-6-6-6"]);
const ChevronDown = make(["m6 9 6 6 6-6"]);
const Flame = make(["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"]);
const BookOpen = make(["M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z", "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"]);
const Droplet = make(["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"]);
const Moon = make(["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"]);
const Sun = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 4
  }
}, "M12 2v2", "M12 20v2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41"]);
const Activity = make(["M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"]);
const Brain = make(["M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z", "M12 5a3 3 0 1 1 5.997.142 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"]);
const Dumbbell = make(["m6.5 6.5 11 11", "m21 21-1-1", "m3 3 1 1", "m18 22 4-4", "m2 6 4-4", "m3 10 7-7", "m14 21 7-7"]);
const Cigarette = make([{
  tag: "rect",
  attr: {
    x: 2,
    y: 12,
    width: 18,
    height: 4,
    rx: 1
  }
}, "M22 12v4", "M18 8c0-2.5-2-2.5-2-5", "M22 8c0-2.5-2-2.5-2-5"]);
const Wine = make(["M8 22h8", "M7 10h10", "M12 15v7", "M12 15a5 5 0 0 0 5-5c0-2-.5-4-1-6H8c-.5 2-1 4-1 6a5 5 0 0 0 5 5Z"]);
const Smartphone = make([{
  tag: "rect",
  attr: {
    x: 5,
    y: 2,
    width: 14,
    height: 20,
    rx: 2
  }
}, "M12 18h.01"]);
const Cookie = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 9
  }
}, "M8.5 8.5v.01", "M16 15.5v.01", "M12 12v.01", "M11 17v.01", "M7 14v.01"]);
const Home = make(["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"]);
const Calendar = make([{
  tag: "rect",
  attr: {
    x: 3,
    y: 4,
    width: 18,
    height: 18,
    rx: 2
  }
}, "M16 2v4", "M8 2v4", "M3 10h18"]);
const BarChart = make(["M3 3v18h18", "M18 17V9", "M13 17V5", "M8 17v-3"]);
const TrendingUp = make(["M22 7 13.5 15.5 8.5 10.5 2 17", "M16 7h6v6"]);
const Settings = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 3
  }
}, "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"]);
const Bell = make(["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.94 1.94 0 0 0 3.4 0"]);
const Target = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 10
  }
}, {
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 6
  }
}, {
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 2
  }
}]);
const MoreHorizontal = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 12,
    r: 1
  }
}, {
  tag: "circle",
  attr: {
    cx: 19,
    cy: 12,
    r: 1
  }
}, {
  tag: "circle",
  attr: {
    cx: 5,
    cy: 12,
    r: 1
  }
}]);
const Award = make([{
  tag: "circle",
  attr: {
    cx: 12,
    cy: 8,
    r: 6
  }
}, "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"]);
const Search = make([{
  tag: "circle",
  attr: {
    cx: 11,
    cy: 11,
    r: 8
  }
}, "m21 21-4.3-4.3"]);
const Leaf = make(["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z", "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"]);
const Pencil = make(["M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", "m15 5 4 4"]);
const Trash = make(["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"]);
if (typeof window !== "undefined") {
  window.BKIcons = {
    Check,
    Plus,
    X,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Flame,
    BookOpen,
    Droplet,
    Moon,
    Sun,
    Activity,
    Brain,
    Dumbbell,
    Cigarette,
    Wine,
    Smartphone,
    Cookie,
    Home,
    Calendar,
    BarChart,
    TrendingUp,
    Settings,
    Bell,
    Target,
    MoreHorizontal,
    Award,
    Search,
    Leaf,
    Pencil,
    Trash
  };
}
Object.assign(__ds_scope, { Check, Plus, X, ChevronLeft, ChevronRight, ChevronDown, Flame, BookOpen, Droplet, Moon, Sun, Activity, Brain, Dumbbell, Cigarette, Wine, Smartphone, Cookie, Home, Calendar, BarChart, TrendingUp, Settings, Bell, Target, MoreHorizontal, Award, Search, Leaf, Pencil, Trash });
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/icons.jsx", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
/** Circular avatar — initials or image. */
function Avatar({
  name = "",
  src = null,
  size = 40,
  tone = "brand",
  style = {}
}) {
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const tones = {
    brand: ["var(--accent-soft)", "var(--accent)"],
    build: ["var(--positive-soft)", "var(--positive-hover)"],
    break: ["var(--reduce-soft)", "var(--reduce-hover)"],
    streak: ["var(--streak-soft)", "var(--spark-700)"]
  };
  const [bg, fg] = tones[tone] || tones.brand;
  return /*#__PURE__*/React.createElement("span", {
    style: {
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
      ...style
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Small status/label pill. */
function Badge({
  children,
  tone = "neutral",
  variant = "soft",
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      soft: ["var(--surface-sunken)", "var(--text-body)"],
      solid: ["var(--ink-700)", "#fff"]
    },
    brand: {
      soft: ["var(--accent-soft)", "var(--accent)"],
      solid: ["var(--accent)", "#fff"]
    },
    build: {
      soft: ["var(--positive-soft)", "var(--positive-hover)"],
      solid: ["var(--positive)", "#fff"]
    },
    break: {
      soft: ["var(--reduce-soft)", "var(--reduce-hover)"],
      solid: ["var(--reduce)", "#fff"]
    },
    streak: {
      soft: ["var(--streak-soft)", "var(--spark-700)"],
      solid: ["var(--streak)", "#fff"]
    }
  };
  const [bg, fg] = (tones[tone] || tones.neutral)[variant];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      background: bg,
      color: fg,
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--text-xs)",
      lineHeight: 1,
      padding: "5px 9px",
      borderRadius: "var(--r-full)",
      whiteSpace: "nowrap",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const sizes = {
  sm: {
    padding: "7px 12px",
    fontSize: "var(--text-sm)",
    height: 34,
    radius: "var(--r-sm)",
    gap: 6
  },
  md: {
    padding: "10px 18px",
    fontSize: "var(--text-sm)",
    height: 42,
    radius: "var(--r-control)",
    gap: 8
  },
  lg: {
    padding: "13px 24px",
    fontSize: "var(--text-md)",
    height: 52,
    radius: "var(--r-control)",
    gap: 10
  }
};
const variants = {
  primary: {
    background: "var(--accent)",
    color: "var(--text-on-brand)",
    border: "1.5px solid transparent"
  },
  build: {
    background: "var(--positive)",
    color: "#fff",
    border: "1.5px solid transparent"
  },
  break: {
    background: "var(--reduce)",
    color: "#fff",
    border: "1.5px solid transparent"
  },
  secondary: {
    background: "var(--surface-card)",
    color: "var(--text-strong)",
    border: "1.5px solid var(--border-strong)"
  },
  ghost: {
    background: "transparent",
    color: "var(--text-body)",
    border: "1.5px solid transparent"
  },
  danger: {
    background: "transparent",
    color: "var(--reduce)",
    border: "1.5px solid var(--reduce)"
  }
};

/** Ban Kota primary action button. */
function Button({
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
  return /*#__PURE__*/React.createElement(Comp, _extends({
    disabled: as === "button" ? disabled : undefined,
    style: {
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
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.96)";
      rest.onMouseDown?.(e);
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
      rest.onMouseUp?.(e);
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.filter = "none";
      rest.onMouseLeave?.(e);
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = "brightness(0.96)";
      rest.onMouseEnter?.(e);
    }
  }, rest), icon, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Surface container. */
function Card({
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
  const pads = {
    none: 0,
    sm: "var(--s-4)",
    md: "var(--pad-card)",
    lg: "var(--s-6)"
  };
  const shadows = {
    none: "none",
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)"
  };
  const accentColor = accent ? {
    build: "var(--positive)",
    break: "var(--reduce)",
    brand: "var(--accent)",
    streak: "var(--streak)"
  }[accent] : null;
  return /*#__PURE__*/React.createElement(Comp, _extends({
    style: {
      position: "relative",
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--r-card)",
      padding: pads[pad],
      boxShadow: shadows[elevation],
      transition: "box-shadow var(--dur) var(--ease-out), transform var(--dur) var(--ease-out)",
      overflow: "hidden",
      ...style
    },
    onMouseEnter: e => {
      if (interactive) {
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }
      rest.onMouseEnter?.(e);
    },
    onMouseLeave: e => {
      if (interactive) {
        e.currentTarget.style.boxShadow = shadows[elevation];
        e.currentTarget.style.transform = "none";
      }
      rest.onMouseLeave?.(e);
    }
  }, rest), accentColor && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      background: accentColor
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Dialog.jsx
try { (() => {
/** Modal dialog with scrim. Render conditionally on `open`. */
function Dialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 440
}) {
  React.useEffect(() => {
    const onKey = e => e.key === "Escape" && onClose?.();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      background: "var(--scrim)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "var(--s-5)",
      zIndex: 100,
      animation: "bk-scrim-in var(--dur) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    role: "dialog",
    "aria-modal": "true",
    style: {
      width: "100%",
      maxWidth: width,
      background: "var(--surface-overlay)",
      borderRadius: "var(--r-xl)",
      boxShadow: "var(--shadow-pop)",
      padding: "var(--s-6)",
      animation: "bk-pop-in var(--dur-slow) var(--ease-spring)",
      maxHeight: "90vh",
      overflowY: "auto"
    }
  }, (title || subtitle) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "var(--s-5)"
    }
  }, title && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--text-xl)",
      color: "var(--text-strong)",
      margin: 0,
      letterSpacing: "var(--ls-snug)"
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      margin: "6px 0 0"
    }
  }, subtitle)), children, footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--s-3)",
      justifyContent: "flex-end",
      marginTop: "var(--s-6)"
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square icon-only button. */
function IconButton({
  children,
  size = "md",
  variant = "ghost",
  label,
  disabled = false,
  style = {},
  ...rest
}) {
  const dim = {
    sm: 32,
    md: 40,
    lg: 48
  }[size] || 40;
  const variants = {
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1.5px solid transparent"
    },
    soft: {
      background: "var(--surface-sunken)",
      color: "var(--text-strong)",
      border: "1.5px solid transparent"
    },
    outline: {
      background: "var(--surface-card)",
      color: "var(--text-strong)",
      border: "1.5px solid var(--border-strong)"
    },
    solid: {
      background: "var(--accent)",
      color: "#fff",
      border: "1.5px solid transparent"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled,
    style: {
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
      ...style
    },
    onMouseEnter: e => {
      if (variant === "ghost" && !disabled) e.currentTarget.style.background = "var(--surface-sunken)";
      rest.onMouseEnter?.(e);
    },
    onMouseLeave: e => {
      if (variant === "ghost") e.currentTarget.style.background = "transparent";
      rest.onMouseLeave?.(e);
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.9)";
      rest.onMouseDown?.(e);
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
      rest.onMouseUp?.(e);
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Text input with optional label and leading icon. */
function Input({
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
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--text-sm)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      background: "var(--surface-card)",
      border: `1.5px solid ${borderColor}`,
      borderRadius: "var(--r-control)",
      padding: "0 14px",
      boxShadow: focused ? `0 0 0 4px var(--focus-ring)` : "none",
      transition: "border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out)"
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      display: "inline-flex"
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: e => {
      setFocused(true);
      rest.onFocus?.(e);
    },
    onBlur: e => {
      setFocused(false);
      rest.onBlur?.(e);
    },
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-base)",
      color: "var(--text-strong)",
      height: 46,
      ...style
    }
  }, rest))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: error ? "var(--reduce)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/SegmentedControl.jsx
try { (() => {
/** Pill segmented control for 2–3 mutually exclusive options. */
function SegmentedControl({
  options = [],
  value,
  onChange,
  tone = "brand",
  style = {}
}) {
  const active = {
    brand: "var(--accent)",
    build: "var(--positive)",
    break: "var(--reduce)"
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: "inline-flex",
      background: "var(--surface-sunken)",
      borderRadius: "var(--r-full)",
      padding: 4,
      gap: 2,
      width: "100%",
      ...style
    }
  }, options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    const sel = opt.value === value;
    const activeColor = active[opt.tone || tone];
    return /*#__PURE__*/React.createElement("button", {
      key: opt.value,
      role: "tab",
      "aria-selected": sel,
      onClick: () => onChange?.(opt.value),
      style: {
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
        transition: "color var(--dur), background var(--dur)"
      }
    }, opt.icon, opt.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/core/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native-backed select with brand styling. */
function Select({
  label,
  options = [],
  value,
  onChange,
  style = {},
  id,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const selId = id || React.useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      width: "100%"
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      fontSize: "var(--text-sm)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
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
      ...style
    }
  }, rest), options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-muted)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: "absolute",
      right: 14,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Select.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** On/off switch. */
function Switch({
  checked = false,
  onChange,
  tone = "brand",
  disabled = false,
  label,
  style = {},
  ...rest
}) {
  const track = checked ? {
    brand: "var(--accent)",
    build: "var(--positive)",
    break: "var(--reduce)"
  }[tone] : "var(--border-strong)";
  const toggle = /*#__PURE__*/React.createElement("button", _extends({
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange?.(!checked),
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: "var(--r-full)",
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transform: checked ? "translateX(20px)" : "translateX(0)",
      transition: "transform var(--dur) var(--ease-spring)"
    }
  }));
  if (!label) return toggle;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer"
    }
  }, toggle, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--fw-medium)",
      color: "var(--text-body)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/habit/CalendarStrip.jsx
try { (() => {
/** Horizontal 7-day calendar strip with selectable days. */
function CalendarStrip({
  days = defaultWeek(),
  selected,
  onSelect,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      ...style
    }
  }, days.map(d => {
    const isSel = d.key === selected;
    return /*#__PURE__*/React.createElement("button", {
      key: d.key,
      onClick: () => onSelect?.(d.key),
      style: {
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "10px 4px",
        borderRadius: "var(--r-md)",
        cursor: "pointer",
        border: "1.5px solid",
        borderColor: isSel ? "var(--accent)" : "var(--border-subtle)",
        background: isSel ? "var(--accent)" : "var(--surface-card)",
        transition: "all var(--dur) var(--ease-out)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-2xs)",
        fontWeight: 700,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: isSel ? "rgba(255,255,255,.85)" : "var(--text-muted)"
      }
    }, d.dow), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-md)",
        fontWeight: 700,
        color: isSel ? "#fff" : "var(--text-strong)"
      }
    }, d.date), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 5,
        height: 5,
        borderRadius: "var(--r-full)",
        background: d.complete ? isSel ? "#fff" : "var(--positive)" : "transparent"
      }
    }));
  }));
}
function defaultWeek() {
  const dows = ["S", "M", "T", "W", "T", "F", "S"];
  const today = new Date();
  const out = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push({
      key: d.toISOString().slice(0, 10),
      dow: dows[d.getDay()],
      date: d.getDate(),
      complete: i !== 0 && Math.random() > 0.4
    });
  }
  return out;
}
Object.assign(__ds_scope, { CalendarStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/habit/CalendarStrip.jsx", error: String((e && e.message) || e) }); }

// components/habit/HabitToggle.jsx
try { (() => {
/** Large circular completion toggle for a good habit. */
function HabitToggle({
  done = false,
  onToggle,
  size = 44,
  tone = "build",
  disabled = false,
  style = {}
}) {
  const color = tone === "break" ? "var(--reduce)" : "var(--positive)";
  return /*#__PURE__*/React.createElement("button", {
    "aria-pressed": done,
    "aria-label": done ? "Mark incomplete" : "Mark complete",
    disabled: disabled,
    onClick: () => !disabled && onToggle?.(!done),
    style: {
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
      ...style
    },
    onMouseEnter: e => {
      if (!done && !disabled) e.currentTarget.style.borderColor = color;
    },
    onMouseLeave: e => {
      if (!done) e.currentTarget.style.borderColor = "var(--border-strong)";
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.9)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
    }
  }, done && /*#__PURE__*/React.createElement("svg", {
    width: size * 0.5,
    height: size * 0.5,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      animation: "bk-check-pop var(--dur-celebrate) var(--ease-spring)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })));
}
Object.assign(__ds_scope, { HabitToggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/habit/HabitToggle.jsx", error: String((e && e.message) || e) }); }

// components/habit/ProgressRing.jsx
try { (() => {
/** Circular progress ring for daily completion. */
function ProgressRing({
  value = 0,
  total = 1,
  size = 72,
  stroke = 8,
  tone = "build",
  showLabel = true,
  style = {}
}) {
  const pct = total > 0 ? Math.min(1, value / total) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const color = {
    build: "var(--positive)",
    brand: "var(--accent)",
    streak: "var(--streak)",
    break: "var(--reduce)"
  }[tone] || "var(--positive)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: "rotate(-90deg)"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "var(--surface-sunken)",
    strokeWidth: stroke
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: color,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - pct),
    style: {
      transition: "stroke-dashoffset var(--dur-slow) var(--ease-out)"
    }
  })), showLabel && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 700,
      fontSize: size * 0.26,
      color: "var(--text-strong)",
      lineHeight: 1
    }
  }, value, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-faint)"
    }
  }, "/", total))));
}
Object.assign(__ds_scope, { ProgressRing });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/habit/ProgressRing.jsx", error: String((e && e.message) || e) }); }

// components/habit/StreakChip.jsx
try { (() => {
/** Flame streak counter chip. */
function StreakChip({
  days = 0,
  label = "day streak",
  size = "md",
  style = {}
}) {
  const sizes = {
    sm: {
      fs: "var(--text-xs)",
      pad: "4px 8px",
      icon: 13
    },
    md: {
      fs: "var(--text-sm)",
      pad: "6px 11px",
      icon: 15
    },
    lg: {
      fs: "var(--text-md)",
      pad: "8px 14px",
      icon: 19
    }
  };
  const s = sizes[size] || sizes.md;
  const cold = days === 0;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: s.pad,
      borderRadius: "var(--r-full)",
      background: cold ? "var(--surface-sunken)" : "var(--streak-soft)",
      color: cold ? "var(--text-muted)" : "var(--spark-700)",
      fontFamily: "var(--font-sans)",
      fontWeight: "var(--fw-semibold)",
      fontSize: s.fs,
      whiteSpace: "nowrap",
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: s.icon,
    height: s.icon,
    viewBox: "0 0 24 24",
    fill: cold ? "none" : "var(--streak)",
    stroke: cold ? "currentColor" : "var(--streak)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2c1 4 4 5 4 9a4 4 0 0 1-8 0c0-1 .5-2 1-2.5C9 10 9 7 12 2Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 22a6 6 0 0 0 6-6c0-3-2-5-3-7 .5 4-2 5-3 5-1.5 0-2-1.5-2-3-1.5 1.5-4 4-4 7a6 6 0 0 0 6 4Z",
    opacity: "0"
  })), /*#__PURE__*/React.createElement("span", {
    className: "bk-num",
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 700
    }
  }, days), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: "var(--fw-medium)"
    }
  }, label));
}
Object.assign(__ds_scope, { StreakChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/habit/StreakChip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/_shared/habits.js
try { (() => {
/* Ban Kota — seed data shared by the UI kits. Registers window.BKData. */
(function () {
  const goodHabits = [{
    id: "g1",
    title: "Read 20 minutes",
    category: "Focus",
    icon: "BookOpen",
    streak: 21,
    doneToday: true
  }, {
    id: "g2",
    title: "Drink 8 glasses of water",
    category: "Health",
    icon: "Droplet",
    streak: 9,
    doneToday: true
  }, {
    id: "g3",
    title: "Morning workout",
    category: "Health",
    icon: "Dumbbell",
    streak: 5,
    doneToday: false
  }, {
    id: "g4",
    title: "Meditate 10 minutes",
    category: "Mind",
    icon: "Brain",
    streak: 12,
    doneToday: false
  }, {
    id: "g5",
    title: "Lights out by 11pm",
    category: "Sleep",
    icon: "Moon",
    streak: 3,
    doneToday: false
  }];
  const badHabits = [{
    id: "b1",
    title: "No added sugar",
    category: "Health",
    icon: "Cookie",
    cleanDays: 3,
    safeToday: true
  }, {
    id: "b2",
    title: "No doom-scrolling",
    category: "Focus",
    icon: "Smartphone",
    cleanDays: 7,
    safeToday: true
  }, {
    id: "b3",
    title: "No cigarettes",
    category: "Health",
    icon: "Cigarette",
    cleanDays: 41,
    safeToday: true
  }, {
    id: "b4",
    title: "No late-night snacking",
    category: "Health",
    icon: "Wine",
    cleanDays: 0,
    safeToday: false
  }];
  const categories = ["Health", "Focus", "Mind", "Sleep", "Finance", "Social"];
  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }
  function todayLabel() {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric"
    });
  }
  window.BKData = {
    goodHabits,
    badHabits,
    categories,
    greeting,
    todayLabel,
    user: {
      name: "Rushmun",
      initials: "R"
    }
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/_shared/habits.js", error: String((e && e.message) || e) }); }

// ui_kits/mobile_app/MobileApp.jsx
try { (() => {
/* Ban Kota — Mobile app (habit tracker). Exposes window.MobileApp. */
const MDS = window.BanKotaHabitTrackerDesignSystem_7c6538;
const {
  Card,
  Badge,
  Switch,
  SegmentedControl,
  ProgressRing,
  HabitToggle,
  StreakChip,
  Input,
  Select,
  Button,
  Avatar
} = MDS;
const MI = MDS;
function MHabitIcon({
  name,
  tone
}) {
  const Comp = MI[name] || MI.Target;
  const c = tone === "break" ? "var(--reduce)" : "var(--positive)";
  const bg = tone === "break" ? "var(--reduce-soft)" : "var(--positive-soft)";
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      flex: "none",
      borderRadius: "var(--r-sm)",
      background: bg,
      color: c,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Comp, {
    size: 18
  }));
}
function MiniWeek() {
  const dows = ["M", "T", "W", "T", "F", "S", "S"];
  const today = new Date().getDay();
  const idx = (today + 6) % 7;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6
    }
  }, dows.map((d, i) => {
    const sel = i === idx;
    const done = i < idx;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        padding: "8px 0",
        borderRadius: "var(--r-md)",
        background: sel ? "var(--accent)" : "transparent"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        color: sel ? "rgba(255,255,255,.8)" : "var(--text-muted)"
      }
    }, d), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 6,
        height: 6,
        borderRadius: "50%",
        background: done ? "var(--positive)" : sel ? "#fff" : "var(--border-strong)"
      }
    }));
  }));
}
function TodayScreen({
  good,
  bad,
  toggleGood,
  toggleBad
}) {
  const done = good.filter(h => h.doneToday).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 18px 18px",
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow",
    style: {
      fontSize: 10
    }
  }, window.BKData.todayLabel()), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 26,
      color: "var(--text-strong)",
      letterSpacing: "-0.02em"
    }
  }, window.BKData.greeting(), ", ", window.BKData.user.name)), /*#__PURE__*/React.createElement(Avatar, {
    name: "Rushmun K",
    size: 42
  })), /*#__PURE__*/React.createElement(Card, {
    pad: "md",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      background: "var(--accent)",
      border: "none",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement(ProgressRing, {
    value: done,
    total: good.length,
    size: 64,
    stroke: 7,
    tone: "streak",
    showLabel: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: .85,
      fontWeight: 600
    }
  }, "Today's focus"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 22
    }
  }, done, " of ", good.length, " done")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 700,
      fontSize: 30
    }
  }, Math.round(done / good.length * 100), "%")), /*#__PURE__*/React.createElement(Card, {
    pad: "sm"
  }, /*#__PURE__*/React.createElement(MiniWeek, null)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      margin: 0
    }
  }, "Build"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--text-faint)"
    }
  }, done, "/", good.length)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, good.map(h => /*#__PURE__*/React.createElement(Card, {
    key: h.id,
    pad: "sm",
    elevation: "sm",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      opacity: h.doneToday ? .72 : 1
    }
  }, /*#__PURE__*/React.createElement(MHabitIcon, {
    name: h.icon,
    tone: "build"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15,
      color: "var(--text-strong)",
      textDecoration: h.doneToday ? "line-through" : "none",
      textDecorationColor: "var(--text-faint)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, h.title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(StreakChip, {
    days: h.streak,
    size: "sm"
  }))), /*#__PURE__*/React.createElement(HabitToggle, {
    done: h.doneToday,
    onToggle: () => toggleGood(h.id),
    size: 40
  }))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 17,
      margin: 0
    }
  }, "Break"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--text-faint)"
    }
  }, bad.filter(b => b.safeToday).length, "/", bad.length, " safe")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, bad.map(h => /*#__PURE__*/React.createElement(Card, {
    key: h.id,
    pad: "sm",
    elevation: "sm",
    accent: h.safeToday ? null : "break",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MHabitIcon, {
    name: h.icon,
    tone: "break"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: 15,
      color: "var(--text-strong)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, h.title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      fontSize: 13,
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 700,
      color: h.cleanDays ? "var(--reduce)" : "var(--text-muted)"
    }
  }, h.cleanDays), " days clean")), /*#__PURE__*/React.createElement(Switch, {
    checked: h.safeToday,
    onChange: () => toggleBad(h.id),
    tone: "break"
  }))))));
}
function AddSheet({
  open,
  onClose,
  onAdd
}) {
  const [type, setType] = React.useState("build");
  const [title, setTitle] = React.useState("");
  const [cat, setCat] = React.useState("Health");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      zIndex: 30,
      pointerEvents: open ? "auto" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--scrim)",
      opacity: open ? 1 : 0,
      transition: "opacity var(--dur)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      background: "var(--surface-overlay)",
      borderRadius: "var(--r-2xl) var(--r-2xl) 0 0",
      padding: 22,
      paddingBottom: 30,
      boxShadow: "var(--shadow-pop)",
      transform: open ? "translateY(0)" : "translateY(110%)",
      transition: "transform var(--dur-slow) var(--ease-spring)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 2,
      background: "var(--border-strong)",
      margin: "0 auto 18px"
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 20,
      margin: "0 0 4px"
    }
  }, "New habit"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      margin: "0 0 18px"
    }
  }, "Make it tiny. Make it daily."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(SegmentedControl, {
    value: type,
    onChange: setType,
    options: [{
      value: "build",
      label: "Good",
      tone: "build"
    }, {
      value: "break",
      label: "Bad",
      tone: "break"
    }]
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Habit name",
    value: title,
    onChange: e => setTitle(e.target.value),
    placeholder: type === "build" ? "Read 20 minutes" : "No doom-scrolling"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Category",
    value: cat,
    onChange: e => setCat(e.target.value),
    options: window.BKData.categories
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    variant: type === "build" ? "build" : "break",
    onClick: () => {
      if (title.trim()) {
        onAdd({
          type,
          title: title.trim(),
          category: cat
        });
        setTitle("");
      }
    }
  }, "Add habit"))));
}
function TabBar({
  tab,
  setTab,
  onAdd
}) {
  const tabs = [["home", MI.Home], ["calendar", MI.Calendar], ["add", null], ["stats", MI.BarChart], ["profile", MI.Award]];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 72,
      background: "var(--surface-card)",
      borderTop: "1px solid var(--border-subtle)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      padding: "0 12px 12px"
    }
  }, tabs.map(([key, Icon]) => key === "add" ? /*#__PURE__*/React.createElement("button", {
    key: "add",
    onClick: onAdd,
    style: {
      width: 52,
      height: 52,
      borderRadius: "var(--r-full)",
      background: "var(--accent)",
      border: "none",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "var(--shadow-md)",
      marginTop: -14
    }
  }, /*#__PURE__*/React.createElement(MI.Plus, {
    size: 24
  })) : /*#__PURE__*/React.createElement("button", {
    key: key,
    onClick: () => setTab(key),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: tab === key ? "var(--accent)" : "var(--text-faint)",
      padding: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    size: 23
  }))));
}
function MobileApp({
  theme = "light"
}) {
  const [good, setGood] = React.useState(window.BKData.goodHabits);
  const [bad, setBad] = React.useState(window.BKData.badHabits);
  const [adding, setAdding] = React.useState(false);
  const [tab, setTab] = React.useState("home");
  function toggleGood(id) {
    setGood(g => g.map(h => h.id === id ? {
      ...h,
      doneToday: !h.doneToday,
      streak: h.doneToday ? Math.max(0, h.streak - 1) : h.streak + 1
    } : h));
  }
  function toggleBad(id) {
    setBad(b => b.map(h => h.id === id ? {
      ...h,
      safeToday: !h.safeToday,
      cleanDays: h.safeToday ? Math.max(0, h.cleanDays - 1) : h.cleanDays + 1
    } : h));
  }
  function addHabit({
    type,
    title,
    category
  }) {
    if (type === "build") setGood(g => [{
      id: "g" + Date.now(),
      title,
      category,
      icon: "Target",
      streak: 0,
      doneToday: false
    }, ...g]);else setBad(b => [{
      id: "b" + Date.now(),
      title,
      category,
      icon: "X",
      cleanDays: 0,
      safeToday: false
    }, ...b]);
    setAdding(false);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "bk",
    "data-theme": theme,
    style: {
      position: "relative",
      width: 390,
      height: 844,
      background: "var(--surface-app)",
      borderRadius: 46,
      overflow: "hidden",
      boxShadow: "0 40px 90px rgba(24,23,27,.32), 0 0 0 11px #18171b, 0 0 0 13px #2a2930"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 50,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      padding: "0 26px 6px",
      fontFamily: "var(--font-sans)",
      fontWeight: 700,
      fontSize: 14,
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: "50%",
      top: 10,
      transform: "translateX(-50%)",
      width: 120,
      height: 30,
      background: "#18171b",
      borderRadius: 20
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 5,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(MI.Activity, {
    size: 15
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12
    }
  }, "5G"))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: "calc(844px - 50px - 72px)",
      overflowY: "auto"
    }
  }, /*#__PURE__*/React.createElement(TodayScreen, {
    good: good,
    bad: bad,
    toggleGood: toggleGood,
    toggleBad: toggleBad
  })), /*#__PURE__*/React.createElement(TabBar, {
    tab: tab,
    setTab: setTab,
    onAdd: () => setAdding(true)
  }), /*#__PURE__*/React.createElement(AddSheet, {
    open: adding,
    onClose: () => setAdding(false),
    onAdd: addHabit
  }));
}
window.MobileApp = MobileApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile_app/MobileApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web_dashboard/App.jsx
try { (() => {
/* Ban Kota — Web dashboard (habit tracker). Exposes window.WebApp. */
const DS = window.BanKotaHabitTrackerDesignSystem_7c6538;
const {
  Button,
  IconButton,
  Card,
  Badge,
  Input,
  Select,
  Switch,
  SegmentedControl,
  Dialog,
  Avatar,
  HabitToggle,
  StreakChip,
  ProgressRing,
  CalendarStrip
} = DS;
const I = DS;
function NavItem({
  icon,
  label,
  active,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: "100%",
      textAlign: "left",
      padding: "11px 14px",
      borderRadius: "var(--r-md)",
      border: "none",
      cursor: "pointer",
      background: active ? "var(--accent-soft)" : "transparent",
      color: active ? "var(--accent)" : "var(--text-body)",
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: "var(--text-sm)",
      transition: "background var(--dur)"
    },
    onMouseEnter: e => {
      if (!active) e.currentTarget.style.background = "var(--surface-sunken)";
    },
    onMouseLeave: e => {
      if (!active) e.currentTarget.style.background = "transparent";
    }
  }, icon, label);
}
function Sidebar({
  theme,
  toggleTheme
}) {
  const [active, setActive] = React.useState("Today");
  const nav = [["Today", /*#__PURE__*/React.createElement(I.Home, {
    size: 19
  })], ["Calendar", /*#__PURE__*/React.createElement(I.Calendar, {
    size: 19
  })], ["Progress", /*#__PURE__*/React.createElement(I.BarChart, {
    size: 19
  })], ["Achievements", /*#__PURE__*/React.createElement(I.Award, {
    size: 19
  })]];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: "var(--rail-w)",
      flex: "none",
      borderRight: "1px solid var(--border-subtle)",
      background: "var(--surface-card)",
      padding: "var(--s-6) var(--s-4)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-6)",
      height: "100vh",
      position: "sticky",
      top: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "0 6px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: theme === "dark" ? "../../assets/logo-wordmark-dark.svg" : "../../assets/logo-wordmark.svg",
    alt: "Ban Kota",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, nav.map(([label, icon]) => /*#__PURE__*/React.createElement(NavItem, {
    key: label,
    icon: icon,
    label: label,
    active: active === label,
    onClick: () => setActive(label)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: theme === "dark" ? /*#__PURE__*/React.createElement(I.Sun, {
      size: 19
    }) : /*#__PURE__*/React.createElement(I.Moon, {
      size: 19
    }),
    label: theme === "dark" ? "Light mode" : "Dark mode",
    onClick: toggleTheme
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: /*#__PURE__*/React.createElement(I.Settings, {
      size: 19
    }),
    label: "Settings"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 8px",
      marginTop: 4,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Rushmun K",
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: "var(--text-sm)",
      color: "var(--text-strong)"
    }
  }, "Rushmun"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-muted)"
    }
  }, "Ban Kota")))));
}
function HabitIcon({
  name,
  tone
}) {
  const Comp = I[name] || I.Target;
  const c = tone === "break" ? "var(--reduce)" : "var(--positive)";
  const bg = tone === "break" ? "var(--reduce-soft)" : "var(--positive-soft)";
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 42,
      flex: "none",
      borderRadius: "var(--r-md)",
      background: bg,
      color: c,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Comp, {
    size: 20
  }));
}
function GoodRow({
  habit,
  onToggle
}) {
  return /*#__PURE__*/React.createElement(Card, {
    pad: "sm",
    elevation: "sm",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      opacity: habit.doneToday ? 0.78 : 1,
      transition: "opacity var(--dur)"
    }
  }, /*#__PURE__*/React.createElement(HabitIcon, {
    name: habit.icon,
    tone: "build"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: "var(--text-md)",
      color: "var(--text-strong)",
      textDecoration: habit.doneToday ? "line-through" : "none",
      textDecorationColor: "var(--text-faint)"
    }
  }, habit.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 5
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, habit.category), /*#__PURE__*/React.createElement(StreakChip, {
    days: habit.streak,
    size: "sm"
  }))), /*#__PURE__*/React.createElement(HabitToggle, {
    done: habit.doneToday,
    onToggle: () => onToggle(habit.id)
  }));
}
function BadRow({
  habit,
  onToggle
}) {
  return /*#__PURE__*/React.createElement(Card, {
    pad: "sm",
    elevation: "sm",
    accent: habit.safeToday ? null : "break",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(HabitIcon, {
    name: habit.icon,
    tone: "break"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      fontSize: "var(--text-md)",
      color: "var(--text-strong)"
    }
  }, habit.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginTop: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 700,
      fontSize: "var(--text-sm)",
      color: habit.cleanDays > 0 ? "var(--reduce)" : "var(--text-muted)"
    }
  }, habit.cleanDays), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)"
    }
  }, habit.cleanDays === 1 ? "day clean" : "days clean"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: habit.safeToday,
    onChange: () => onToggle(habit.id),
    tone: "break"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      fontWeight: 600,
      color: habit.safeToday ? "var(--positive)" : "var(--text-muted)"
    }
  }, habit.safeToday ? "Safe today" : "Mark safe")));
}
function SectionHead({
  eyebrow,
  title,
  count
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 12,
      marginBottom: "var(--s-4)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-xl)",
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--text-sm)",
      color: "var(--text-faint)"
    }
  }, count));
}
function AddHabitDialog({
  open,
  onClose,
  onAdd
}) {
  const [type, setType] = React.useState("build");
  const [title, setTitle] = React.useState("");
  const [cat, setCat] = React.useState("Health");
  function submit() {
    if (!title.trim()) return;
    onAdd({
      type,
      title: title.trim(),
      category: cat
    });
    setTitle("");
    setType("build");
    setCat("Health");
  }
  return /*#__PURE__*/React.createElement(Dialog, {
    open: open,
    onClose: onClose,
    title: "New habit",
    subtitle: "Small habits, repeated daily, compound into remarkable results.",
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onClose
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      variant: type === "build" ? "build" : "break",
      onClick: submit,
      icon: /*#__PURE__*/React.createElement(I.Plus, {
        size: 16
      })
    }, "Add habit"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-5)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontWeight: 600,
      fontSize: "var(--text-sm)",
      color: "var(--text-strong)",
      marginBottom: 8
    }
  }, "Habit type"), /*#__PURE__*/React.createElement(SegmentedControl, {
    value: type,
    onChange: setType,
    options: [{
      value: "build",
      label: "Good — build",
      tone: "build"
    }, {
      value: "break",
      label: "Bad — break",
      tone: "break"
    }]
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Habit name",
    value: title,
    onChange: e => setTitle(e.target.value),
    placeholder: type === "build" ? "Read 20 minutes" : "No doom-scrolling",
    icon: /*#__PURE__*/React.createElement(I.Target, {
      size: 16
    }),
    autoFocus: true
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Category",
    value: cat,
    onChange: e => setCat(e.target.value),
    options: window.BKData.categories
  })));
}
function WebApp() {
  const [theme, setTheme] = React.useState("light");
  const [good, setGood] = React.useState(window.BKData.goodHabits);
  const [bad, setBad] = React.useState(window.BKData.badHabits);
  const [day, setDay] = React.useState(null);
  const [adding, setAdding] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  const doneCount = good.filter(h => h.doneToday).length;
  const safeCount = bad.filter(h => h.safeToday).length;
  const bestStreak = Math.max(...good.map(h => h.streak), 0);
  function toggleGood(id) {
    setGood(g => g.map(h => h.id === id ? {
      ...h,
      doneToday: !h.doneToday,
      streak: h.doneToday ? Math.max(0, h.streak - 1) : h.streak + 1
    } : h));
  }
  function toggleBad(id) {
    setBad(b => b.map(h => h.id === id ? {
      ...h,
      safeToday: !h.safeToday,
      cleanDays: h.safeToday ? Math.max(0, h.cleanDays - 1) : h.cleanDays + 1
    } : h));
  }
  function addHabit({
    type,
    title,
    category
  }) {
    if (type === "build") setGood(g => [{
      id: "g" + Date.now(),
      title,
      category,
      icon: "Target",
      streak: 0,
      doneToday: false
    }, ...g]);else setBad(b => [{
      id: "b" + Date.now(),
      title,
      category,
      icon: "X",
      cleanDays: 0,
      safeToday: false
    }, ...b]);
    setAdding(false);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "bk",
    "data-theme": theme,
    style: {
      display: "flex",
      minHeight: "100vh",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    theme: theme,
    toggleTheme: () => setTheme(t => t === "dark" ? "light" : "dark")
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      minWidth: 0,
      padding: "var(--s-8) var(--s-10)",
      maxWidth: "calc(var(--page-max) + var(--s-20))",
      margin: "0 auto",
      width: "100%",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 20,
      flexWrap: "wrap",
      marginBottom: "var(--s-7)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow",
    style: {
      marginBottom: 6
    }
  }, window.BKData.todayLabel()), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--text-3xl)",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      letterSpacing: "var(--ls-tight)",
      margin: 0
    }
  }, window.BKData.greeting(), ", ", window.BKData.user.name, " \uD83D\uDC4B"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-muted)",
      fontSize: "var(--text-md)",
      margin: "8px 0 0"
    }
  }, "Here's your focus for today \u2014 one small win at a time.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    label: "Notifications"
  }, /*#__PURE__*/React.createElement(I.Bell, {
    size: 18
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: /*#__PURE__*/React.createElement(I.Plus, {
      size: 16
    }),
    onClick: () => setAdding(true)
  }, "New habit"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
      gap: "var(--s-4)",
      marginBottom: "var(--s-7)"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    pad: "md",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(ProgressRing, {
    value: doneCount,
    total: good.length,
    size: 72
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow"
  }, "Today"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-lg)",
      fontWeight: 700,
      color: "var(--text-strong)"
    }
  }, "Habits done"))), /*#__PURE__*/React.createElement(Card, {
    pad: "md",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: "var(--r-full)",
      background: "var(--streak-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(I.Flame, {
    size: 34,
    color: "var(--streak)",
    fill: "var(--streak)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow"
  }, "Best streak"), /*#__PURE__*/React.createElement("div", {
    className: "bk-num",
    style: {
      fontSize: "var(--text-2xl)",
      fontWeight: 700,
      color: "var(--text-strong)"
    }
  }, bestStreak, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-muted)"
    }
  }, "days")))), /*#__PURE__*/React.createElement(Card, {
    pad: "md",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: "var(--r-full)",
      background: "var(--reduce-soft)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(I.Leaf, {
    size: 32,
    color: "var(--reduce)"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow"
  }, "Avoiding"), /*#__PURE__*/React.createElement("div", {
    className: "bk-num",
    style: {
      fontSize: "var(--text-2xl)",
      fontWeight: 700,
      color: "var(--text-strong)"
    }
  }, safeCount, "/", bad.length, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-muted)"
    }
  }, "clean"))))), /*#__PURE__*/React.createElement(Card, {
    pad: "md",
    style: {
      marginBottom: "var(--s-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "bk-eyebrow",
    style: {
      marginBottom: 12
    }
  }, "This week"), /*#__PURE__*/React.createElement(CalendarStrip, {
    selected: day,
    onSelect: setDay
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "var(--s-8)"
    }
  }, /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(SectionHead, {
    title: "Good habits to build",
    count: `${doneCount}/${good.length} done`
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--gap-card)"
    }
  }, good.map(h => /*#__PURE__*/React.createElement(GoodRow, {
    key: h.id,
    habit: h,
    onToggle: toggleGood
  })))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(SectionHead, {
    title: "Bad habits to break",
    count: `${safeCount}/${bad.length} safe`
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--gap-card)"
    }
  }, bad.map(h => /*#__PURE__*/React.createElement(BadRow, {
    key: h.id,
    habit: h,
    onToggle: toggleBad
  })))))), /*#__PURE__*/React.createElement(AddHabitDialog, {
    open: adding,
    onClose: () => setAdding(false),
    onAdd: addHabit
  }));
}
window.WebApp = WebApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web_dashboard/App.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Check = __ds_scope.Check;

__ds_ns.Plus = __ds_scope.Plus;

__ds_ns.X = __ds_scope.X;

__ds_ns.ChevronLeft = __ds_scope.ChevronLeft;

__ds_ns.ChevronRight = __ds_scope.ChevronRight;

__ds_ns.ChevronDown = __ds_scope.ChevronDown;

__ds_ns.Flame = __ds_scope.Flame;

__ds_ns.BookOpen = __ds_scope.BookOpen;

__ds_ns.Droplet = __ds_scope.Droplet;

__ds_ns.Moon = __ds_scope.Moon;

__ds_ns.Sun = __ds_scope.Sun;

__ds_ns.Activity = __ds_scope.Activity;

__ds_ns.Brain = __ds_scope.Brain;

__ds_ns.Dumbbell = __ds_scope.Dumbbell;

__ds_ns.Cigarette = __ds_scope.Cigarette;

__ds_ns.Wine = __ds_scope.Wine;

__ds_ns.Smartphone = __ds_scope.Smartphone;

__ds_ns.Cookie = __ds_scope.Cookie;

__ds_ns.Home = __ds_scope.Home;

__ds_ns.Calendar = __ds_scope.Calendar;

__ds_ns.BarChart = __ds_scope.BarChart;

__ds_ns.TrendingUp = __ds_scope.TrendingUp;

__ds_ns.Settings = __ds_scope.Settings;

__ds_ns.Bell = __ds_scope.Bell;

__ds_ns.Target = __ds_scope.Target;

__ds_ns.MoreHorizontal = __ds_scope.MoreHorizontal;

__ds_ns.Award = __ds_scope.Award;

__ds_ns.Search = __ds_scope.Search;

__ds_ns.Leaf = __ds_scope.Leaf;

__ds_ns.Pencil = __ds_scope.Pencil;

__ds_ns.Trash = __ds_scope.Trash;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.CalendarStrip = __ds_scope.CalendarStrip;

__ds_ns.HabitToggle = __ds_scope.HabitToggle;

__ds_ns.ProgressRing = __ds_scope.ProgressRing;

__ds_ns.StreakChip = __ds_scope.StreakChip;

})();
