import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 读写时序三分法
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = [
    {
      t: "控制类 · 一次配好",
      ex: "TMOD · SCON · IE",
      d: "在初始化函数里写一遍，之后不再动",
      c: COLORS.orange,
    },
    {
      t: "数据类 · 循环读写",
      ex: "SBUF · TL0/TH0",
      d: "在主循环 / 中断里反复收发、重装初值",
      c: COLORS.accent,
    },
    {
      t: "状态类 · 硬件置软件清",
      ex: "TF0 · RI · TI",
      d: "硬件写 1 报告事件，软件读后负责清零",
      c: COLORS.green,
    },
  ];
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="什么时候读、什么时候写？—— 三分法" />
      <div style={{ ...staggerList(frame, 0, 18), position: "absolute", top: 200, left: 100, width: 1620, display: "flex", gap: 24, fontFamily: FONT }}>
        {cards.map((c, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              padding: 28,
              borderRadius: 16,
              background: COLORS.card,
              border: `3px solid ${c.c}`,
              borderTop: `8px solid ${c.c}`,
            }}
          >
            <div style={{ color: c.c, fontSize: 30, fontWeight: 800 }}>{c.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, fontFamily: MONO, marginTop: 14 }}>{c.ex}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.55 }}>{c.d}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 560, left: 100, width: 1620, padding: 26, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 10 }}>状态类的典型配合（定时器中断）</div>
        <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.6, fontFamily: MONO }}>
          while (!TF0);&nbsp;&nbsp;<span style={{ color: COLORS.muted }}>// 等硬件置位</span>
          &nbsp;&nbsp;TF0 = 0;&nbsp;&nbsp;<span style={{ color: COLORS.muted }}>// 软件清零</span>
          &nbsp;&nbsp;TH0 = 0x3C; TL0 = 0xB0;&nbsp;&nbsp;<span style={{ color: COLORS.muted }}>// 重装初值</span>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>以后看任何 51 寄存器，先问一句：它是控制、数据还是状态？读写时机立刻清楚</Note>
      </div>
    </Frame>
  );
};
