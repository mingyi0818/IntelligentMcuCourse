import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 C51 与标准 C 的关系
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="C51 = 标准 C + 单片机三件事" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 185, left: 100, width: 780, padding: 26, borderRadius: 16, background: "#16351f", border: `2px solid ${COLORS.green}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.green, fontSize: 28, fontWeight: 800, marginBottom: 14 }}>你学的标准 C，全部照用 ✓</div>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.75 }}>
          变量 · if / for / while · 函数 · 数组 · 指针
        </div>
      </div>

      <div style={{ ...staggerList(frame, 20, 14), position: "absolute", top: 440, left: 100, width: 780, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { n: "① 内存小而分层", d: "要指定变量放在哪一层 RAM" },
          { n: "② 寄存器是硬件", d: "用 sfr / sbit 声明（上一讲讲过）" },
          { n: "③ 中断是常态", d: "函数可以声明成中断服务程序" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "18px 24px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.orange}` }}>
            <div style={{ color: COLORS.orange, fontSize: 28, fontWeight: 800, width: 300 }}>{x.n}</div>
            <div style={{ color: COLORS.text, fontSize: 25 }}>{x.d}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 220, right: 110, width: 700, padding: 30, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.accent}` }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 18, letterSpacing: 2 }}>一句话总结</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.65 }}>
          语法九成相同，
          <br />
          多的三样全是
          <br />
          <span style={{ color: COLORS.accent }}>为"贴着硬件编程"而生</span>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>学过 C 语言直接上手 C51，学习成本只有这三件事</Note>
      </div>
    </Frame>
  );
};
