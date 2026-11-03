import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：进入 STM32 部分
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const b = (Math.floor(frame / 15) % 2) === 0;
  return (
    <Frame label="第10讲 CubeMX 点灯" brand="STM32F407ZGT6">
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 100px",
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          STM32F407ZGT6 · 第一部分
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 82, fontWeight: 800, lineHeight: 1.16 }}>
          CubeMX + MDK-ARM
          <br />
          点亮第一颗 LED
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          从 8051 到 Cortex-M4：全程 HAL 库
        </div>

        {/* LED 闪烁示意 */}
        <div style={{ position: "absolute", right: 180, bottom: 180, display: "flex", alignItems: "center", gap: 26 }}>
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: "50%",
              background: COLORS.orange,
              opacity: b ? 0.95 : 0.15,
              boxShadow: b ? `0 0 80px rgba(249,115,22,0.8)` : "none",
            }}
          />
          <div style={{ color: COLORS.muted, fontSize: 24, fontFamily: "monospace" }}>PC13</div>
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 32),
            position: "absolute",
            bottom: 90,
            left: 100,
            borderLeft: `4px solid ${COLORS.accent}`,
            paddingLeft: 20,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>主讲：曾镜源</div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>嘉应学院计算机学院</div>
        </div>
      </div>
    </Frame>
  );
};
