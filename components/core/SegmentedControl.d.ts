import * as React from "react";

export interface SegmentOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  /** Per-option active color override. */
  tone?: "brand" | "build" | "break";
}

export interface SegmentedControlProps {
  options: Array<string | SegmentOption>;
  value?: string;
  onChange?: (value: string) => void;
  tone?: "brand" | "build" | "break";
  style?: React.CSSProperties;
}

/** Pill segmented control — e.g. the Good / Bad habit toggle in the add form. */
export function SegmentedControl(props: SegmentedControlProps): JSX.Element;
