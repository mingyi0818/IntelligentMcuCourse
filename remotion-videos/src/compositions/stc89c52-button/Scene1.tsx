import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0, 1]);
  return (
    <Frame label="第6讲 按键检测">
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.orange, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          STC89C52RC · 基础实验
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 88, fontWeight: 800, lineHeight: 1.15 }}>
          按键检测与软件消抖
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          让单片机第一次听懂人的操作
        </div>

        <div style={{ position: "absolute", right: 130, bottom: 150, display: "flex", alignItems: "center", gap: 50 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 16,
              border: `3px solid ${COLORS.orange}`,
              background: "rgba(249,115,22,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${0.94 + pulse * 0.06})`,
            }}
          >
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: COLORS.orange, opacity: 0.8 }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 60, height: 18, borderRadius: 4, background: COLORS.accent, opacity: 0.35 + pulse * 0.6 }} />
            ))}
          </div>
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 32),
            position: "absolute",
            bottom: 90,
            left: 100,
            borderLeft: `4px solid ${COLORS.orange}`,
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
