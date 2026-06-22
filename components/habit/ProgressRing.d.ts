import * as React from "react";

export interface ProgressRingProps {
  value?: number;
  total?: number;
  size?: number;
  stroke?: number;
  tone?: "build" | "brand" | "streak" | "break";
  showLabel?: boolean;
  style?: React.CSSProperties;
}

/** Circular progress ring with a centered value/total label — daily completion. */
export function ProgressRing(props: ProgressRingProps): JSX.Element;
