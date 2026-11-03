import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { CodeBlock } from "../_shared/CodeBlock";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const STEPS = [
  ["① 选型号", "芯片型号选 STC89C52RC，与开发板匹配"],
  ["② 范例程序", "切换到「范例程序」页，找 IO 口的 C 语言例程"],
  ["③ 导出到文件夹", "点击导出，保存到专用文件夹（即 Keil 工程）"],
  ["④ 延时计算器", "11.0592MHz · 1ms → 生成 Delayms 函数并入工程"],
];

const DELAY_CODE = `void Delayms(unsigned int xms)   //@11.0592MHz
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
}`;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="STC-ISP 导出工程">
      <AbsoluteFill style={{ flexDirection: "column", padding: "34px 70px", gap: 22 }}>
        <div style={{ ...headO, fontFamily, fontSize: 44, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          第一步：用 STC-ISP 导出 Keil 工程
        </div>

        <div style={{ flex: 1, display: "flex", gap: 36, alignItems: "stretch" }}>
          {/* 左：四步流程 */}
          <div style={{ flex: 1.1, display: "flex", flexDirection: "column", gap: 14, justifyContent: "center" }}>
            {STEPS.map(([k, v], i) => (
              <div
                key={k}
                style={{
                  ...staggerList(frame, i, 10, 8),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                }}
              >
                <div style={{ fontFamily, fontSize: 25, fontWeight: 800, color: COLORS.accent, minWidth: 150 }}>
                  {k}
                </div>
                <div style={{ fontFamily, fontSize: 22, color: COLORS.text, lineHeight: 1.45 }}>{v}</div>
              </div>
            ))}
            <div
              style={{
                ...fadeSlideUp(frame, 40),
                fontFamily,
                fontSize: 20,
                color: COLORS.muted,
                paddingLeft: 8,
              }}
            >
              导出的就是现成的 C 语言工程文件，框架不必从零手写。
            </div>
          </div>

          {/* 右：延时计算器生成的代码 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12, justifyContent: "center", ...fadeSlideUp(frame, 16) }}>
            <CodeBlock code={DELAY_CODE} title="delay.c（软件延时计算器生成）" />
            <div style={{ fontFamily, fontSize: 20, color: COLORS.muted, textAlign: "center" }}>
              时钟 11.0592 MHz · 延时 1 ms · 复制进工程即可调用
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
