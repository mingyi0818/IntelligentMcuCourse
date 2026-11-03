import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s15 小结 + 预告
const POINTS = [
  { k: "纪律", v: "全程 HAL 库；外设配置全交给 CubeMX" },
  { k: "配引脚", v: "PC13 → GPIO_Output，User Label 填 LED1" },
  { k: "配时钟", v: "HSE 8MHz → HCLK 填 168MHz" },
  { k: "配调试", v: "SYS → Debug 必须选 Serial Wire" },
  { k: "写代码", v: "只在 USER CODE 块内写；用 HAL_GPIO_WritePin" },
];

export const Scene15: React.FC = () => {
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>14 / 本讲小结</div>
        <div style={{ ...fadeSlideUp(frame, 8), color: COLORS.text, fontSize: 54, fontWeight: 800, marginBottom: 30 }}>
          五步流程点亮相第一颗灯
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {POINTS.map((p, i) => (
            <div
              key={p.k}
              style={{
                ...fadeSlideUp(frame, 24 + i * 14),
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${COLORS.accent}`,
                borderRadius: 12,
                padding: "14px 26px",
              }}
            >
              <div style={{ minWidth: 100, color: COLORS.accent, fontSize: 26, fontWeight: 800 }}>{p.k}</div>
              <div style={{ color: COLORS.text, fontSize: 27 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 116),
            marginTop: 42,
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
          <div style={{ color: COLORS.text, fontSize: 28 }}>
            硬件 PWM 呼吸灯 —— 和 STC 的软件模拟比一比
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 156), marginTop: 24, color: COLORS.muted, fontSize: 26 }}>
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
