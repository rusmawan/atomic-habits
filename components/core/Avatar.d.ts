import * as React from "react";

export interface AvatarProps {
  name?: string;
  src?: string | null;
  size?: number;
  tone?: "brand" | "build" | "break" | "streak";
  style?: React.CSSProperties;
}

/** Circular avatar showing an image or derived initials. */
export function Avatar(props: AvatarProps): JSX.Element;
