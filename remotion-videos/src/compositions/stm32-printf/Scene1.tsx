import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：给芯片装上嘴
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame % 80, [0, 40, 80], [0, 1, 0], {
    extrapolateRight: "clamp",
  });
  return (
    <Frame label="第13讲 串口printf调试">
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
          USART 串口
          <br />
          printf 重定向
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          给芯片装上一张嘴，让程序自己说话
        </div>

        {/* 串口输出示意 */}
        <div
          style={{
            ...fadeSlideUp(frame, 30),
            position: "absolute",
            right: 150,
            bottom: 170,
            width: 560,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "18px 24px",
            fontFamily: "monospace",
            fontSize: 23,
            lineHeight: 1.7,
          }}
        >
          {[
            "Hello STM32! count = 1",
            "Hello STM32! count = 2",
            "Hello STM32! count = 3",
          ].map((t, i) => (
            <div key={t} style={{ color: i === 2 ? COLORS.green : COLORS.muted }}>
              &gt; {t}
              {i === 2 && (
                <span
                  style={{
                    display: "inline-block",
                    width: 12,
                    height: 24,
                    background: COLORS.green,
                    marginLeft: 6,
                    opacity: p,
                    verticalAlign: "middle",
                  }}
                />
              )}
            </div>
          ))}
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
