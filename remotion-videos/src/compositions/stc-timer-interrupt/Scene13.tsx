import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s13 小结 + 预告
const POINTS = [
  { k: "原理", v: "定时器是硬件计数器，不占 CPU，溢出触发中断" },
  { k: "初值", v: "初值 = 65536 − 定时时间 ÷ 机器周期（1.085µs）" },
  { k: "配置", v: "TMOD 位操作设方式 1，TH0/TL0 装初值" },
  { k: "开关", v: "ET0、TR0、EA 三个都要打开" },
  { k: "纪律", v: "进中断先重装初值，函数执行要尽量短" },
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.yellow, fontSize: 30 }}>12 / 本讲小结</div>
        <div style={{ ...fadeSlideUp(frame, 8), color: COLORS.text, fontSize: 56, fontWeight: 800, marginBottom: 30 }}>
          三条要点记住，定时器就掌握大半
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
                borderLeft: `5px solid ${COLORS.yellow}`,
                borderRadius: 12,
                padding: "14px 26px",
              }}
            >
              <div style={{ minWidth: 92, color: COLORS.yellow, fontSize: 26, fontWeight: 800 }}>{p.k}</div>
              <div style={{ color: COLORS.text, fontSize: 27 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 116),
            marginTop: 46,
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
          <div style={{ color: COLORS.text, fontSize: 28 }}>软件 PWM 呼吸灯 —— 定时器中断的第一个应用</div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 156), marginTop: 24, color: COLORS.muted, fontSize: 26 }}>
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
