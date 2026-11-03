import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s13 小结 + 进入 STM32
const POINTS = [
  { k: "结构", v: "4 行 × 4 列，8 根引脚覆盖 16 个键" },
  { k: "原理", v: "行号 + 列号 = 坐标，引脚复用" },
  { k: "扫描", v: "逐行拉低，读列；或线反转法两次读出" },
  { k: "消抖", v: "与独立按键一致：20ms 复检 + 等松手" },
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>12 / 本讲小结</div>
        <div style={{ ...fadeSlideUp(frame, 8), color: COLORS.text, fontSize: 56, fontWeight: 800, marginBottom: 36 }}>
          引脚复用 + 逐行扫描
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
                borderLeft: `5px solid ${COLORS.accent}`,
                borderRadius: 12,
                padding: "16px 26px",
              }}
            >
              <div style={{ minWidth: 90, color: COLORS.accent, fontSize: 27, fontWeight: 800 }}>{p.k}</div>
              <div style={{ color: COLORS.text, fontSize: 27 }}>{p.v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 104),
            marginTop: 44,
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
            进入 STM32 部分 —— 用 CubeMX 点亮第一颗 LED
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 148), marginTop: 24, color: COLORS.muted, fontSize: 26 }}>
          主讲：曾镜源 · 嘉应学院计算机学院　|　我们下一讲见
        </div>
      </div>
    </Frame>
  );
};
