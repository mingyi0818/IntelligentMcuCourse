import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 交叉接线：TX→RX
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="交叉接线">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 接线"
          title="记住四个字：交叉相接"
          sub="USART1 固定在 PA9（TX）和 PA10（RX）"
          startFrame={frame}
        />

        <div style={{ marginTop: 40 }}>
          <svg width={1240} height={330} style={{ display: "block", margin: "0 auto" }}>
            {/* 左侧 STM32 */}
            <rect x={40} y={40} width={330} height={250} rx={16} fill={COLORS.card} stroke={COLORS.accent} strokeWidth={2} />
            <text x={205} y={82} textAnchor="middle" fill={COLORS.accent} fontSize={28} fontWeight={800}>
              STM32F407
            </text>
            {[
              { y: 130, pin: "PA9  (TX)", c: COLORS.green },
              { y: 180, pin: "PA10 (RX)", c: COLORS.green },
              { y: 230, pin: "GND", c: COLORS.yellow },
            ].map((p) => (
              <g key={p.pin}>
                <rect x={70} y={p.y - 22} width={180} height={44} rx={8} fill={COLORS.codeBg} stroke={p.c} strokeWidth={1.5} />
                <text x={160} y={p.y + 7} textAnchor="middle" fill={p.c} fontSize={22} fontFamily="monospace">
                  {p.pin}
                </text>
              </g>
            ))}

            {/* 右侧 USB-TTL */}
            <rect x={870} y={40} width={330} height={250} rx={16} fill={COLORS.card} stroke={COLORS.orange} strokeWidth={2} />
            <text x={1035} y={82} textAnchor="middle" fill={COLORS.orange} fontSize={28} fontWeight={800}>
              USB 转 TTL 模块
            </text>
            {[
              { y: 130, pin: "RX", c: COLORS.green },
              { y: 180, pin: "TX", c: COLORS.green },
              { y: 230, pin: "GND", c: COLORS.yellow },
            ].map((p) => (
              <g key={p.pin}>
                <rect x={990} y={p.y - 22} width={180} height={44} rx={8} fill={COLORS.codeBg} stroke={p.c} strokeWidth={1.5} />
                <text x={1080} y={p.y + 7} textAnchor="middle" fill={p.c} fontSize={22} fontFamily="monospace">
                  {p.pin}
                </text>
              </g>
            ))}

            {/* 交叉线：PA9→RX，PA10→TX */}
            <line x1={250} y1={130} x2={990} y2={130} stroke={COLORS.green} strokeWidth={3} />
            <text x={620} y={118} textAnchor="middle" fill={COLORS.green} fontSize={24} fontWeight={700}>
              TX → RX
            </text>
            <line x1={250} y1={180} x2={990} y2={180} stroke={COLORS.green} strokeWidth={3} />
            <text x={620} y={168} textAnchor="middle" fill={COLORS.green} fontSize={24} fontWeight={700}>
              RX ← TX
            </text>
            <line x1={250} y1={230} x2={990} y2={230} stroke={COLORS.yellow} strokeWidth={3} strokeDasharray="8 6" />
            <text x={620} y={218} textAnchor="middle" fill={COLORS.yellow} fontSize={24} fontWeight={700}>
              GND — GND
            </text>
          </svg>
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 30 }}>
          <Note color={COLORS.red} frame={frame} start={96}>
            最容易犯的错：TX 接 TX。<span style={{ fontWeight: 700 }}>两张嘴对喊、两只耳朵互听</span>，谁也收不到谁。共地线也不能省
          </Note>
        </div>
      </div>
    </Frame>
  );
};
