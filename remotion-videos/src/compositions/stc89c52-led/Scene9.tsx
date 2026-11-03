import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { Led } from "./Led";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp } from "../_shared/anim";

const { fontFamily } = loadFont();

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);
  // 同步闪烁，周期 1s
  const phase = Math.floor(frame / 15) % 2 === 0;

  const wavePath = (() => {
    let d = "M 0 80";
    const w = 1200;
    const seg = w / 8;
    for (let i = 0; i < 8; i++) {
      const x0 = i * seg;
      const x1 = x0 + seg;
      if (i % 2 === 0) {
        d += ` L ${x0} 80 L ${x0} 20 L ${x1} 20 L ${x1} 80`;
      } else {
        d += ` L ${x0} 20 L ${x0} 80 L ${x1} 80 L ${x1} 20`;
      }
    }
    return d;
  })();

  return (
    <Frame label="效果演示">
      <AbsoluteFill style={{ flexDirection: "column", padding: "40px 70px", gap: 28, alignItems: "center" }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          运行效果：三灯同步闪烁
        </div>

        {/* 开发板 */}
        <div
          style={{
            ...fadeSlideUp(frame, 10),
            width: 980,
            height: 330,
            background: "#13351f",
            border: `3px solid ${COLORS.cardLine}`,
            borderRadius: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            padding: "0 60px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
          }}
        >
          <Led on={phase} color={COLORS.green} size={110} label="P3.5" />
          <Led on={phase} color={COLORS.yellow} size={110} label="P3.6" />
          <Led on={phase} color={COLORS.orange} size={110} label="P3.7" />
        </div>

        {/* 时序波形 */}
        <div
          style={{
            ...fadeSlideUp(frame, 20),
            width: 1200,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 12,
            padding: "14px 20px",
          }}
        >
          <svg width="1200" height="100" viewBox="0 0 1200 100">
            <path d={wavePath} fill="none" stroke={COLORS.green} strokeWidth="4" />
          </svg>
          <div style={{ fontFamily: "JetBrains Mono", fontSize: 18, color: COLORS.muted, textAlign: "right" }}>
            引脚电平：0.5s 低(亮) → 0.5s 高(灭) → 周期 1s
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 28), fontFamily, fontSize: 23, color: COLORS.muted }}>
          灯不亮？先查 LED 方向与电阻，再确认程序是否下载成功
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
