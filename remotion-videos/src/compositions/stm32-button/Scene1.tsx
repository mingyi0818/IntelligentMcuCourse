import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：从查询到中断
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [30, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <Frame label="第12讲 外部中断按键">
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
        <div
          style={{
            ...fadeSlideUp(frame, 0),
            color: COLORS.accent,
            fontSize: 34,
            letterSpacing: 6,
            marginBottom: 24,
          }}
        >
          STM32F407ZGT6 · 第二部分
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 10),
            color: COLORS.text,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.16,
          }}
        >
          外部中断 EXTI
          <br />
          让按键主动来找 CPU
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          从「反复查询」到「事件驱动」
        </div>

        {/* 轮询 vs 中断 示意 */}
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: 190,
            display: "flex",
            alignItems: "center",
            gap: 30,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                border: `3px solid ${COLORS.muted}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.muted,
                fontSize: 30,
                fontWeight: 700,
                opacity: 0.35 + 0.65 * (1 - t),
              }}
            >
              查询
            </div>
            <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 12 }}>主循环反复看</div>
          </div>
          <div style={{ color: COLORS.accent, fontSize: 44 }}>→</div>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                border: `3px solid ${COLORS.accent}`,
                background: `${COLORS.accent}22`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: COLORS.accent,
                fontSize: 30,
                fontWeight: 700,
                opacity: 0.35 + 0.65 * t,
                boxShadow: `0 0 ${t * 50}px ${COLORS.accent}66`,
              }}
            >
              中断
            </div>
            <div style={{ color: COLORS.accent, fontSize: 21, marginTop: 12 }}>按键主动通知</div>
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
