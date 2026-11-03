import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s10 点灯代码
const CODE = `while (1)
{
    /* USER CODE BEGIN 3 */

    HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_RESET);
    HAL_Delay(500);     // 亮 500ms

    HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_SET);
    HAL_Delay(500);     // 灭 500ms

    /* USER CODE END 3 */
}`;

const ARGS = [
  { n: "①", t: "GPIOC", d: "端口号，PC13 属于 C 口" },
  { n: "②", t: "GPIO_PIN_13", d: "引脚号" },
  { n: "③", t: "GPIO_PIN_RESET", d: "低电平 → 点亮（共阳）" },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="点灯代码">
      <div style={{ padding: `50px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 写核心代码"
          title="三行代码点亮一颗灯"
          sub="HAL_GPIO_WritePin 的三个参数"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 26 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 860 }}>
            <CodeBlock code={CODE} title="main.c · while(1)" lang="HAL C" fontSize={19} lineHeight={1.5} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {ARGS.map((a, i) => (
              <div
                key={a.n}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ color: COLORS.accent, fontSize: 24, fontWeight: 800 }}>{a.n}</span>
                  <span style={{ color: COLORS.orange, fontSize: 26, fontWeight: 700, fontFamily: "monospace" }}>
                    {a.t}
                  </span>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 5 }}>{a.d}</div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 124) }}>
              <Note color={COLORS.green} frame={frame} start={124}>
                记忆法：<span style={{ fontWeight: 700 }}>哪个口、哪个脚、要什么电平</span>——三个问题对应三个参数
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
