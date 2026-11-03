import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 完整程序骨架
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="三件套串起来 —— 流水灯程序骨架" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 175, left: 100, width: 960 }}>
        <CodeBlock
          lang="C51"
          title="main.c —— 一个程序用齐三件套"
          code={"#include <reg51.h>            // ① sfr/sbit 全在这\n\nunsigned char code tab[] = {  // ② code 存 Flash\n  0xFE, 0xFD, 0xFB, 0xF7\n};\n\nvoid delay(void)              // 粗略延时\n{\n  unsigned int i = 30000;\n  while (i--);\n}\n\nvoid main(void)\n{\n  unsigned char i = 0;\n  while (1)\n  {\n    P1 = tab[i];              // 查表 → 拨开关\n    delay();\n    i = (i + 1) % 4;\n  }\n}"}
          fontSize={20}
          lineHeight={1.34}
        />
      </div>

      <div style={{ ...staggerList(frame, 40, 12), position: "absolute", top: 200, right: 110, width: 640, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { t: "reg51.h", d: "拿到全部 sfr / sbit 声明", c: COLORS.accent },
          { t: "code 表", d: "数据存 Flash，省下 RAM", c: "#c586f0" },
          { t: "P1 = tab[i]", d: "整字节赋值 → 一次拨 8 个开关", c: COLORS.green },
          { t: "按键实验再加", d: "bit 标志 + interrupt 中断函数", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ padding: "16px 22px", borderRadius: 12, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 25, fontWeight: 800, fontFamily: MONO }}>{x.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 6 }}>{x.d}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>这段骨架就是实验课上所有 51 程序的雏形 —— 认出"三件套"各自在哪，程序就读懂了</Note>
      </div>
    </Frame>
  );
};
