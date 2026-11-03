import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s11 小结 + 预告
const POINTS = [
  { k: "装", v: "VS Code + PlatformIO IDE 扩展 + CH340 驱动" },
  { k: "建", v: "新工程选板子 STC89C52RC，框架 MCS-51" },
  { k: "配", v: "platform = intel_mcs51，再配 9600 波特率" },
  { k: "烧", v: "点编译 → 取 .pio 下的 hex → STC-ISP 下载" },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结与预告">
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 60px",
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>10 / 本讲小结</div>
        <div style={{ ...fadeSlideUp(frame, 8), color: COLORS.text, fontSize: 58, fontWeight: 800, marginBottom: 36 }}>
          换了一条工具链，流程仍然四步
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {POINTS.map((p, i) => (
            <div
              key={p.k}
              style={{
                ...fadeSlideUp(frame, 26 + i * 16),
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${COLORS.accent}`,
                borderRadius: 12,
                padding: "16px 26px",
              }}
            >
              <div style={{ minWidth: 60, color: COLORS.accent, fontSize: 30, fontWeight: 800 }}>{p.k}</div>
              <div style={{ color: COLORS.text, fontSize: 28 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 108),
            marginTop: 56,
            display: "flex",
            alignItems: "center",
            gap: 22,
            border: `1px solid ${COLORS.orange}`,
            background: "rgba(249,115,22,0.10)",
            borderRadius: 14,
            padding: "22px 26px",
          }}
        >
          <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800 }}>下一讲</div>
          <div style={{ color: COLORS.text, fontSize: 28 }}>PWM 呼吸灯 —— 第一次用定时器中断</div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 150), marginTop: 26, color: COLORS.muted, fontSize: 26 }}>
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
