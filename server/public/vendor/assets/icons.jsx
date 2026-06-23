import React from "react";

/* Lucide-geometry icon set, bundled inline for reliability.
   In production prefer `lucide-react`. 24×24, 2px stroke, round caps. */
function make(paths, fillRule) {
  return function Icon({ size = 22, color = "currentColor", strokeWidth = 2, fill = "none", style = {}, ...rest }) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
        strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
        style={{ display: "block", flex: "none", ...style }} {...rest}>
        {paths.map((d, i) => (typeof d === "string"
          ? <path key={i} d={d} />
          : React.createElement(d.tag, { key: i, ...d.attr })))}
      </svg>
    );
  };
}

export const Check = make(["M20 6 9 17l-5-5"]);
export const Plus = make(["M5 12h14", "M12 5v14"]);
export const X = make(["M18 6 6 18", "M6 6l12 12"]);
export const ChevronLeft = make(["m15 18-6-6 6-6"]);
export const ChevronRight = make(["m9 18 6-6-6-6"]);
export const ChevronDown = make(["m6 9 6 6 6-6"]);
export const Flame = make(["M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"]);
export const BookOpen = make(["M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z", "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"]);
export const Droplet = make(["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"]);
export const Moon = make(["M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"]);
export const Sun = make([{ tag: "circle", attr: { cx: 12, cy: 12, r: 4 } }, "M12 2v2", "M12 20v2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41"]);
export const Activity = make(["M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"]);
export const Brain = make(["M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z", "M12 5a3 3 0 1 1 5.997.142 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"]);
export const Dumbbell = make(["m6.5 6.5 11 11", "m21 21-1-1", "m3 3 1 1", "m18 22 4-4", "m2 6 4-4", "m3 10 7-7", "m14 21 7-7"]);
export const Cigarette = make([{ tag: "rect", attr: { x: 2, y: 12, width: 18, height: 4, rx: 1 } }, "M22 12v4", "M18 8c0-2.5-2-2.5-2-5", "M22 8c0-2.5-2-2.5-2-5"]);
export const Wine = make(["M8 22h8", "M7 10h10", "M12 15v7", "M12 15a5 5 0 0 0 5-5c0-2-.5-4-1-6H8c-.5 2-1 4-1 6a5 5 0 0 0 5 5Z"]);
export const Smartphone = make([{ tag: "rect", attr: { x: 5, y: 2, width: 14, height: 20, rx: 2 } }, "M12 18h.01"]);
export const Cookie = make([{ tag: "circle", attr: { cx: 12, cy: 12, r: 9 } }, "M8.5 8.5v.01", "M16 15.5v.01", "M12 12v.01", "M11 17v.01", "M7 14v.01"]);
export const Home = make(["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"]);
export const Calendar = make([{ tag: "rect", attr: { x: 3, y: 4, width: 18, height: 18, rx: 2 } }, "M16 2v4", "M8 2v4", "M3 10h18"]);
export const BarChart = make(["M3 3v18h18", "M18 17V9", "M13 17V5", "M8 17v-3"]);
export const TrendingUp = make(["M22 7 13.5 15.5 8.5 10.5 2 17", "M16 7h6v6"]);
export const Settings = make([{ tag: "circle", attr: { cx: 12, cy: 12, r: 3 } }, "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"]);
export const Bell = make(["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.94 1.94 0 0 0 3.4 0"]);
export const Target = make([{ tag: "circle", attr: { cx: 12, cy: 12, r: 10 } }, { tag: "circle", attr: { cx: 12, cy: 12, r: 6 } }, { tag: "circle", attr: { cx: 12, cy: 12, r: 2 } }]);
export const MoreHorizontal = make([{ tag: "circle", attr: { cx: 12, cy: 12, r: 1 } }, { tag: "circle", attr: { cx: 19, cy: 12, r: 1 } }, { tag: "circle", attr: { cx: 5, cy: 12, r: 1 } }]);
export const Award = make([{ tag: "circle", attr: { cx: 12, cy: 8, r: 6 } }, "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"]);
export const Search = make([{ tag: "circle", attr: { cx: 11, cy: 11, r: 8 } }, "m21 21-4.3-4.3"]);
export const Leaf = make(["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z", "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"]);
export const Pencil = make(["M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z", "m15 5 4 4"]);
export const Trash = make(["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"]);

if (typeof window !== "undefined") {
  window.BKIcons = { Check, Plus, X, ChevronLeft, ChevronRight, ChevronDown, Flame, BookOpen, Droplet, Moon, Sun, Activity, Brain, Dumbbell, Cigarette, Wine, Smartphone, Cookie, Home, Calendar, BarChart, TrendingUp, Settings, Bell, Target, MoreHorizontal, Award, Search, Leaf, Pencil, Trash };
}
