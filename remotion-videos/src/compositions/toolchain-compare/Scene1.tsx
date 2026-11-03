import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：三种工具链
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第14讲 工具链对比">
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
          三种工具链
          <br />
          到底该用哪一个
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          MDK-ARM · CMake · STM32CubeIDE
        </div>

        {/* 三个工具名牌 */}
        <div
          style={{
            ...fadeSlideUp(frame, 30),
            position: "absolute",
            right: 130,
            bottom: 190,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {[
            { t: "MDK-ARM", c: COLORS.accent },
            { t: "CMake", c: COLORS.orange },
            { t: "STM32CubeIDE", c: COLORS.green },
          ].map((x, i) => (
            <div
              key={x.t}
              style={{
                padding: "14px 34px",
                borderRadius: 12,
                background: COLORS.card,
                border: `2px solid ${x.c}`,
                color: x.c,
                fontSize: 30,
                fontWeight: 800,
                opacity: 0.4 + 0.6 * (i <= frame / 40 ? 1 : 0.2),
              }}
            >
              {x.t}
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
