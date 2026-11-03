import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 键位冲突限制
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="局限说明">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 一个前提"
          title="同一时刻只能按一个键"
          sub="同时按下会产生键位冲突"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 48 }}>
          {/* 冲突示意 */}
          <div style={{ ...fadeSlideUp(frame, 24), flexShrink: 0, width: 640 }}>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, padding: "26px 30px" }}>
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 18 }}>
                想按 A 和 D，却读出了 C
              </div>
              <svg width={560} height={230} viewBox="0 0 560 230">
                {/* 4 条行线 */}
                {[0, 1, 2].map((r) => (
                  <line key={`h${r}`} x1={70} y1={50 + r * 70} x2={500} y2={50 + r * 70} stroke={COLORS.accent} strokeWidth={3} opacity={0.4} />
                ))}
                {/* 3 条列线 */}
                {[0, 1, 2].map((c) => (
                  <line key={`v${c}`} x1={140 + c * 160} y1={20} x2={140 + c * 160} y2={200} stroke={COLORS.orange} strokeWidth={3} opacity={0.4} />
                ))}
                {/* 按下的 A (行0,列0) 与 D (行1,列1) */}
                <circle cx={140} cy={50} r={13} fill={COLORS.orange} />
                <text x={112} y={38} fill={COLORS.orange} fontSize={21}>A</text>
                <circle cx={300} cy={120} r={13} fill={COLORS.orange} />
                <text x={272} y={108} fill={COLORS.orange} fontSize={21}>D</text>
                {/* 误读的 C (行0,列1) */}
                <circle cx={300} cy={50} r={13} fill="none" stroke={COLORS.red} strokeWidth={3} strokeDasharray="5 4" />
                <text x={312} y={42} fill={COLORS.red} fontSize={21}>C（误读）</text>
                {/* 电流路径 */}
                <path
                  d="M 500 120 L 300 120 L 300 50 L 140 50"
                  fill="none"
                  stroke={COLORS.red}
                  strokeWidth={3}
                  strokeDasharray="8 5"
                />
                <text x={70} y={224} fill={COLORS.muted} fontSize={19}>
                  按下 A 后电流经列0到行1，再经 D 流回列1 → 被误判为 C
                </text>
              </svg>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "按键之间会形成意外的电流通路，这叫「鬼键」",
              "四个按键构成矩形时最容易出现",
              "解决办法：加二极管隔离，或改用键盘扫描芯片",
              "课程作业的小键盘场景，避免同时按两键即可",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 56 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${i === 3 ? COLORS.green : COLORS.red}`,
                    borderRadius: 12,
                    padding: "15px 20px",
                    color: COLORS.text,
                    fontSize: 25,
                    lineHeight: 1.45,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 140), marginTop: 4 }}>
              <Note color={COLORS.yellow} frame={frame} start={140}>
                写实验报告时<span style={{ fontWeight: 700 }}>要把这个限制写清楚</span>，这是工程严谨性的体现
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
