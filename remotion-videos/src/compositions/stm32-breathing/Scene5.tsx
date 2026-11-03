import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 占空比：改 CCR 就改亮度
const ARR = 999;
const W = 820;
const H = 92;
const Y_HI = 18;
const Y_LO = 74;

const Wave: React.FC<{ duty: number; color: string }> = ({ duty, color }) => {
  const periods = 2;
  const pts: string[] = [];
  for (let p = 0; p < periods; p++) {
    const x0 = ((p + 1 / periods) * W) / periods;
    const cut = x0 + (W / periods) * duty;
    pts.push(`${x0},${Y_LO}`, `${x0},${Y_HI}`, `${cut},${Y_HI}`, `${cut},${Y_LO}`);
  }
  return (
    <svg width={W} height={H} style={{ display: "block" }}>
      <polyline
        points={pts.map((p) => p.replace(",", " ")).join(" ")}
        fill="none"
        stroke={color}
        strokeWidth={3}
      />
    </svg>
  );
};

const CASES = [
  { ccr: 250, duty: 0.25, bright: 0.28, label: "CCR = 250" },
  { ccr: 500, duty: 0.5, bright: 0.58, label: "CCR = 500" },
  { ccr: 750, duty: 0.75, bright: 0.9, label: "CCR = 750" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="占空比">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 占空比"
          title="占空比 = 高电平占整个周期的比例"
          sub="周期共 1000 个计数，CCR 是多少就亮多少"
          startFrame={frame}
        />

        {/* 公式 */}
        <div
          style={{
            ...fadeSlideUp(frame, 22),
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 12,
            padding: "14px 26px",
            marginTop: 28,
            fontFamily: MONO,
            fontSize: 30,
          }}
        >
          <span style={{ color: COLORS.muted }}>占空比 =</span>
          <span style={{ color: COLORS.accent, fontWeight: 700 }}>CCR</span>
          <span style={{ color: COLORS.muted }}>/ (</span>
          <span style={{ color: COLORS.orange, fontWeight: 700 }}>ARR</span>
          <span style={{ color: COLORS.muted }}>+ 1) = CCR / 1000</span>
        </div>

        {/* 三组对比 */}
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 28 }}>
          {CASES.map((c, i) => (
            <div
              key={c.ccr}
              style={{
                ...fadeSlideUp(frame, 36 + i * 20),
                display: "flex",
                alignItems: "center",
                gap: 30,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "16px 24px",
              }}
            >
              <div style={{ width: W }}>
                <Wave duty={c.duty} color={COLORS.accent} />
              </div>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: "50%",
                  background: COLORS.orange,
                  opacity: c.bright,
                  boxShadow: `0 0 ${10 + 40 * c.bright}px rgba(249,115,22,${c.bright})`,
                  flexShrink: 0,
                }}
              />
              <div style={{ width: 260 }}>
                <div style={{ color: COLORS.text, fontSize: 28, fontFamily: MONO, fontWeight: 700 }}>
                  {c.label}
                </div>
                <div style={{ color: COLORS.accent, fontSize: 26, marginTop: 4 }}>
                  占空比 {(c.duty * 100).toFixed(0)}%
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 110), marginTop: 26 }}>
          <Note color={COLORS.green} frame={frame} start={110}>
            ARR 全程不变，波形周期固定；<span style={{ fontWeight: 700 }}>改 CCR 只改宽度，不改频率</span>，这正是调光要的效果
          </Note>
        </div>
      </div>
    </Frame>
  );
};
