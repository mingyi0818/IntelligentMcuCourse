import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s13 接线与下载确认
const CHECKS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "PA6 串 220Ω 再接 LED", desc: "LED 正极接电阻，负极接地，不要直连引脚" },
  { no: 2, title: "PC13 那颗灯做不了硬件 PWM", desc: "它没有定时器通道，必须换到 PA6" },
  { no: 3, title: "烧录后按一次复位键", desc: "观察灯是否缓慢变亮再变暗" },
];

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="接线与下载">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="12 / 硬件"
          title="下载之前确认三件事"
          sub="硬件 PWM 对引脚有硬性要求"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          {/* 接线图 */}
          <div style={{ width: 720 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 22),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 14 }}>PA6 接线</div>
              <svg width={640} height={210} style={{ display: "block" }}>
                {/* 导线 */}
                <line x1={60} y1={70} x2={250} y2={70} stroke={COLORS.cardLine} strokeWidth={3} />
                <line x1={330} y1={70} x2={470} y2={70} stroke={COLORS.cardLine} strokeWidth={3} />
                <line x1={470} y1={70} x2={470} y2={160} stroke={COLORS.cardLine} strokeWidth={3} />
                <line x1={470} y1={160} x2={60} y2={160} stroke={COLORS.cardLine} strokeWidth={3} />
                <line x1={60} y1={160} x2={60} y2={70} stroke={COLORS.cardLine} strokeWidth={3} />

                {/* PA6 引脚 */}
                <rect x={16} y={50} width={52} height={40} rx={6} fill={COLORS.card} stroke={COLORS.accent} strokeWidth={2} />
                <text x={24} y={76} fill={COLORS.accent} fontSize={18} fontFamily="monospace">
                  PA6
                </text>

                {/* 电阻 */}
                <rect x={250} y={54} width={80} height={32} rx={4} fill={COLORS.card} stroke={COLORS.muted} strokeWidth={2} />
                <text x={258} y={76} fill={COLORS.text} fontSize={17}>
                  220Ω
                </text>

                {/* LED */}
                <polygon points="470,90 492,130 448,130" fill={COLORS.orange} />
                <text x={500} y={120} fill={COLORS.orange} fontSize={18}>
                  LED
                </text>

                {/* GND */}
                <line x1={240} y1={160} x2={280} y2={160} stroke={COLORS.muted} strokeWidth={3} />
                <line x1={246} y1={168} x2={274} y2={168} stroke={COLORS.muted} strokeWidth={3} />
                <line x1={254} y1={176} x2={266} y2={176} stroke={COLORS.muted} strokeWidth={3} />
                <text x={296} y={168} fill={COLORS.muted} fontSize={17}>
                  GND
                </text>
              </svg>
            </div>

            <div style={{ ...fadeSlideUp(frame, 52), marginTop: 18 }}>
              <Note color={COLORS.red} frame={frame} start={52}>
                不串电阻直接接 LED，会超过引脚二十毫安的驱动能力，时间长了可能烧坏端口
              </Note>
            </div>
          </div>

          {/* 三项确认 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {CHECKS.map((c, i) => (
              <StepRow
                key={c.no}
                no={c.no}
                title={c.title}
                desc={c.desc}
                frame={frame}
                start={30 + i * 22}
                color={i === 1 ? COLORS.orange : COLORS.accent}
              />
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 108),
                background: `${COLORS.green}14`,
                border: `1px solid ${COLORS.green}55`,
                borderRadius: 12,
                padding: "16px 22px",
                color: COLORS.text,
                fontSize: 25,
                lineHeight: 1.5,
              }}
            >
              用示波器看 PA6：能看到 1kHz 方波，占空比持续变化
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
