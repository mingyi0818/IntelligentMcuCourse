import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 比较逻辑：PWM 模式 1 + 有效电平高
const ARR = 999;
const CCR = 600;
const W = 1080;
const H = 180;
const Y_HI = 30;
const Y_LO = 130;

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const span = 120; // 波形窗口：120 帧画 1.5 个周期
  const pts: string[] = [];
  for (let i = 0; i <= span; i++) {
    const c = (frame + i) % (ARR + 1);
    const x = (i / span) * W;
    pts.push(`${x},${c < CCR ? Y_HI : Y_LO}`);
  }
  const cur = frame % (ARR + 1);
  const curX = 0;

  return (
    <Frame label="比较逻辑">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 规则"
          title="比较逻辑只有一句话"
          sub="CNT 与 CCR 比大小，决定引脚当前输出什么电平"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          {/* 规则卡 */}
          <div style={{ width: 720 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 14 }}>
                我们使用的是 PWM 模式 1，有效电平为高
              </div>
              {[
                { cond: "CNT < CCR", out: "有效电平（高）", on: true },
                { cond: "CNT ≥ CCR", out: "无效电平（低）", on: false },
              ].map((r, i) => (
                <div
                  key={r.cond}
                  style={{
                    ...fadeSlideUp(frame, 34 + i * 16),
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    background: r.on ? `${COLORS.green}18` : COLORS.codeBg,
                    border: `1px solid ${r.on ? COLORS.green : COLORS.cardLine}`,
                    borderRadius: 12,
                    padding: "16px 22px",
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      color: r.on ? COLORS.green : COLORS.muted,
                      fontSize: 27,
                      fontFamily: "monospace",
                      fontWeight: 700,
                      width: 220,
                    }}
                  >
                    {r.cond}
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 24 }}>→</div>
                  <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700 }}>{r.out}</div>
                </div>
              ))}
              <div style={{ color: COLORS.text, fontSize: 25, marginTop: 8, lineHeight: 1.5 }}>
                CCR 越大，高电平持续越久，平均电压越高，LED 越亮
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 78), marginTop: 22 }}>
              <Note color={COLORS.yellow} frame={frame} start={78}>
                换成 PWM 模式 2 或把极性改成 Low，波形就整体反过来，接线接法也要跟着改
              </Note>
            </div>
          </div>

          {/* 波形 */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 30),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 22px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 10 }}>
                PA6 输出波形（滚动显示）
              </div>
              <svg width={W} height={H + 40} style={{ display: "block" }}>
                <line x1={0} y1={Y_LO} x2={W} y2={Y_LO} stroke={COLORS.cardLine} strokeWidth={1} />
                <line x1={0} y1={Y_HI} x2={W} y2={Y_HI} stroke={COLORS.cardLine} strokeWidth={1} />
                <text x={6} y={Y_HI - 8} fill={COLORS.green} fontSize={18} fontFamily="monospace">
                  高
                </text>
                <text x={6} y={Y_LO - 8} fill={COLORS.muted} fontSize={18} fontFamily="monospace">
                  低
                </text>
                {/* CCR 阈值线 */}
                <line
                  x1={0}
                  y1={(Y_HI + Y_LO) / 2}
                  x2={W}
                  y2={(Y_HI + Y_LO) / 2}
                  stroke={COLORS.orange}
                  strokeDasharray="6 6"
                  strokeWidth={2}
                />
                <text x={W - 150} y={(Y_HI + Y_LO) / 2 - 8} fill={COLORS.orange} fontSize={18} fontFamily="monospace">
                  CCR 阈值
                </text>
                <polyline
                  points={pts.map((p) => p.replace(",", " ")).join(" ")}
                  fill="none"
                  stroke={COLORS.accent}
                  strokeWidth={3}
                />
                <circle cx={curX} cy={cur < CCR ? Y_HI : Y_LO} r={7} fill={COLORS.accent} />
                <text x={curX + 12} y={H + 30} fill={COLORS.muted} fontSize={18} fontFamily="monospace">
                  现在 CNT = {cur}，输出 {cur < CCR ? "高" : "低"}
                </text>
              </svg>
            </div>

            <div
              style={{
                ...fadeSlideUp(frame, 62),
                marginTop: 18,
                display: "flex",
                alignItems: "center",
                gap: 20,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "16px 22px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 24 }}>当前占空比</div>
              <div style={{ color: COLORS.accent, fontSize: 34, fontWeight: 800, fontFamily: "monospace" }}>
                {((CCR / (ARR + 1)) * 100).toFixed(0)}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
