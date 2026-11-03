import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 电源与去耦电容
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="要素一：电源">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 电源"
          title="电压要对，电容要贴"
          sub="STC 用 5V，STM32 用 3.3V"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          {/* 供电示意 */}
          <div style={{ width: 700 }}>
            <svg width={700} height={300} style={{ display: "block" }}>
              {/* 芯片 */}
              <rect x={250} y={40} width={200} height={220} rx={12} fill={COLORS.card} stroke={COLORS.accent} strokeWidth={2} />
              <text x={350} y={155} textAnchor="middle" fill={COLORS.accent} fontSize={26} fontWeight={800}>
                MCU
              </text>
              {/* VCC 引脚 */}
              <rect x={230} y={70} width={40} height={30} rx={5} fill={COLORS.codeBg} stroke={COLORS.orange} strokeWidth={1.5} />
              <text x={200} y={92} textAnchor="end" fill={COLORS.orange} fontSize={20} fontFamily="monospace">
                VCC
              </text>
              {/* GND 引脚 */}
              <rect x={230} y={200} width={40} height={30} rx={5} fill={COLORS.codeBg} stroke={COLORS.muted} strokeWidth={1.5} />
              <text x={200} y={222} textAnchor="end" fill={COLORS.muted} fontSize={20} fontFamily="monospace">
                GND
              </text>
              {/* 去耦电容 */}
              <line x1={160} y1={85} x2={230} y2={85} stroke={COLORS.orange} strokeWidth={2.5} />
              <line x1={160} y1={85} x2={160} y2={150} stroke={COLORS.orange} strokeWidth={2.5} />
              <rect x={146} y={150} width={28} height={52} rx={6} fill={COLORS.card} stroke={COLORS.yellow} strokeWidth={2} />
              <text x={130} y={182} textAnchor="end" fill={COLORS.yellow} fontSize={18} fontFamily="monospace">
                0.1µF
              </text>
              <line x1={160} y1={202} x2={160} y2={262} stroke={COLORS.orange} strokeWidth={2.5} />
              <line x1={120} y1={262} x2={200} y2={262} stroke={COLORS.muted} strokeWidth={3} />
              <line x1={132} y1={272} x2={188} y2={272} stroke={COLORS.muted} strokeWidth={3} />
              <line x1={146} y1={282} x2={174} y2={282} stroke={COLORS.muted} strokeWidth={3} />
              {/* 位置标注 */}
              <text x={430} y={80} fill={COLORS.text} fontSize={20}>
                电容紧贴电源引脚
              </text>
              <line x1={160} y1={176} x2={420} y2={90} stroke={COLORS.yellow} strokeWidth={1.5} strokeDasharray="5 5" />
            </svg>
          </div>

          {/* 电压对比 */}
          <div style={{ flex: 1 }}>
            {[
              { b: "STC89C52RC", v: "5 V", c: COLORS.orange },
              { b: "STM32F407ZGT6", v: "3.3 V", c: COLORS.accent },
            ].map((r, i) => (
              <div
                key={r.b}
                style={{
                  ...fadeSlideUp(frame, 30 + i * 18),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "20px 26px",
                  marginBottom: 18,
                }}
              >
                <span style={{ color: COLORS.text, fontSize: 26 }}>{r.b}</span>
                <span style={{ color: r.c, fontSize: 34, fontWeight: 800, fontFamily: MONO }}>
                  {r.v}
                </span>
              </div>
            ))}
            <div style={{ ...fadeSlideUp(frame, 72) }}>
              <Note color={COLORS.red} frame={frame} start={72}>
                电压接错轻则不工作，<span style={{ fontWeight: 700 }}>重则直接烧芯片</span>；上电前先确认板上跳线
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
