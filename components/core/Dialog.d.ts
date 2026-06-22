import * as React from "react";

export interface DialogProps {
  open: boolean;
  onClose?: () => void;
  title?: string;
  subtitle?: string;
  children?: React.ReactNode;
  /** Footer node, typically right-aligned buttons. */
  footer?: React.ReactNode;
  width?: number;
}

/** Centered modal dialog with scrim, spring entrance, and Esc-to-close. */
export function Dialog(props: DialogProps): JSX.Element | null;
