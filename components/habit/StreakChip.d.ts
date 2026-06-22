import * as React from "react";

export interface StreakChipProps {
  days?: number;
  /** Trailing label, e.g. "day streak" or "days clean". */
  label?: string;
  size?: "sm" | "md" | "lg";
  style?: React.CSSProperties;
}

/** Flame chip showing a streak count; greys out (cold) at 0. */
export function StreakChip(props: StreakChipProps): JSX.Element;
