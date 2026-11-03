import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 PWM 概念
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="什么是 PWM">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 基本概念"
          title="PWM：脉冲宽度调制"
          sub="固定周期里，改变高电平占的时间比例"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 60, alignItems: "center" }}>
          <div style={{ ...fadeSlideUp(frame, 24), flexShrink: 0 }}>
            <svg width={760} height={380} viewBox="0 0 760 380">
              {/* 周期标注 */}
              {[
                { x: 40, w: 160, label: "周期 T" },
                { x: 240, w: 160, label: "周期 T" },
                { x: 440, w: 160, label: "周期 T" },
              ].map((c, i) => (
                <g key={i}>
                  <line x1={c.x} y1={44} x2={c.x + c.w} y2={44} stroke={COLORS.cardLine} strokeWidth={2} />
                  <text x={c.x + c.w / 2 - 34} y={34} fill={COLORS.muted} fontSize={20}>
                    {c.label}
                  </text>
                </g>
              ))}
              {/* 波形：高电平时间递增 */}
              <path
                d="M 40 320 L 40 180 L 90 180 L 90 320 L 240 320 L 240 180 L 340 180 L 340 320 L 440 320 L 440 180 L 590 180 L 590 320 L 740 320"
                fill="none"
                stroke={COLORS.orange}
                strokeWidth={4}
              />
              {/* 高电平填充 */}
              <rect x={40} y={180} width={50} height={140} fill="rgba(249,115,22,0.28)" />
              <rect x={240} y={180} width={100} height={140} fill="rgba(249,115,22,0.28)" />
              <rect x={440} y={180} width={150} height={140} fill="rgba(249,115,22,0.28)" />
              {/* 占空比标注 */}
              <text x={48} y={160} fill={COLORS.text} fontSize={22}>25%</text>
              <text x={266} y={160} fill={COLORS.text} fontSize={22}>50%</text>
              <text x={486} y={160} fill={COLORS.text} fontSize={22}>75%</text>
              <text x={20} y={186} fill={COLORS.green} fontSize={20}>高</text>
              <text x={20} y={326} fill={COLORS.red} fontSize={20}>低</text>
            </svg>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
            {[
              "一个周期里，高电平时间 ÷ 周期 = 占空比",
              "占空比高 → 平均电压高 → 灯更亮",
              "占空比低 → 平均电压低 → 灯更暗",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 48 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.orange}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  color: COLORS.text,
                  fontSize: 28,
                }}
              >
                {t}
              </div>
            ))}
            <div style={{ ...fadeSlideUp(frame, 116) }}>
              <Note color={COLORS.orange} frame={frame} start={116}>
                关键词只有两个：<span style={{ fontWeight: 700 }}>周期（频率）</span> 和
                <span style={{ fontWeight: 700 }}> 占空比</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
