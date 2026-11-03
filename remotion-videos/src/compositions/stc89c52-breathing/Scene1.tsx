import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：呼吸灯示意
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  // 亮度按 4 秒周期正弦呼吸
  const b = 0.5 - 0.5 * Math.cos((frame / 30 / 4) * Math.PI * 2);
  return (
    <Frame label="第8讲 软件 PWM 呼吸灯">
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
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 86, fontWeight: 800, lineHeight: 1.16 }}>
          软件 PWM 呼吸灯
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          让 LED 亮得可深可浅
        </div>

        {/* 呼吸光晕 */}
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: 190,
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: COLORS.orange,
            opacity: 0.12 + b * 0.78,
            boxShadow: `0 0 ${40 + b * 90}px rgba(249,115,22,${0.25 + b * 0.6})`,
          }}
        />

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
