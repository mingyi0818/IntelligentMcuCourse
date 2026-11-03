import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 volatile 与延时
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="两个容易忽略的点 —— volatile 与延时" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 185, left: 100, width: 880 }}>
        <CodeBlock
          lang="C51"
          title="共享变量加 volatile"
          code={"volatile bit key_flag = 0;   // 主循环和中断都碰它\n\nvoid EX0_ISR(void) interrupt 0\n{\n  key_flag = 1;              // 中断里置位\n}\n\nvoid main(void)\n{\n  while (!key_flag);         // 主循环里等待\n  key_flag = 0;\n}"}
          fontSize={24}
        />
      </div>

      <div style={{ ...staggerList(frame, 45, 14), position: "absolute", top: 200, right: 110, width: 700, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: "#2a1d1d", border: "2px solid #c06060" }}>
          <div style={{ color: "#e8a0a0", fontSize: 26, fontWeight: 800 }}>为什么必须 volatile？</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 10, lineHeight: 1.55 }}>
            中断随时插队改变量，编译器不知道，
            <br />
            可能把它优化进寄存器 → 读不到变化。
            <br />
            加 volatile = 禁止这种优化。
          </div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 26, fontWeight: 800 }}>延时函数的真相</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 10, lineHeight: 1.55 }}>
            空循环延时 = 数数，时间不精确：
            <br />
            优化等级一变，时长差好几倍。
            <br />
            <span style={{ color: COLORS.green }}>精确延时 → 用定时器，或调试器实测校准</span>
          </div>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>判断标准：一个变量如果既在主循环、又在中断里出现 —— 立刻加 volatile</Note>
      </div>
    </Frame>
  );
};
