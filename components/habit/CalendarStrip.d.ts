import * as React from "react";

export interface CalendarDay {
  key: string;
  /** Day-of-week initial, e.g. "M". */
  dow: string;
  /** Day-of-month number. */
  date: number;
  /** Whether the day's habits were completed (shows a dot). */
  complete?: boolean;
}

export interface CalendarStripProps {
  days?: CalendarDay[];
  selected?: string;
  onSelect?: (key: string) => void;
  style?: React.CSSProperties;
}

/**
 * Horizontal 7-day calendar strip with a selectable day and completion dots.
 * @startingPoint section="Habit" subtitle="7-day selectable calendar strip" viewport="700x150"
 */
export function CalendarStrip(props: CalendarStripProps): JSX.Element;
