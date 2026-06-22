import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  as?: "div" | "section" | "article" | "li";
  pad?: "none" | "sm" | "md" | "lg";
  elevation?: "none" | "sm" | "md" | "lg";
  /** Optional left accent stripe colored by habit type. */
  accent?: "build" | "break" | "brand" | "streak" | null;
  /** Lift + shadow on hover. */
  interactive?: boolean;
}

/** Rounded surface container — the base for habit rows, stats, and panels. */
export function Card(props: CardProps): JSX.Element;
