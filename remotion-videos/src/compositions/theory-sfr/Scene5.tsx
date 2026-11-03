import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 sfr / sbit 两个关键字
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="sfr 与 sbit —— 给地址起名字" />
      <div style={{ position: "absolute", top: 180, left: 100, width: 860, display: "flex", flexDirection: "column", gap: 22, fontFamily: FONT }}>
        <div style={{ ...staggerList(frame, 0, 0) }}>
          <CodeBlock
            lang="C51"
            title="sfr —— 声明 8 位特殊功能寄存器"
            code={"sfr P3 = 0xB0;   // 给地址 0xB0 起名叫 P3"}
            fontSize={26}
          />
        </div>
        <div style={{ ...staggerList(frame, 20, 0) }}>
          <CodeBlock
            lang="C51"
            title="sbit —— 声明寄存器里的某一位"
            code={"sbit LED1 = P3^5;  // P3 的第 5 位，起名叫 LED1"}
            fontSize={26}
          />
        </div>
        <div style={{ ...fadeSlideUp(frame, 40), color: COLORS.text, fontSize: 28, lineHeight: 1.55 }}>
          <span style={{ color: COLORS.accent, fontWeight: 700 }}>^</span> 是 C51 的位定位符，不是异或
          <br />
          这些声明全部写在头文件里，包含 <span style={{ fontFamily: MONO, color: COLORS.green }}>reg51.h</span> 就能直接用
        </div>
      </div>

      {/* 右侧示意 */}
      <div style={{ ...fadeSlideUp(frame, 55), position: "absolute", top: 200, right: 110, width: 640, padding: 28, borderRadius: 16, background: COLORS.card, border: "2px solid #3a4a60", fontFamily: FONT }}>
        <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 16 }}>声明之后，代码里这样用：</div>
        <div style={{ fontFamily: MONO, fontSize: 26, lineHeight: 1.9 }}>
          <div><span style={{ color: "#c586f0" }}>LED1</span> = 0;  <span style={{ color: COLORS.muted }}>// P3.5 输出低 → 灯灭</span></div>
          <div><span style={{ color: "#c586f0" }}>LED2</span> = 1;  <span style={{ color: COLORS.muted }}>// P3.6 输出高 → 灯亮</span></div>
          <div><span style={{ color: "#c586f0" }}>P3</span> = 0xFF; <span style={{ color: COLORS.muted }}>// 整个口全写高</span></div>
        </div>
        <div style={{ marginTop: 20, color: COLORS.accent, fontSize: 26, fontWeight: 700 }}>
          写名字，不写地址
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>Keil 里打开 reg51.h 源文件看一眼，21 个寄存器的 sfr/sbit 声明全都在里面</Note>
      </div>
    </Frame>
  );
};
