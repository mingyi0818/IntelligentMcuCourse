import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 波特率计算
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="波特率怎么算？—— 定时器 1 模式 2" />
      <div style={{ ...fadeSlideUp(frame, 0), position: "absolute", top: 200, left: 100, width: 1620, padding: 30, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT, textAlign: "center" }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 18 }}>波特率公式（方式 1 · 8 位自动重装）</div>
        <div style={{ fontFamily: MONO, fontSize: 34, color: COLORS.text, fontWeight: 700 }}>
          波特率 = 晶振 ÷ 12 ÷ 32 ÷ (256 − 初值)
        </div>
      </div>
      <div style={{ ...staggerList(frame, 30, 14), position: "absolute", top: 430, left: 100, width: 1620, display: "flex", gap: 24, fontFamily: FONT }}>
        <div style={{ flex: 1, padding: 26, borderRadius: 16, background: "#16351f", border: `3px solid ${COLORS.green}`, textAlign: "center" }}>
          <div style={{ color: COLORS.green, fontSize: 27, fontWeight: 800, marginBottom: 12 }}>11.0592 MHz 晶振</div>
          <div style={{ fontFamily: MONO, color: COLORS.text, fontSize: 27, lineHeight: 1.8 }}>
            11059200 ÷ 12 ÷ 32<br />÷ (256 − 0xFA) = <b>9600 ✓</b>
          </div>
        </div>
        <div style={{ flex: 1, padding: 26, borderRadius: 16, background: COLORS.card, border: "2px solid #556677", textAlign: "center" }}>
          <div style={{ color: COLORS.muted, fontSize: 27, fontWeight: 800, marginBottom: 12 }}>换成 12 MHz 呢？</div>
          <div style={{ fontFamily: MONO, color: COLORS.muted, fontSize: 27, lineHeight: 1.8 }}>
            除不尽 → 有误差<br />9600 变 9615，勉强能用<br />但高速率时频繁误码 ✗
          </div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>最小系统一讲的伏笔在此兑现：11.0592 MHz 就是为了整除出干净的波特率</Note>
      </div>
    </Frame>
  );
};
