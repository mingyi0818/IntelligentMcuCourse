import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 主循环空转 + 中断驱动思想
const MAIN = `void main(void)
{
    LED1 = 1;            // 上电先熄灭
    Timer0_Init();       // 初始化并开中断

    while (1)
    {
        // 什么都不用做，全部逻辑在中断里
    }
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="主循环">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 程序结构"
          title="主循环空着，活儿都在中断里"
          sub="这就是中断驱动编程的思路"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 44 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 740 }}>
            <CodeBlock code={MAIN} title="main.c" lang="C51" fontSize={23} lineHeight={1.6} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "把周期性的工作交给中断，主循环留给业务逻辑",
              "后面加按键扫描、串口收发，都放在主循环里，互不干扰",
              "主循环越干净，程序越好维护、越容易扩展",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 46 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.accent}`,
                    borderRadius: 12,
                    padding: "18px 22px",
                    color: COLORS.text,
                    fontSize: 26,
                    lineHeight: 1.5,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 116) }}>
              <Note frame={frame} start={116}>
                对比一下：如果 PWM 用 DelayMs 在主循环里做，<span style={{ fontWeight: 700 }}>就永远腾不出手干别的</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
