import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s11 与 STM32 printf 对比
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="51 串口 与 STM32 printf —— 一对亲兄弟" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        <div style={{ flex: 1, padding: 28, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 30, fontWeight: 800 }}>STC89C52 · 寄存器直配</div>
          <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, lineHeight: 1.8, color: COLORS.text }}>
            <div>TMOD/TH1 算波特率</div>
            <div>SCON 选方式</div>
            <div>SBUF 收发 · TI/RI 手工清</div>
          </div>
          <div style={{ marginTop: 14, color: COLORS.muted, fontSize: 24, lineHeight: 1.5 }}>
            每一步看得见硬件 —— <b style={{ color: COLORS.orange }}>学原理就靠它</b>
          </div>
        </div>
        <div style={{ flex: 1, padding: 28, borderRadius: 18, background: COLORS.card, border: `3px solid ${COLORS.accent}` }}>
          <div style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800 }}>STM32 · HAL 封装</div>
          <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 24, lineHeight: 1.8, color: COLORS.text }}>
            <div>CubeMX 点几下配好</div>
            <div>HAL_UART_Transmit</div>
            <div>printf 直接输出</div>
          </div>
          <div style={{ marginTop: 14, color: COLORS.muted, fontSize: 24, lineHeight: 1.5 }}>
            一行搞定 —— <b style={{ color: COLORS.accent }}>工程效率靠它</b>
          </div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 65), position: "absolute", top: 620, left: 100, width: 1620, padding: 20, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}`, textAlign: "center", fontFamily: FONT }}>
        <span style={{ color: COLORS.green, fontSize: 29, fontWeight: 800 }}>底层完全一样：按约定速率搬字节 —— 51 的波特率计算弄懂了，STM32 的配置项自然都懂</span>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>两块板子的串口实验互为镜像，先学哪个都能打通任督二脉</Note>
      </div>
    </Frame>
  );
};
