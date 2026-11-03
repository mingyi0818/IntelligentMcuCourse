import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 为什么是 11.0592MHz
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="11.0592 的秘密">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 时钟"
          title="11.0592 MHz 这个怪数字"
          sub="为串口波特率量身定做"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 36 }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "24px 30px",
                fontFamily: MONO,
                fontSize: 30,
                lineHeight: 2.0,
              }}
            >
              <span style={{ color: COLORS.muted }}>9600 波特率的来源：</span>
              <br />
              <span style={{ color: COLORS.green }}>11059200</span>
              <span style={{ color: COLORS.text }}> ÷ 12</span>
              <span style={{ color: COLORS.muted }}>（机器周期）</span>
              <br />
              <span style={{ color: COLORS.green }}>= 921600</span>
              <span style={{ color: COLORS.text }}> ÷ 32</span>
              <span style={{ color: COLORS.muted }}>（串口分频）</span>
              <br />
              <span style={{ color: COLORS.green }}>= 28800</span>
              <span style={{ color: COLORS.text }}> ÷ 3</span>
              <span style={{ color: COLORS.muted }}>（波特率系数）</span>
              <br />
              <span style={{ color: COLORS.accent, fontWeight: 800 }}>= 9600 ✓ 整除无误差</span>
            </div>
          </div>

          <div style={{ width: 560 }}>
            {[
              {
                t: "用 11.0592 MHz",
                d: "分频链全是整数，通信不丢位",
                ok: true,
              },
              {
                t: "用 12 MHz",
                d: "9600 带小数误差，累积后乱码",
                ok: false,
              },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 60 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${r.ok ? COLORS.green : COLORS.red}`,
                  borderLeft: `5px solid ${r.ok ? COLORS.green : COLORS.red}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  marginBottom: 18,
                }}
              >
                <div style={{ color: r.ok ? COLORS.green : COLORS.red, fontSize: 26, fontWeight: 800 }}>
                  {r.ok ? "✓ " : "✗ "}
                  {r.t}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6, lineHeight: 1.5 }}>
                  {r.d}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 106) }}>
              <Note color={COLORS.accent} frame={frame} start={106}>
                奇怪的数字背后都是<span style={{ fontWeight: 700 }}>算计</span>——工程选型先看约束，再看爱好
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
