import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s11 总结 + 下讲预告
const POINTS = [
  { k: "硬件", v: "按键一端接 P3.4，一端接地，靠上拉电阻回高" },
  { k: "电平", v: "低电平有效：KEY == 0 就是按下" },
  { k: "消抖", v: "延时 20ms 后复检，按下、松手都要做" },
  { k: "结构", v: "等按下 → 动作 → 等松手，一次按下只响应一次" },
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.orange, fontSize: 30 }}>
          10 / 本讲小结
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 8),
            color: COLORS.text,
            fontSize: 58,
            fontWeight: 800,
            marginBottom: 36,
          }}
        >
          这一讲学会了读按键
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
                borderLeft: `5px solid ${COLORS.orange}`,
                borderRadius: 12,
                padding: "16px 26px",
              }}
            >
              <div
                style={{
                  minWidth: 96,
                  color: COLORS.orange,
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {p.k}
              </div>
              <div style={{ color: COLORS.text, fontSize: 28 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 110), marginTop: 56, display: "flex", alignItems: "center", gap: 22, border: `1px solid ${COLORS.accent}`, background: "rgba(34,211,238,0.10)", borderRadius: 14, padding: "22px 26px" }}>
          <div style={{ color: COLORS.accent, fontSize: 24, fontWeight: 800 }}>下一讲</div>
          <div style={{ color: COLORS.text, fontSize: 28 }}>
            串口通信 —— 让单片机和电脑对话
          </div>
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 150),
            marginTop: 26,
            color: COLORS.muted,
            fontSize: 26,
          }}
        >
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
