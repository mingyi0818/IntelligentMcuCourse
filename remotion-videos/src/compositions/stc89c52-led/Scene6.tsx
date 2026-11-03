import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { CodeBlock } from "../_shared/CodeBlock";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const MAIN_CODE = `#include <REGX52.H>

sbit LED1 = P3^5;   // P3.5
sbit LED2 = P3^6;   // P3.6
sbit LED3 = P3^7;   // P3.7

void Delayms(unsigned int xms)   //@11.0592MHz
{
    unsigned char i, j;
    while (xms--)
    {
        i = 2;
        j = 239;
        do {
            while (--j);
        } while (--i);
    }
}

void main()
{
    while (1)
    {
        LED1 = 0; LED2 = 0; LED3 = 0;  // 三灯全亮
        Delayms(500);
        LED1 = 1; LED2 = 1; LED3 = 1;  // 三灯全灭
        Delayms(500);
    }
}`;

const POINTS = [
  ["装器件库", "首次用 Keil：在 ISP「Keil 仿真设置」里添加 STC 器件库"],
  ["sbit 定义", "sbit LED1 = P3^5; 规范写法，对应 P3.5 / P3.6 / P3.7"],
  ["勾选 HEX", "Options → Output → 勾选 Create HEX File（新手最易漏）"],
  ["编译", "保存后点编译，0 Error 即生成 .hex 文件"],
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="Keil 编辑编译">
      <AbsoluteFill style={{ flexDirection: "column", padding: "30px 60px", gap: 18 }}>
        <div style={{ ...headO, fontFamily, fontSize: 44, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight + 10 }}>
          第二步：在 Keil 里修改程序并编译
        </div>
        <div style={{ flex: 1, display: "flex", gap: 32, alignItems: "stretch" }}>
          <div style={{ flex: 1.5, ...fadeSlideUp(frame, 8) }}>
            <CodeBlock code={MAIN_CODE} title="main.c" />
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, justifyContent: "center" }}>
            {POINTS.map(([k, v], i) => (
              <div
                key={k}
                style={{
                  ...staggerList(frame, i, 10, 10),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 10,
                  padding: "14px 18px",
                  display: "flex",
                  gap: 16,
                }}
              >
                <div style={{ fontFamily, fontSize: 22, color: COLORS.accent, minWidth: 110, fontWeight: 700 }}>
                  {k}
                </div>
                <div style={{ fontFamily, fontSize: 20, color: COLORS.text, lineHeight: 1.4 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
