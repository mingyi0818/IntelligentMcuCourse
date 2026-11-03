import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const CHANNELS = [
  { pin: "P3.5", color: COLORS.green },
  { pin: "P3.6", color: COLORS.yellow },
  { pin: "P3.7", color: COLORS.orange },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="硬件连接">
      <AbsoluteFill style={{ flexDirection: "column", padding: "36px 70px", gap: 24 }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          硬件连接：LED 如何接到 P3 口
        </div>

        {/* 三路通道 */}
        <div style={{ display: "flex", gap: 30, justifyContent: "center", flex: 1, alignItems: "center" }}>
          {CHANNELS.map((c, i) => (
            <div
              key={c.pin}
              style={{
                ...staggerList(frame, i, 12, 8),
                flex: 1,
                maxWidth: 460,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "20px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="320" height="290" viewBox="0 0 320 290">
                {/* VCC 顶线 */}
                <line x1="40" y1="26" x2="280" y2="26" stroke={COLORS.accent} strokeWidth="4" />
                <text x="200" y="20" fill={COLORS.accent} fontSize="20" fontFamily="JetBrains Mono">VCC 5V</text>
                {[80, 160, 240].map((x) => (
                  <g key={x}>
                    {/* 电阻 */}
                    <rect x={x - 36} y="56" width="72" height="24" rx="4" fill="none" stroke={c.color} strokeWidth="3" />
                    <text x={x} y="74" fill={c.color} fontSize="16" textAnchor="middle" fontFamily="JetBrains Mono">220Ω</text>
                    {/* 导线 */}
                    <line x1={x} y1="26" x2={x} y2="56" stroke={c.color} strokeWidth="3" />
                    <line x1={x} y1="80" x2={x} y2="116" stroke={c.color} strokeWidth="3" />
                    {/* LED 三角形+竖线 */}
                    <polygon points={`${x - 26},116 ${x + 26},116 ${x},152`} fill="none" stroke={c.color} strokeWidth="3" />
                    <line x1={x} y1="152" x2={x} y2="182" stroke={c.color} strokeWidth="4" />
                    <line x1={x - 14} y1="166" x2={x + 14} y2="166" stroke={c.color} strokeWidth="4" />
                    <line x1={x} y1="182" x2={x} y2="240" stroke={c.color} strokeWidth="3" />
                    {/* 引脚方框 */}
                    <rect x={x - 50} y="240" width="100" height="36" rx="6" fill={COLORS.panel} stroke={c.color} strokeWidth="3" />
                    <text x={x} y="265" fill={c.color} fontSize="20" textAnchor="middle" fontFamily="JetBrains Mono">{c.pin}</text>
                  </g>
                ))}
              </svg>
              <div style={{ fontFamily, fontSize: 22, color: COLORS.text }}>
                引脚输出 <b style={{ color: c.color }}>低电平(0)</b> 时 LED 亮
              </div>
            </div>
          ))}
        </div>

        {/* 关键说明 */}
        <div
          style={{
            ...fadeSlideUp(frame, 30),
            background: COLORS.panel,
            borderLeft: `5px solid ${COLORS.orange}`,
            borderRadius: 10,
            padding: "16px 24px",
            fontFamily,
            fontSize: 23,
            color: COLORS.text,
            lineHeight: 1.5,
          }}
        >
          接法：LED 阳极经 220Ω 电阻接 VCC，阴极接 P3.x —— <b style={{ color: COLORS.orange }}>灌电流</b>方式，
          引脚写 <b>0</b> 点亮、写 <b>1</b> 熄灭；限流电阻 R ≈ (5V−1.8V)/8mA ≈ 400Ω，取 220–470Ω 均可。
          <b> LED 有方向性，接反不亮。</b>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
