import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  tone?: "neutral" | "brand" | "build" | "break" | "streak";
  variant?: "soft" | "solid";
}

/** Small pill for categories, counts, and status. */
export function Badge(props: BadgeProps): JSX.Element;
