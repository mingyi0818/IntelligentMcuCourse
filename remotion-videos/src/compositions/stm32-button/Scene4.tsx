import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 EXTI 线与引脚映射：线号 = 引脚号，同号只能选一个端口
const PORTS = ["PA15", "PB15", "PC15", "PD15", "PE15"];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const active = frame % 150 < 30 ? 0 : 1; // 演示只能选一个
  return (
    <Frame label="EXTI 线与引脚映射">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 映射"
          title="线号等于引脚号"
          sub="PA15 走 EXTI15，同号引脚只能选一个端口"
          startFrame={frame}
        />

        <div style={{ marginTop: 40 }}>
          {/* EXTI15 汇聚图 */}
          <div
            style={{
              ...fadeSlideUp(frame, 24),
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {PORTS.map((p, i) => (
                <div
                  key={p}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 150,
                      textAlign: "center",
                      padding: "12px 0",
                      borderRadius: 10,
                      background: i === active ? `${COLORS.accent}22` : COLORS.card,
                      border: `2px solid ${i === active ? COLORS.accent : COLORS.cardLine}`,
                      color: i === active ? COLORS.accent : COLORS.muted,
                      fontSize: 25,
                      fontFamily: MONO,
                      fontWeight: i === active ? 800 : 400,
                    }}
                  >
                    {p}
                  </div>
                  <div
                    style={{
                      width: 120,
                      height: 2,
                      background: i === active ? COLORS.accent : COLORS.cardLine,
                    }}
                  />
                </div>
              ))}
            </div>

            <div
              style={{
                width: 200,
                height: 210,
                borderRadius: 16,
                background: `${COLORS.orange}18`,
                border: `2px solid ${COLORS.orange}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div style={{ color: COLORS.orange, fontSize: 36, fontWeight: 800, fontFamily: MONO }}>
                EXTI15
              </div>
              <div style={{ color: COLORS.muted, fontSize: 22 }}>同一时刻</div>
              <div style={{ color: COLORS.text, fontSize: 23, fontWeight: 700 }}>
                只能选一个端口
              </div>
            </div>

            <div
              style={{
                width: 130,
                height: 2,
                background: COLORS.orange,
                borderLeft: "none",
              }}
            />
            <div
              style={{
                padding: "14px 22px",
                borderRadius: 10,
                background: COLORS.card,
                border: `2px solid ${COLORS.orange}`,
                color: COLORS.orange,
                fontSize: 25,
                fontFamily: MONO,
                fontWeight: 800,
              }}
            >
              NVIC
            </div>
          </div>

          {/* 规则说明 */}
          <div
            style={{
              ...fadeSlideUp(frame, 66),
              marginTop: 34,
              display: "flex",
              gap: 24,
            }}
          >
            <div
              style={{
                flex: 1,
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 24px",
                fontFamily: MONO,
                fontSize: 24,
                color: COLORS.text,
                lineHeight: 1.7,
              }}
            >
              PA15 → <span style={{ color: COLORS.accent }}>EXTI15</span>
              <br />
              PB3&nbsp;&nbsp;→ <span style={{ color: COLORS.accent }}>EXTI3</span>
              <br />
              PC13 → <span style={{ color: COLORS.accent }}>EXTI13</span>
            </div>
            <div
              style={{
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 24px",
                color: COLORS.text,
                fontSize: 24,
                lineHeight: 1.6,
              }}
            >
              由 <span style={{ color: COLORS.orange }}>SYSCFG</span> 选择端口来源，CubeMX 里选好引脚就会自动配置
            </div>
          </div>

          <div style={{ ...fadeSlideUp(frame, 100), marginTop: 26 }}>
            <Note color={COLORS.yellow} frame={frame} start={100}>
              注意：同一条 EXTI 线上的多个引脚<span style={{ fontWeight: 700 }}>不能同时作为中断源</span>，比如 PA15 和 PB15 只能留一个
            </Note>
          </div>
        </div>
      </div>
    </Frame>
  );
};
