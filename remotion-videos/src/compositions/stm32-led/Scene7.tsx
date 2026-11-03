import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 时钟树配置
const ROWS = [
  { k: "外部晶振 HSE", v: "8 MHz", c: COLORS.orange },
  { k: "PLL 倍频系数", v: "×336（M=8, N=336, P=2）", c: COLORS.accent },
  { k: "系统时钟 SYSCLK", v: "168 MHz", c: COLORS.green },
  { k: "APB1 外设时钟", v: "42 MHz（最高 42）", c: COLORS.text },
  { k: "APB2 外设时钟", v: "84 MHz（最高 84）", c: COLORS.text },
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="时钟树">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 关键一步"
          title="把主频拉到 168MHz"
          sub="切到 Clock Configuration 页面操作"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 52, marginTop: 44 }}>
          <div style={{ flexShrink: 0, width: 760, display: "flex", flexDirection: "column", gap: 14 }}>
            {ROWS.map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 14),
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "16px 24px",
                }}
              >
                <div style={{ minWidth: 280, color: COLORS.muted, fontSize: 24 }}>{r.k}</div>
                <div style={{ color: r.c, fontSize: 27, fontWeight: 700, fontFamily: "monospace" }}>{r.v}</div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "CubeMX 会自动推算分频倍频系数，你只需在 HCLK 一栏填 168",
              "如果出现红色，说明超频了，要往下调",
              "时钟不对，串口波特率、定时器、延时全部会错",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 106 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${i === 2 ? COLORS.red : COLORS.accent}`,
                    borderRadius: 12,
                    padding: "17px 22px",
                    color: COLORS.text,
                    fontSize: 25,
                    lineHeight: 1.5,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 168) }}>
              <Note color={COLORS.yellow} frame={frame} start={168}>
                经验：<span style={{ fontWeight: 700 }}>时钟是"隐形的地基"</span>，很多诡异 bug 都源于这里配错
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
