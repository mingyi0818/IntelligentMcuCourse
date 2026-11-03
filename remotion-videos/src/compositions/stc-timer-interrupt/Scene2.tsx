import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 软件延时的三个问题
const PROBS = [
  { n: "1", t: "CPU 只能空转", d: "DelayMs 的本质是数数，期间什么也干不了" },
  { n: "2", t: "不准", d: "换晶振频率或开编译器优化，延时值就变了" },
  { n: "3", t: "会卡住整个程序", d: "延时期间无法响应按键、串口等任何事件" },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="延时的问题">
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
          index="01 / 先看问题"
          title="DelayMs 有什么不好"
          sub="能跑通，但只能做粗延时"
          startFrame={frame}
        />

        <div style={{ marginTop: 52, display: "flex", flexDirection: "column", gap: 28, flex: 1 }}>
          {PROBS.map((p, i) => (
            <div
              key={p.n}
              style={{
                ...fadeSlideUp(frame, 28 + i * 20),
                display: "flex",
                alignItems: "center",
                gap: 28,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${COLORS.red}`,
                borderRadius: 14,
                padding: "22px 28px",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: "rgba(248,113,113,0.16)",
                  color: COLORS.red,
                  fontSize: 28,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {p.n}
              </div>
              <div style={{ minWidth: 340, color: COLORS.text, fontSize: 30, fontWeight: 700 }}>
                {p.t}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 26 }}>{p.d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.yellow} frame={frame} start={120}>
            结论：延时不能用软件"耗时间"来实现，要交给<span style={{ fontWeight: 700 }}>硬件</span>去做
          </Note>
        </div>
      </div>
    </Frame>
  );
};
