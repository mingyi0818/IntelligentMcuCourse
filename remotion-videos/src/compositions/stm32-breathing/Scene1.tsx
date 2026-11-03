import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：从软件 PWM 走向硬件 PWM
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  // 4 秒一个呼吸周期：120 帧渐亮 + 120 帧渐暗
  const phase = frame % 240;
  const level = phase < 120 ? phase / 120 : 1 - (phase - 120) / 120;
  const glow = 0.12 + 0.83 * level;
  return (
    <Frame label="第11讲 硬件PWM呼吸灯">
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
          定时器硬件 PWM
          <br />
          让 LED 像呼吸一样
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          从「中断里翻转引脚」到「改一个数就完事」
        </div>

        {/* 呼吸灯示意 */}
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: 190,
            display: "flex",
            alignItems: "center",
            gap: 26,
          }}
        >
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: "50%",
              background: COLORS.orange,
              opacity: glow,
              boxShadow: `0 0 ${20 + 70 * level}px rgba(249,115,22,${0.25 + 0.6 * level})`,
            }}
          />
          <div style={{ color: COLORS.muted, fontSize: 24, fontFamily: "monospace" }}>PA6</div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 200,
            bottom: 152,
            color: COLORS.muted,
            fontSize: 22,
            fontFamily: "monospace",
          }}
        >
          TIM3_CH1 · 1kHz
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

        {/* 占空比实时条 */}
        <div
          style={{
            ...fadeSlideUp(frame, 44),
            position: "absolute",
            bottom: 156,
            left: 100,
            width: 320,
            height: 12,
            borderRadius: 6,
            background: COLORS.card,
            overflow: "hidden",
          }}
        >
          <div style={{ width: `${level * 100}%`, height: "100%", background: COLORS.accent }} />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 122,
            left: 100,
            color: COLORS.muted,
            fontSize: 20,
            fontFamily: "monospace",
          }}
        >
          CCR / ARR = {Math.round(level * 100)}%
        </div>
      </div>
    </Frame>
  );
};
