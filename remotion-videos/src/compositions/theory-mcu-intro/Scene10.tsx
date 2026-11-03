import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 小结与下讲预告
const REVIEW = [
  "单片机的定义与「单片」的含义",
  "它与通用计算机的区别",
  "MCS-51 与 Cortex-M 两大内核家族",
  "课程 20 讲的三板块路线",
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="本讲小结">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          09 / 本讲小结
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 6),
            color: COLORS.text,
            fontSize: 54,
            fontWeight: 800,
            marginBottom: 32,
          }}
        >
          这一讲我们学到了什么
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {REVIEW.map((r, i) => (
            <div
              key={r}
              style={{
                ...staggerList(frame, i, 9, 14),
                display: "flex",
                alignItems: "center",
                gap: 16,
                color: COLORS.text,
                fontSize: 28,
              }}
            >
              <span
                style={{
                  color: COLORS.green,
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                ✓
              </span>
              {r}
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 60),
            marginTop: 40,
            background: "rgba(34,211,238,0.12)",
            border: `1px solid ${COLORS.accent}`,
            borderRadius: 14,
            padding: "24px 28px",
          }}
        >
          <div style={{ color: COLORS.accent, fontSize: 24, marginBottom: 8 }}>
            下一讲
          </div>
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>
            单片机最小系统与电路基础
          </div>
          <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8 }}>
            看看让一颗芯片跑起来，最少需要哪几样东西
          </div>
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 74),
            marginTop: 30,
            color: COLORS.muted,
            fontSize: 26,
          }}
        >
          主讲：曾镜源 · 嘉应学院计算机学院
        </div>
      </div>
    </Frame>
  );
};
