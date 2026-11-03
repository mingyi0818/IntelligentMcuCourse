import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 bit vs sbit
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="bit 与 sbit —— 两种位类型" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 190, left: 100, width: 820, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        <div style={{ padding: 26, borderRadius: 16, background: COLORS.card, border: `3px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>bit —— 自己开辟的位变量</div>
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 25, color: COLORS.text }}>bit flag = 0;</div>
          <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.5 }}>
            住在内部 RAM 的位寻址区 · 只占一位
            <br />
            适合：按键标志、中断标志这类"非真即假"
          </div>
        </div>
        <div style={{ padding: 26, borderRadius: 16, background: COLORS.card, border: `3px solid ${COLORS.accent}` }}>
          <div style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>sbit —— 给硬件位起别名</div>
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 25, color: COLORS.text }}>sbit LED1 = P3^5;</div>
          <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.5 }}>
            指向 SFR 里的某一位（上一讲讲过）
            <br />
            适合：直接操控引脚和寄存器位
          </div>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 55), position: "absolute", top: 240, right: 110, width: 680, padding: 30, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: "#e0c060", fontSize: 24, marginBottom: 18, letterSpacing: 2 }}>一句话区分</div>
        <div style={{ color: COLORS.text, fontSize: 31, fontWeight: 800, lineHeight: 1.7 }}>
          bit 开新变量，
          <br />
          sbit 起旧别名
        </div>
        <div style={{ marginTop: 20, fontFamily: MONO, fontSize: 23, color: COLORS.muted, lineHeight: 1.8 }}>
          bit flag → 内存里新开一位
          <br />
          sbit LED1 → 指向 P3^5 硬件位
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 85), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>考试高频：两个都是位类型，但一个开内存、一个指硬件 —— 方向别搞反</Note>
      </div>
    </Frame>
  );
};
