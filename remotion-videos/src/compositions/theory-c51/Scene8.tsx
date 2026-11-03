import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 C51 vs STM32/HAL
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="C51 与 STM32/HAL —— 递进，不是替代" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 190, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        <div style={{ flex: 1, padding: 28, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 30, fontWeight: 800 }}>C51 · 硬件直接暴露</div>
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 23, lineHeight: 1.8, color: COLORS.text }}>
            <div>sfr / sbit / code / bit</div>
            <div>interrupt 1 声明中断</div>
            <div>P1 = 0xFE; 一行一个动作</div>
          </div>
          <div style={{ marginTop: 14, color: COLORS.muted, fontSize: 23, lineHeight: 1.5 }}>
            啰嗦吗？不 —— 每一行都看得见硬件，
            <br />
            <b style={{ color: COLORS.orange }}>最适合理解底层原理</b>
          </div>
        </div>
        <div style={{ flex: 1, padding: 28, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.accent}` }}>
          <div style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800 }}>STM32 · HAL 库工程化</div>
          <div style={{ marginTop: 14, fontFamily: MONO, fontSize: 23, lineHeight: 1.8, color: COLORS.text }}>
            <div>没有 sfr / sbit / interrupt 扩展</div>
            <div>HAL_GPIO_WritePin(...) 函数操作</div>
            <div>中断走回调机制 HAL_GPIO_EXTI_Callback</div>
          </div>
          <div style={{ marginTop: 14, color: COLORS.muted, fontSize: 23, lineHeight: 1.5 }}>
            寄存器太多，库来封装 ——
            <br />
            <b style={{ color: COLORS.accent }}>适合真实工程项目</b>
          </div>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 660, left: 100, width: 1620, padding: 20, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}`, textAlign: "center", fontFamily: FONT }}>
        <span style={{ color: COLORS.green, fontSize: 28, fontWeight: 800 }}>
          学习路线：先学 C51 看懂硬件 → 再学 HAL 学会工程化
        </span>
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>本课程实验正是按这条路线安排：前半程 51 寄存器直写，后半程 STM32 HAL 库</Note>
      </div>
    </Frame>
  );
};
