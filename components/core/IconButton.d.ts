import * as React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon node (required for meaning). */
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "soft" | "outline" | "solid";
  /** Accessible label / tooltip — always provide one. */
  label?: string;
  disabled?: boolean;
}

/** Square icon-only button for toolbars, headers, and row actions. */
export function IconButton(props: IconButtonProps): JSX.Element;
