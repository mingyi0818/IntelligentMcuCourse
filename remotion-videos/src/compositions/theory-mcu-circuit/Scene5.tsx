import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 时钟：晶振
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="要素二：时钟">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 时钟"
          title="晶振：全芯片的心跳"
          sub="所有动作都要踩着节拍来"
          startFrame={frame}
        />

        {/* 时钟链 */}
        <div
          style={{
            ...fadeSlideUp(frame, 24),
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {[
            { t: "晶振", s: "机械振动 → 电脉冲", c: COLORS.accent },
            { t: "振荡电路", s: "整形为方波", c: COLORS.accent },
            { t: "分频/倍频", s: "得到系统时钟", c: COLORS.orange },
            { t: "CPU 与外设", s: "踩拍工作", c: COLORS.green },
          ].map((b, i) => (
            <React.Fragment key={b.t}>
              <div
                style={{
                  width: 250,
                  padding: "22px 0",
                  textAlign: "center",
                  borderRadius: 14,
                  background: COLORS.card,
                  border: `2px solid ${b.c}`,
                }}
              >
                <div style={{ color: b.c, fontSize: 27, fontWeight: 800 }}>{b.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 6 }}>{b.s}</div>
              </div>
              {i < 3 && (
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "10px solid transparent",
                    borderBottom: "10px solid transparent",
                    borderLeft: `16px solid ${COLORS.cardLine}`,
                    margin: "0 6px",
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 两块板的晶振 */}
        <div style={{ display: "flex", gap: 26, marginTop: 46 }}>
          {[
            {
              b: "STC89C52RC",
              x: "11.0592 MHz",
              d: "一颗晶振走天下，也为串口服务",
              c: COLORS.orange,
            },
            {
              b: "STM32F407",
              x: "8 MHz → 168 MHz",
              d: "HSE 进芯片后由 PLL 倍频",
              c: COLORS.accent,
            },
            {
              b: "STM32F407 · RTC",
              x: "32.768 kHz",
              d: "小晶振专供实时时钟走秒",
              c: COLORS.green,
            },
          ].map((r, i) => (
            <div
              key={r.b}
              style={{
                ...fadeSlideUp(frame, 60 + i * 18),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${r.c}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.text, fontSize: 24, fontWeight: 700 }}>{r.b}</div>
              <div style={{ color: r.c, fontSize: 30, fontWeight: 800, fontFamily: MONO, marginTop: 8 }}>
                {r.x}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 8 }}>{r.d}</div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 122), marginTop: 28 }}>
          <Note color={COLORS.yellow} frame={frame} start={122}>
            晶振不起振，芯片就完全停摆——这是板子「一点反应都没有」的经典原因之一
          </Note>
        </div>
      </div>
    </Frame>
  );
};
