import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 频率计算
const CALC = [
  { n: "①", l: "一次中断", v: "100 µs" },
  { n: "②", l: "一个周期 = 100 次中断", v: "100 × 100µs = 10 ms" },
  { n: "③", l: "频率", v: "1 ÷ 10ms = 100 Hz" },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="频率计算">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 算频率"
          title="100Hz 是怎么来的"
          sub="高于人眼闪烁融合频率，看起来才是连续的光"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 52 }}>
          <div style={{ flexShrink: 0, width: 720, display: "flex", flexDirection: "column", gap: 20 }}>
            {CALC.map((c, i) => (
              <div
                key={c.n}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 22),
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 14,
                  padding: "22px 26px",
                }}
              >
                <div style={{ color: COLORS.accent, fontSize: 26, fontWeight: 800, minWidth: 36 }}>{c.n}</div>
                <div style={{ minWidth: 300, color: COLORS.muted, fontSize: 25 }}>{c.l}</div>
                <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 800, fontFamily: "monospace" }}>{c.v}</div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 96),
                background: COLORS.codeBg,
                border: "1px solid #1e2d4d",
                borderRadius: 14,
                padding: "24px 28px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 20, marginBottom: 14 }}>T0 定 100µs 的初值</div>
              <div style={{ fontFamily: "monospace", fontSize: 24, color: "#cfe3ff", lineHeight: 2 }}>
                机器周期 = 1.085 µs
                <br />
                100 ÷ 1.085 ≈ 92
                <br />
                65536 − 92 = <span style={{ color: COLORS.yellow }}>65444 = 0xFFA4</span>
                <br />
                TH0 = <span style={{ color: COLORS.accent }}>0xFF</span>，TL0 ={" "}
                <span style={{ color: COLORS.accent }}>0xA4</span>
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 132) }}>
              <Note frame={frame} start={132}>
                为什么是"100 次"而不是别的数？因为取 100 时占空比等于计数值，<span style={{ fontWeight: 700 }}>直接当百分数用</span>，代码最直观
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
