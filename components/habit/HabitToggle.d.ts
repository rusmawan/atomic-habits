import * as React from "react";

export interface HabitToggleProps {
  done?: boolean;
  onToggle?: (next: boolean) => void;
  size?: number;
  tone?: "build" | "break";
  disabled?: boolean;
  style?: React.CSSProperties;
}

/**
 * Large circular completion toggle — the primary "mark done" control on a habit row.
 * @startingPoint section="Habit" subtitle="Circular completion toggle with check pop" viewport="700x150"
 */
export function HabitToggle(props: HabitToggleProps): JSX.Element;
