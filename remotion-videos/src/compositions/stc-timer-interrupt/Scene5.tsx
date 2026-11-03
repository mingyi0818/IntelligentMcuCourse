import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 机器周期计算
const CALC = [
  { l: "晶振频率 fosc", v: "11.0592 MHz" },
  { l: "一个机器周期", v: "12 / 11.0592MHz ≈ 1.085 µs" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="机器周期">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 先算时间基准"
          title="一个机器周期有多长"
          sub="定时器数的是机器周期，不是纳秒"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 48 }}>
          <div style={{ flexShrink: 0, width: 640, display: "flex", flexDirection: "column", gap: 22 }}>
            {CALC.map((c, i) => (
              <div
                key={c.l}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 14,
                  padding: "24px 28px",
                }}
              >
                <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 8 }}>{c.l}</div>
                <div style={{ color: COLORS.text, fontSize: 34, fontWeight: 800, fontFamily: "monospace" }}>
                  {c.v}
                </div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 6 }}>
            {[
              "51 的机器周期固定是 12 个时钟周期",
              "很多同学以为晶振 11.0592MHz 就是一个机器周期的时间，这是错的",
              "记住这个数：约 1.085 微秒——后面所有初值都从它推出来",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 60 + i * 22) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderRadius: 12,
                    padding: "18px 22px",
                    color: COLORS.text,
                    fontSize: 26,
                    lineHeight: 1.5,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 138), marginTop: 8 }}>
              <Note color={COLORS.yellow} frame={frame} start={138}>
                为什么晶振选 11.0592 而不是 12 MHz？因为它能被波特率整除，串口更准
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
