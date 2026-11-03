import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const SPECS = [
  ["内核", "8051 兼容 · 8 位单片机"],
  ["Flash", "4 KB 程序存储器"],
  ["RAM", "512 B 数据存储器"],
  ["I/O", "32 个通用 I/O 引脚"],
  ["端口", "P0 P1 P2 P3 共 4 个 8 位口"],
  ["晶振", "11.0592 MHz（延时计算全靠它）"],
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);
  const leftO = fadeSlideUp(frame, 10);
  const bits = [0, 1, 2, 3, 4, 5, 6, 7];
  const used = new Set([5, 6, 7]);

  return (
    <Frame label="认识 STC89C52RC">
      <AbsoluteFill style={{ flexDirection: "row", padding: "40px 70px", gap: 50 }}>
        {/* 左：芯片 + P3 端口 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 26 }}>
          <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
            一颗芯片 = 一台微型计算机
          </div>
          {/* 芯片外形 */}
          <div style={{ ...leftO, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: 300,
                height: 340,
                background: "#1b2a47",
                border: `3px solid ${COLORS.cardLine}`,
                borderRadius: 18,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -2,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 60,
                  height: 14,
                  background: COLORS.bg,
                  borderRadius: 6,
                }}
              />
              <div
                style={{
                  color: COLORS.accent,
                  fontWeight: 800,
                  fontSize: 26,
                  fontFamily,
                  textAlign: "center",
                  lineHeight: 1.4,
                }}
              >
                STC
                <br />
                89C52
                <br />
                RC
              </div>
            </div>
          </div>
          {/* P3 端口 8 位示意 */}
          <div style={{ ...leftO }}>
            <div style={{ fontFamily, fontSize: 24, color: COLORS.muted, marginBottom: 12 }}>
              P3 端口（8 位）—— 本次用 P3.5 / P3.6 / P3.7 驱动 LED
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {bits.map((b) => {
                const isUsed = used.has(b);
                return (
                  <div
                    key={b}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 10,
                      background: isUsed ? COLORS.orange : "#16233f",
                      border: `2px solid ${isUsed ? COLORS.orange : COLORS.cardLine}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isUsed ? "#1a1206" : COLORS.muted,
                      fontWeight: 800,
                      fontSize: 22,
                      fontFamily: "JetBrains Mono",
                      boxShadow: isUsed ? `0 0 18px ${COLORS.orange}` : "none",
                    }}
                  >
                    {b}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 右：参数卡片 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          {SPECS.map(([k, v], i) => (
            <div
              key={k}
              style={{
                ...staggerList(frame, i, 10, 6),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "16px 24px",
                display: "flex",
                gap: 24,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.accent,
                  minWidth: 130,
                }}
              >
                {k}
              </div>
              <div style={{ fontFamily, fontSize: 26, color: COLORS.text }}>{v}</div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
