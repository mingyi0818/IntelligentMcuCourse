import React from "react";
import { Frame as SharedFrame } from "../_shared/Frame";

// 本组合品牌名包装：场景组件用法不变 <Frame label="...">...</Frame>
export const Frame: React.FC<{
  children: React.ReactNode;
  label?: string;
}> = ({ children, label }) => (
  <SharedFrame brand="STC89C52RC" label={label}>
    {children}
  </SharedFrame>
);
