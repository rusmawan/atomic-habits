import * as React from "react";

export interface SelectOption { value: string; label: string; }

export interface SelectProps {
  label?: string;
  /** Options as strings or {value,label} objects. */
  options?: Array<string | SelectOption>;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  id?: string;
  style?: React.CSSProperties;
}

/** Styled native select with custom chevron. */
export function Select(props: SelectProps): JSX.Element;
