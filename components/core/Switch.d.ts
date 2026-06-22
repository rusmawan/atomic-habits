import * as React from "react";

export interface SwitchProps {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  tone?: "brand" | "build" | "break";
  disabled?: boolean;
  label?: string;
  style?: React.CSSProperties;
}

/** On/off switch with a spring toggle — used for "Safe today" and settings. */
export function Switch(props: SwitchProps): JSX.Element;
