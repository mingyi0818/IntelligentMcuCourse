import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s13 小结 + 预告
const POINTS = [
  { k: "占空比", v: "高电平时间 ÷ 周期，决定亮度" },
  { k: "频率", v: "100Hz 以上，人眼才看不出闪烁" },
  { k: "比较", v: "pwm_cnt < duty 就点亮，否则熄灭" },
  { k: "调光", v: "让 duty 缓慢往复，形成呼吸" },
];

export const Scene13: React.FC = () => {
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.orange, fontSize: 30 }}>12 / 本讲小结</div>
        <div style={{ ...fadeSlideUp(frame, 8), color: COLORS.text, fontSize: 56, fontWeight: 800, marginBottom: 34 }}>
          三个词掌握 PWM
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {POINTS.map((p, i) => (
            <div
              key={p.k}
              style={{
                ...fadeSlideUp(frame, 24 + i * 15),
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${COLORS.orange}`,
                borderRadius: 12,
                padding: "15px 26px",
              }}
            >
              <div style={{ minWidth: 110, color: COLORS.orange, fontSize: 27, fontWeight: 800 }}>{p.k}</div>
              <div style={{ color: COLORS.text, fontSize: 27 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 104),
            marginTop: 50,
            display: "flex",
            alignItems: "center",
            gap: 22,
            border: `1px solid ${COLORS.accent}`,
            background: "rgba(34,211,238,0.10)",
            borderRadius: 14,
            padding: "22px 26px",
          }}
        >
          <div style={{ color: COLORS.accent, fontSize: 24, fontWeight: 800 }}>下一讲</div>
          <div style={{ color: COLORS.text, fontSize: 28 }}>按键 + 定时器 —— 做一个按键调光灯</div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 148), marginTop: 24, color: COLORS.muted, fontSize: 26 }}>
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
