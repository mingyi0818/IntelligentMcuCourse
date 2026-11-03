import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：矩阵键盘示意
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const scan = Math.floor(frame / 25) % 4;
  return (
    <Frame label="第16讲 矩阵键盘">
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
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          STC89C52RC · 人机交互
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 86, fontWeight: 800, lineHeight: 1.16 }}>
          4×4 矩阵键盘
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          8 个引脚读出 16 个按键
        </div>

        {/* 键盘示意 */}
        <div style={{ position: "absolute", right: 150, bottom: 170, display: "flex", flexDirection: "column", gap: 10 }}>
          {[0, 1, 2, 3].map((r) => (
            <div key={r} style={{ display: "flex", gap: 10 }}>
              {[0, 1, 2, 3].map((c) => {
                const on = r === scan;
                return (
                  <div
                    key={c}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: on ? COLORS.accent : COLORS.card,
                      border: `1px solid ${on ? COLORS.accent : COLORS.cardLine}`,
                      opacity: on ? 1 : 0.5,
                    }}
                  />
                );
              })}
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
