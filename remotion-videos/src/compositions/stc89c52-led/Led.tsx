import React from "react";
import { COLORS } from "./design";

// 单个 LED 指示灯
export const Led: React.FC<{
  on: boolean;
  color?: string;
  size?: number;
  label?: string;
}> = ({ on, color = COLORS.green, size = 64, label }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: on ? color : "#1c2433",
          boxShadow: on
            ? `0 0 28px ${color}, inset 0 0 10px rgba(255,255,255,0.4)`
            : "inset 0 0 10px #000",
          border: "4px solid #2a3650",
          transition: "none",
        }}
      />
      {label ? (
        <div style={{ color: COLORS.muted, fontSize: 22, fontFamily: "JetBrains Mono" }}>
          {label}
        </div>
      ) : null}
    </div>
  );
};
