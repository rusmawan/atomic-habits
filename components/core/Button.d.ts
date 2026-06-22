import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `build`/`break` map to good/bad-habit semantics. */
  variant?: "primary" | "build" | "break" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  /** Leading icon node (e.g. a Lucide icon). */
  icon?: React.ReactNode;
  /** Trailing icon node. */
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  disabled?: boolean;
  /** Render as a different element, e.g. "a". */
  as?: "button" | "a";
  children?: React.ReactNode;
}

/**
 * Primary action button for Ban Kota.
 * @startingPoint section="Core" subtitle="Action button with build/break variants" viewport="700x150"
 */
export function Button(props: ButtonProps): JSX.Element;
