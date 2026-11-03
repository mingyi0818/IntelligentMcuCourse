import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s11 STC vs STM32 寄存器访问对比
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="同一个本质，两种开面板方式" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 190, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        {/* STC */}
        <div style={{ flex: 1, padding: 30, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 32, fontWeight: 800 }}>STC89C52RC · 直接映射</div>
          <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, lineHeight: 1.8, color: COLORS.text }}>
            <div>寄存器地址：0x80 – 0xFF</div>
            <div>sfr P3 = 0xB0;</div>
            <div>sbit LED1 = P3^5;</div>
          </div>
          <div style={{ marginTop: 16, color: COLORS.muted, fontSize: 24, lineHeight: 1.55 }}>
            地址少、声明直白，<b style={{ color: COLORS.orange }}>裸着开面板</b> —— 简单粗暴，适合打基础
          </div>
        </div>
        {/* STM32 */}
        <div style={{ flex: 1, padding: 30, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.accent}` }}>
          <div style={{ color: COLORS.accent, fontSize: 32, fontWeight: 800 }}>STM32F407 · 统一地址表 + HAL</div>
          <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, lineHeight: 1.8, color: COLORS.text }}>
            <div>外设映射进 4GB 统一地址空间</div>
            <div>每个外设占一段（GPIOA/B/C…）</div>
            <div>HAL_GPIO_WritePin(&amp;h, pin, ...)</div>
          </div>
          <div style={{ marginTop: 16, color: COLORS.muted, fontSize: 24, lineHeight: 1.55 }}>
            寄存器太多，<b style={{ color: COLORS.accent }}>HAL 库帮你开面板</b> —— 本质还是往特定地址写值
          </div>
        </div>
      </div>

      {/* 本质相同条 */}
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 640, left: 100, width: 1620, padding: 22, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}`, textAlign: "center", fontFamily: FONT }}>
        <span style={{ color: COLORS.green, fontSize: 30, fontWeight: 800 }}>
          本质完全一样：往特定地址写特定的值
        </span>
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>学会 51 的 SFR，再看 STM32 的参考手册，只是"面板变大了"，思维完全通用</Note>
      </div>
    </Frame>
  );
};
