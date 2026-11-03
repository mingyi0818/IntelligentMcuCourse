import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 50ms 定时初值推导（逐步出现）
const STEPS = [
  { n: "①", f: "目标定时", v: "50 ms = 50 000 µs" },
  { n: "②", f: "换算机器周期数", v: "50000 ÷ 1.085 ≈ 46 085" },
  { n: "③", f: "求初值", v: "65536 − 46085 = 19 451" },
  { n: "④", f: "转十六进制", v: "19451 = 0x4BFD" },
  { n: "⑤", f: "拆高低字节", v: "TH0 = 0x4B，TL0 = 0xFD" },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="初值计算">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 核心计算"
          title="定时 50ms 的初值怎么算"
          sub="五步推出来，考试也要考"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 44 }}>
          <div style={{ flexShrink: 0, width: 800, display: "flex", flexDirection: "column", gap: 16 }}>
            {STEPS.map((s, i) => (
              <div
                key={s.n}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 22),
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  background: i === 4 ? "rgba(251,191,36,0.12)" : COLORS.card,
                  border: `1px solid ${i === 4 ? COLORS.yellow : COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "15px 24px",
                }}
              >
                <div style={{ color: i === 4 ? COLORS.yellow : COLORS.accent, fontSize: 26, fontWeight: 800, minWidth: 40 }}>
                  {s.n}
                </div>
                <div style={{ minWidth: 300, color: COLORS.muted, fontSize: 25 }}>{s.f}</div>
                <div
                  style={{
                    color: i === 4 ? COLORS.yellow : COLORS.text,
                    fontSize: 28,
                    fontWeight: i === 4 ? 800 : 600,
                    fontFamily: "monospace",
                  }}
                >
                  {s.v}
                </div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 120),
                background: COLORS.codeBg,
                border: "1px solid #1e2d4d",
                borderRadius: 14,
                padding: "24px 26px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 20, marginBottom: 14 }}>记忆公式</div>
              <div style={{ fontFamily: "monospace", fontSize: 25, color: "#cfe3ff", lineHeight: 1.9 }}>
                初值 = 65536 − 定时时间 ÷ 机器周期
                <br />
                <span style={{ color: COLORS.accent }}>TH0 = 初值 / 256</span>
                <br />
                <span style={{ color: COLORS.accent }}>TL0 = 初值 % 256</span>
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 150) }}>
              <Note frame={frame} start={150}>
                定 50ms 是因为它够长：中断频率 20Hz，CPU 负担很小，又能满足秒级计时
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
