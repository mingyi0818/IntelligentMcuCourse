import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 TIM3 的时钟从哪来：APB1 42MHz ×2 = 84MHz
const CHAIN: { t: string; v: string; color: string; note?: string }[] = [
  { t: "HSE 外部晶振", v: "8 MHz", color: COLORS.muted },
  { t: "PLL 倍频后 SYSCLK", v: "168 MHz", color: COLORS.primary },
  { t: "APB1 预分频 /4", v: "42 MHz", color: COLORS.primary },
  { t: "TIM3 实际时钟", v: "84 MHz", color: COLORS.orange, note: "×2" },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="定时器时钟来源">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 算频率"
          title="第一步：先算清 TIM3 的时钟"
          sub="这一步错了，后面所有参数都不对"
          startFrame={frame}
        />

        <div style={{ ...fadeSlideUp(frame, 22), marginTop: 36 }}>
          {CHAIN.map((c, i) => (
            <div key={c.t}>
              <div
                style={{
                  ...fadeSlideUp(frame, 30 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${c.color}`,
                  borderRadius: 14,
                  padding: "18px 26px",
                }}
              >
                <div style={{ width: 420, color: COLORS.text, fontSize: 28, fontWeight: 700 }}>
                  {c.t}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 26 }}>→</div>
                <div style={{ color: c.color, fontSize: 34, fontWeight: 800, fontFamily: MONO }}>
                  {c.v}
                </div>
                {c.note && (
                  <div
                    style={{
                      marginLeft: "auto",
                      background: `${COLORS.orange}22`,
                      border: `1px solid ${COLORS.orange}`,
                      borderRadius: 8,
                      padding: "4px 14px",
                      color: COLORS.orange,
                      fontSize: 24,
                      fontWeight: 700,
                    }}
                  >
                    定时器有 {c.note} 加成
                  </div>
                )}
              </div>
              {i < CHAIN.length - 1 && (
                <div
                  style={{
                    ...fadeSlideUp(frame, 38 + i * 16),
                    height: 20,
                    marginLeft: 34,
                    borderLeft: `2px dashed ${COLORS.cardLine}`,
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 100), marginTop: 30, display: "flex", gap: 24 }}>
          <div style={{ flex: 1 }}>
            <Note color={COLORS.red} frame={frame} start={100}>
              最容易错的一点：<span style={{ fontWeight: 700 }}>APB1 是 42MHz，但挂在 APB1 上的定时器时钟是 84MHz</span>。
              ST 在预分频不为 1 时会自动把定时器时钟翻倍。
            </Note>
          </div>
          <div
            style={{
              ...fadeSlideUp(frame, 122),
              flex: 1,
              background: COLORS.codeBg,
              border: `1px solid ${COLORS.cardLine}`,
              borderRadius: 12,
              padding: "18px 24px",
              fontFamily: MONO,
              fontSize: 25,
              color: COLORS.text,
              lineHeight: 1.6,
            }}
          >
            TIM3 挂在 APB1
            <br />
            PCLK1 = 42 MHz
            <br />
            <span style={{ color: COLORS.orange }}>TIM3CLK = 42 × 2 = 84 MHz</span>
          </div>
        </div>
      </div>
    </Frame>
  );
};
