import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Leading icon node. */
  icon?: React.ReactNode;
  error?: boolean;
}

/** Labeled text input with focus ring and optional leading icon. */
export function Input(props: InputProps): JSX.Element;
