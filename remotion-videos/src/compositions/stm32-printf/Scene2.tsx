import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 没有打印有多难受：三种土办法
const WAYS = [
  {
    t: "点灯调试",
    d: "跑到哪点亮哪颗灯。灯不够用，变量值完全看不到",
    c: COLORS.red,
    verdict: "信息量太小",
  },
  {
    t: "仿真器断点",
    d: "停下看寄存器和变量。但断点一停，实时性就没了",
    c: COLORS.orange,
    verdict: "破坏实时运行",
  },
  {
    t: "靠猜",
    d: "改一点试一点，效率最低，最容易漏掉偶发问题",
    c: COLORS.yellow,
    verdict: "不可复现",
  },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="调试的痛点">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 痛点"
          title="程序在芯片里，出了错怎么查？"
          sub="先看看三种土办法，再引出正确答案"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 30, marginTop: 36 }}>
          {WAYS.map((w, i) => (
            <div
              key={w.t}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${w.c}`,
                borderRadius: 14,
                padding: "24px 26px",
              }}
            >
              <div style={{ color: w.c, fontSize: 31, fontWeight: 800 }}>{w.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.55 }}>
                {w.d}
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: "inline-block",
                  background: `${w.c}22`,
                  border: `1px solid ${w.c}`,
                  borderRadius: 8,
                  padding: "5px 14px",
                  color: w.c,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {w.verdict}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 34 }}>
          <Note color={COLORS.accent} frame={frame} start={96}>
            正确思路：<span style={{ fontWeight: 700 }}>让程序自己把过程实时说出来</span>——这就是串口打印
          </Note>
        </div>
      </div>
    </Frame>
  );
};
