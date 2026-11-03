import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const tick = interpolate(Math.sin(frame / 9), [-1, 1], [0, 1]);
  return (
    <Frame label="第14讲 定时器中断">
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.yellow, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          STC89C52RC · 中断系统
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 84, fontWeight: 800, lineHeight: 1.16 }}>
          定时器中断
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          从"能跑"到"跑得准"的关键一步
        </div>

        {/* 时钟脉冲示意 */}
        <div style={{ position: "absolute", right: 130, bottom: 168, display: "flex", alignItems: "flex-end", gap: 14 }}>
          {[40, 70, 100, 70, 40].map((h, i) => (
            <div
              key={i}
              style={{
                width: 22,
                height: h * (0.6 + tick * 0.4),
                borderRadius: 4,
                background: i === 2 ? COLORS.yellow : COLORS.cardLine,
                transform: `scaleY(${0.75 + tick * 0.25})`,
              }}
            />
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 32),
            position: "absolute",
            bottom: 90,
            left: 100,
            borderLeft: `4px solid ${COLORS.yellow}`,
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
