import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 软件模拟 PWM 的思路：比较 pwm_cnt 与 duty
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const cycle = frame % 200;
  const pwmCnt = Math.floor(interpolate(cycle, [0, 200], [0, 99]));
  const duty = 60;
  const on = pwmCnt < duty;

  return (
    <Frame label="模拟思路">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 核心算法"
          title="用比较来产生波形"
          sub="定时器每 100µs 中断一次，比较后决定 IO 电平"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 46 }}>
          {/* 流程图 */}
          <div style={{ flexShrink: 0, width: 660, display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { t: "定时器中断触发（每 100µs）", c: COLORS.accent },
              { t: `pwm_cnt = ${pwmCnt}`, c: COLORS.muted },
              { t: `比较：pwm_cnt（${pwmCnt}） < duty（${duty}）？`, c: on ? COLORS.orange : COLORS.muted },
              { t: on ? "是 → 输出低电平，LED 点亮" : "否 → 输出高电平，LED 熄灭", c: on ? COLORS.orange : COLORS.muted },
              { t: "pwm_cnt++；到 100 就归零", c: COLORS.muted },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                <div
                  style={{
                    ...fadeSlideUp(frame, 22 + i * 14),
                    width: "100%",
                    background: i === 2 || i === 3 ? `${s.c}1f` : COLORS.card,
                    border: `1px solid ${i === 2 || i === 3 ? s.c : COLORS.cardLine}`,
                    borderRadius: 12,
                    padding: "16px 24px",
                    color: COLORS.text,
                    fontSize: 25,
                  }}
                >
                  {s.t}
                </div>
                {i < 4 && (
                  <div style={{ color: COLORS.cardLine, fontSize: 22, marginLeft: 32, lineHeight: 1 }}>
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* 波形 + 当前状态 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 100),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "24px 28px",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 28 }}>
                <div>
                  <div style={{ color: COLORS.muted, fontSize: 21 }}>当前计数</div>
                  <div style={{ color: COLORS.accent, fontSize: 44, fontWeight: 800, fontFamily: "monospace" }}>
                    {pwmCnt}
                  </div>
                </div>
                <div>
                  <div style={{ color: COLORS.muted, fontSize: 21 }}>占空比设定</div>
                  <div style={{ color: COLORS.orange, fontSize: 44, fontWeight: 800, fontFamily: "monospace" }}>
                    {duty}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <div style={{ color: COLORS.muted, fontSize: 21 }}>LED 状态</div>
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 800,
                      color: on ? COLORS.orange : COLORS.muted,
                    }}
                  >
                    {on ? "点亮" : "熄灭"}
                  </div>
                </div>
              </div>
              {/* 周期进度条 */}
              <div style={{ marginTop: 22, height: 16, background: COLORS.panel, borderRadius: 8, overflow: "hidden", display: "flex" }}>
                <div style={{ width: `${duty}%`, height: "100%", background: "rgba(249,115,22,0.85)" }} />
                <div style={{ flex: 1, height: "100%", background: "rgba(138,160,192,0.3)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, color: COLORS.muted, fontSize: 20 }}>
                <span>0</span>
                <span>duty = {duty}（点亮段）</span>
                <span>100</span>
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 140) }}>
              <Note frame={frame} start={140}>
                100 次中断构成一个周期 → 100 × 100µs = 10ms → <span style={{ fontWeight: 700 }}>频率 100Hz</span>，无频闪
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
