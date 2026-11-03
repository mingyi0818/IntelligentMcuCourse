import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s8 ARR 与 PWM 频率：1MHz / 1000 = 1kHz
const RANGE: { f: string; effect: string; ok?: boolean }[] = [
  { f: "50 Hz 以下", effect: "人眼能明显看到闪烁", ok: false },
  { f: "100 Hz ~ 1 kHz", effect: "调光常用，肉眼无闪烁" },
  { f: "1 kHz", effect: "本讲取值，周期 1 毫秒", ok: true },
  { f: "20 kHz 以上", effect: "超出人耳范围，开关损耗变大", ok: false },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="ARR 与 PWM 频率">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 算频率"
          title="第三步：用 ARR 定出 PWM 频率"
          sub="ARR = 999 → 1kHz，周期 1 毫秒"
          startFrame={frame}
        />

        <div
          style={{
            ...fadeSlideUp(frame, 22),
            marginTop: 34,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "26px 32px",
            fontFamily: MONO,
            fontSize: 38,
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: COLORS.muted }}>PWM 频率 =</span>
          <span style={{ color: COLORS.green, fontWeight: 700 }}>1 MHz</span>
          <span style={{ color: COLORS.muted }}>/ (</span>
          <span style={{ color: COLORS.orange, fontWeight: 700 }}>ARR</span>
          <span style={{ color: COLORS.muted }}>+ 1) = 1M / (999 + 1) =</span>
          <span style={{ color: COLORS.accent, fontWeight: 800 }}>1 kHz</span>
        </div>

        <div style={{ display: "flex", gap: 40, marginTop: 30 }}>
          {/* 周期示意 */}
          <div style={{ width: 700 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 44),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 12 }}>
                一个周期 = 1000 个计数 = 1000 微秒
              </div>
              <div
                style={{
                  position: "relative",
                  height: 70,
                  borderRadius: 10,
                  background: COLORS.codeBg,
                  border: `1px solid ${COLORS.cardLine}`,
                  overflow: "hidden",
                }}
              >
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "60%", background: `${COLORS.accent}44` }} />
                <div
                  style={{
                    position: "absolute",
                    left: "60%",
                    top: 0,
                    bottom: 0,
                    width: 0,
                    borderLeft: `2px dashed ${COLORS.accent}`,
                  }}
                />
                <div style={{ position: "absolute", left: 18, bottom: 8, color: COLORS.text, fontSize: 21, fontFamily: MONO }}>
                  高电平 600 µs
                </div>
                <div style={{ position: "absolute", right: 18, bottom: 8, color: COLORS.muted, fontSize: 21, fontFamily: MONO }}>
                  低电平 400 µs
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                <span style={{ color: COLORS.muted, fontSize: 21, fontFamily: MONO }}>0</span>
                <span style={{ color: COLORS.orange, fontSize: 21, fontFamily: MONO }}>ARR = 999</span>
              </div>
            </div>
          </div>

          {/* 频率选择 */}
          <div style={{ flex: 1 }}>
            {RANGE.map((r, i) => (
              <div
                key={r.f}
                style={{
                  ...fadeSlideUp(frame, 54 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: r.ok ? `${COLORS.accent}18` : COLORS.card,
                  border: `1px solid ${r.ok ? COLORS.accent : COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    width: 190,
                    color: r.ok ? COLORS.accent : COLORS.text,
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: MONO,
                  }}
                >
                  {r.f}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 23 }}>{r.effect}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={116}>
            记牢这一组：<span style={{ fontFamily: MONO }}>PSC = 83、ARR = 999</span>，以后做舵机、电机调速都在它基础上改
          </Note>
        </div>
      </div>
    </Frame>
  );
};
