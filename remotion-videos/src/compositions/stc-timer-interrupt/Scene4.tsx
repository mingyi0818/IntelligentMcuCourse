import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 四种工作方式
const MODES = [
  { m: "方式 0", t: "13 位定时器", u: "兼容老器件，现在很少用", c: COLORS.muted },
  { m: "方式 1", t: "16 位定时器", u: "最常用，本讲采用", c: COLORS.accent },
  { m: "方式 2", t: "8 位自动重装", u: "适合做串口波特率发生器", c: COLORS.muted },
  { m: "方式 3", t: "拆分两个 8 位", u: "仅 T0 可用，实际不用", c: COLORS.muted },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="工作方式">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="03 / 四种方式"
          title="TMOD 决定工作方式"
          sub="低四位管 T0，高四位管 T1"
          startFrame={frame}
        />

        <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
          {MODES.map((x, i) => (
            <div
              key={x.m}
              style={{
                ...fadeSlideUp(frame, 26 + i * 18),
                display: "flex",
                alignItems: "center",
                gap: 30,
                background: x.c === COLORS.accent ? "rgba(34,211,238,0.10)" : COLORS.card,
                border: `1px solid ${x.c === COLORS.accent ? COLORS.accent : COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 28px",
              }}
            >
              <div style={{ minWidth: 130, color: x.c, fontSize: 28, fontWeight: 800 }}>{x.m}</div>
              <div style={{ minWidth: 300, color: COLORS.text, fontSize: 29, fontWeight: 700 }}>{x.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 26 }}>{x.u}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <Note color={COLORS.accent} frame={frame} start={110}>
            方式 1 与方式 2 的最大区别：方式 1 溢出后<span style={{ fontWeight: 700 }}>必须手动重装初值</span>，
            方式 2 硬件自动重装
          </Note>
        </div>
      </div>
    </Frame>
  );
};
