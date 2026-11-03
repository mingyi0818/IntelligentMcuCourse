import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 触发方式：上升沿 / 下降沿 / 双边沿
const W = 560;
const H = 120;
const Y_HI = 20;
const Y_LO = 100;

const EdgeWave: React.FC<{ mode: "rise" | "fall" | "both"; color: string }> = ({ mode, color }) => {
  const geom: Record<string, { pts: [number, number][]; marks: { x: number; hi: boolean }[] }> = {
    rise: {
      pts: [[0, Y_LO], [W / 2, Y_LO], [W / 2, Y_HI], [W, Y_HI]],
      marks: [{ x: W / 2, hi: true }],
    },
    fall: {
      pts: [[0, Y_HI], [W / 4, Y_HI], [W / 4, Y_LO], [W, Y_LO]],
      marks: [{ x: W / 4, hi: false }],
    },
    both: {
      pts: [[0, Y_HI], [W / 4, Y_HI], [W / 4, Y_LO], [W / 2, Y_LO], [W / 2, Y_HI], [W, Y_HI]],
      marks: [
        { x: W / 4, hi: false },
        { x: W / 2, hi: true },
      ],
    },
  };
  const { pts, marks } = geom[mode];

  return (
    <svg width={W} height={H} style={{ display: "block" }}>
      <polyline
        points={pts.map((p) => p.join(" ")).join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={3}
      />
      {marks.map((m, i) => (
        <g key={i}>
          <line
            x1={m.x}
            y1={Y_HI - 14}
            x2={m.x}
            y2={Y_LO + 14}
            stroke={color}
            strokeDasharray="4 4"
            strokeWidth={1.5}
          />
          <circle cx={m.x} cy={m.hi ? Y_HI : Y_LO} r={5} fill={color} />
        </g>
      ))}
    </svg>
  );
};

const MODES: { mode: "rise" | "fall" | "both"; name: string; cond: string; color: string }[] = [
  { mode: "rise", name: "上升沿", cond: "电平从低变高的瞬间", color: COLORS.accent },
  { mode: "fall", name: "下降沿", cond: "电平从高变低的瞬间", color: COLORS.orange },
  { mode: "both", name: "双边沿", cond: "两次变化都触发", color: COLORS.green },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="触发方式">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 触发"
          title="三种触发方式，按接线来选"
          sub="我们的按键平时是高电平，按下变低 → 选下降沿"
          startFrame={frame}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 32 }}>
          {MODES.map((m, i) => (
            <div
              key={m.name}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                display: "flex",
                alignItems: "center",
                gap: 30,
                background: i === 1 ? `${COLORS.orange}14` : COLORS.card,
                border: `1px solid ${i === 1 ? COLORS.orange : COLORS.cardLine}`,
                borderRadius: 14,
                padding: "16px 26px",
              }}
            >
              <div style={{ width: 130 }}>
                <div style={{ color: m.color, fontSize: 29, fontWeight: 800 }}>{m.name}</div>
              </div>
              <EdgeWave mode={m.mode} color={m.color} />
              <div style={{ color: COLORS.muted, fontSize: 24, flex: 1 }}>{m.cond}</div>
              {i === 1 && (
                <div
                  style={{
                    background: `${COLORS.orange}22`,
                    border: `1px solid ${COLORS.orange}`,
                    borderRadius: 8,
                    padding: "6px 16px",
                    color: COLORS.orange,
                    fontSize: 22,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  本讲选它
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 100), marginTop: 28 }}>
          <Note color={COLORS.accent} frame={frame} start={100}>
            判断方法：<span style={{ fontWeight: 700 }}>先画按下瞬间的电平变化，再对着选沿</span>。接 GND 的按键是下降沿，接 VCC 的按键是上升沿
          </Note>
        </div>
      </div>
    </Frame>
  );
};
