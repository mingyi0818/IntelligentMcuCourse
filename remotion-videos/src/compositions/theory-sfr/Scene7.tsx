import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 定时器家族 TMOD / TCON
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="定时器家族 —— TMOD 选模式，TCON 管开关" />
      <div style={{ position: "absolute", top: 180, left: 100, width: 860, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        <div style={{ ...staggerList(frame, 0, 0), display: "flex", gap: 20 }}>
          <div style={{ flex: 1, padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.orange}` }}>
            <div style={{ color: COLORS.orange, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>TMOD @ 0x89</div>
            <div style={{ color: COLORS.text, fontSize: 26, marginTop: 10, lineHeight: 1.5 }}>工作方式寄存器 · 选模式</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8 }}>模式 1 = 16 位定时，最常用</div>
          </div>
          <div style={{ flex: 1, padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.green}` }}>
            <div style={{ color: COLORS.green, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>TCON @ 0x88</div>
            <div style={{ color: COLORS.text, fontSize: 26, marginTop: 10, lineHeight: 1.5 }}>控制寄存器 · 管启停和标志</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8 }}>TR0/TR1 启动开关 · TF0 溢出标志</div>
          </div>
        </div>

        <div style={{ ...staggerList(frame, 30, 0) }}>
          <CodeBlock
            lang="C51"
            title="定时器 0 初始化（定时器实验原样代码）"
            code={"TMOD = 0x01;   // 定时器0 · 模式1（16位）\nTR0  = 1;      // 启动定时器0"}
            fontSize={25}
          />
        </div>
      </div>

      {/* 右侧：溢出流程 */}
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 200, right: 110, width: 620, padding: 26, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 16 }}>TF0 溢出标志的生命周期</div>
        {["计数中 · TF0 = 0", "计满溢出 · 硬件置 TF0 = 1", "触发中断（若已允许）", "软件清零 · 准备下一轮"].map((s, i) => (
          <div
            key={i}
            style={{
              padding: "12px 18px",
              marginBottom: 10,
              borderRadius: 10,
              background: "#1e3550",
              color: COLORS.text,
              fontSize: 24,
              borderLeft: `5px solid ${COLORS.accent}`,
              opacity: 0.3 + 0.7 * Math.min(1, Math.max(0, (frame - 70 - i * 18) / 14)),
            }}
          >
            {s}
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 110), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>TR0 写 1 启动、写 0 停下 —— 相当于定时器的电源开关；TF0 是它"跑完了"的信号灯</Note>
      </div>
    </Frame>
  );
};
