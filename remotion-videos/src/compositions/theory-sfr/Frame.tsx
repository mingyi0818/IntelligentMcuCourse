import React from "react";
import { Frame as SharedFrame } from "../_shared/Frame";

export const Frame: React.FC<{
  children: React.ReactNode;
  label?: string;
}> = ({ children, label }) => (
  <SharedFrame brand="blue" label={label}>
    {children}
  </SharedFrame>
);
