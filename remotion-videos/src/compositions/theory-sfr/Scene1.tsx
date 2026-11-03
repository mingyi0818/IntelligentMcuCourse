import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：SFR 开关面板
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.55 + 0.45 * Math.sin(frame / 22);
  return (
    <Frame label="第3讲 特殊功能寄存器">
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
          单片机原理及应用 · 第一部分
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 82, fontWeight: 800, lineHeight: 1.16 }}>
          特殊功能寄存器 SFR
          <br />
          芯片的开关面板
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          P口 · 定时器 · 串口 · 中断 —— 全部住在这里
        </div>

        {/* 面板隐喻：开关阵列 */}
        <div
          style={{
            ...fadeSlideUp(frame, 30),
            position: "absolute",
            right: 110,
            top: 160,
            width: 460,
            padding: 26,
            borderRadius: 18,
            background: "#1e2a3a",
            border: `3px solid ${COLORS.accent}`,
            boxShadow: `0 0 ${30 * glow}px rgba(80,170,255,0.45)`,
          }}
        >
          <div style={{ color: "#9fc6ee", fontSize: 22, marginBottom: 16, letterSpacing: 3 }}>SFR PANEL · 0x80–0xFF</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10 }}>
            {Array.from({ length: 24 }).map((_, i) => {
              const on = Math.floor(frame / 15 + i * 3) % 5 < 2;
              return (
                <div
                  key={i}
                  style={{
                    height: 26,
                    borderRadius: 6,
                    background: on ? COLORS.green : "#33445c",
                    opacity: 0.35 + 0.65 * Math.min(1, Math.max(0, (frame - 30 - i * 2) / 10)),
                  }}
                />
              );
            })}
          </div>
          <div style={{ color: COLORS.muted, fontSize: 20, marginTop: 14 }}>
            每一格 = 一个硬件开关 · 亮 = 1 · 灭 = 0
          </div>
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
