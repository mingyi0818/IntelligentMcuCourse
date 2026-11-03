import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 中断服务函数 + 中断号表
const IRQS = [
  { n: "0", t: "外部中断 0", c: COLORS.green },
  { n: "1", t: "定时器 0", c: COLORS.orange },
  { n: "2", t: "外部中断 1", c: COLORS.green },
  { n: "3", t: "定时器 1", c: COLORS.orange },
  { n: "4", t: "串口", c: COLORS.accent },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="中断服务函数 —— interrupt 加中断号" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 185, left: 100, width: 900 }}>
        <CodeBlock
          lang="C51"
          title="语法模板（定时器 0 中断）"
          code={"void Timer0_ISR(void) interrupt 1\n{\n  TH0 = 0x3C;      // 重装初值\n  TL0 = 0xB0;\n  // ... 处理，越短越好\n}"}
          fontSize={26}
        />
      </div>

      <div style={{ ...staggerList(frame, 35, 6), position: "absolute", top: 620, left: 100, width: 900, display: "flex", gap: 12, fontFamily: FONT }}>
        {IRQS.map((q) => (
          <div key={q.n} style={{ flex: 1, padding: "14px 10px", borderRadius: 12, background: COLORS.card, border: `2px solid ${q.c}`, textAlign: "center" }}>
            <div style={{ color: q.c, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>{q.n}</div>
            <div style={{ color: COLORS.text, fontSize: 21, marginTop: 6 }}>{q.t}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 210, right: 110, width: 660, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 14 }}>三条规矩</div>
        {["不能有参数", "不能被别人调用 —— 只由硬件触发", "函数体越短越好"].map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 0", color: COLORS.text, fontSize: 25 }}>
            <span style={{ color: COLORS.accent, fontWeight: 800 }}>{i + 1}</span>
            {s}
          </div>
        ))}
        <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 12, fontFamily: MONO }}>外部中断占偶数号 · 定时器占奇数号 · 串口=4</div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>中断号必须背：0/1/2/3/4 —— 写错号程序看似正常，中断就是不触发</Note>
      </div>
    </Frame>
  );
};
