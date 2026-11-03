import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { Frame } from "./Frame";
import { Led } from "./Led";
import { COLORS, FONT } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont();

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  const titleO = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 30], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subO = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const authorO = interpolate(frame, [55, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 三灯同步闪烁
  const blink = Math.floor(frame / 14) % 2 === 0;

  return (
    <Frame label="片头">
      <AbsoluteFill
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            opacity: titleO,
            transform: `translateY(${titleY}px)`,
            fontFamily,
            fontSize: 92,
            fontWeight: 800,
            color: COLORS.text,
            textAlign: "center",
            letterSpacing: 2,
          }}
        >
          STC89C52RC 点亮 LED
        </div>
        <div
          style={{
            opacity: subO,
            fontFamily,
            fontSize: 32,
            color: COLORS.accent,
            textAlign: "center",
          }}
        >
          STC-ISP 导出工程 · Keil 编辑编译 · P3.5 / P3.6 / P3.7 三灯同步闪烁
        </div>
        <div style={{ opacity: subO, display: "flex", gap: 50, marginTop: 8 }}>
          <Led on={blink} color={COLORS.green} size={90} label="P3.5" />
          <Led on={blink} color={COLORS.yellow} size={90} label="P3.6" />
          <Led on={blink} color={COLORS.orange} size={90} label="P3.7" />
        </div>
        {/* 制作者署名 */}
        <div
          style={{
            opacity: authorO,
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: COLORS.panel,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 999,
            padding: "12px 32px",
          }}
        >
          <span style={{ fontFamily, fontSize: 26, fontWeight: 700, color: COLORS.text }}>
            主讲：曾镜源
          </span>
          <span style={{ color: COLORS.cardLine }}>|</span>
          <span style={{ fontFamily, fontSize: 24, color: COLORS.muted }}>
            嘉应学院计算机学院
          </span>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
