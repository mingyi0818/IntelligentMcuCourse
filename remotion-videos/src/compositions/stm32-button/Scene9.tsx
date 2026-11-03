import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 回调函数代码：翻转 LED
const CODE = `/* USER CODE BEGIN 4 */
void HAL_GPIO_EXTI_Callback(uint16_t GPIO_Pin)
{
  if (GPIO_Pin == GPIO_PIN_15)
  {
    if (HAL_GPIO_ReadPin(GPIOC, GPIO_PIN_13) == GPIO_PIN_SET)
      HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_RESET);
    else
      HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_SET);
  }
}
/* USER CODE END 4 */`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  // LED 状态随时间翻转（每 90 帧翻转一次，模拟按键）
  const pressed = Math.floor(frame / 90) % 2 === 0;
  const ledOn = Math.floor((frame + 45) / 90) % 2 === 1;
  return (
    <Frame label="回调函数">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 代码"
          title="在回调里翻转 LED"
          sub="先判断是哪个引脚触发的，再动手"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 30 }}>
          <div style={{ width: 900 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="Core/Src/main.c" lang="HAL C" fontSize={19} lineHeight={1.5} />
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              "回调参数是引脚号，用它区分多个按键",
              "PC13 低电平点亮：RESET 亮、SET 灭",
              "先读后写，实现状态翻转",
              "函数写在 USER CODE 4 区内",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                  color: COLORS.text,
                  fontSize: 24,
                  lineHeight: 1.45,
                }}
              >
                {t}
              </div>
            ))}

            {/* 状态演示 */}
            <div
              style={{
                ...fadeSlideUp(frame, 116),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                gap: 22,
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: pressed ? COLORS.red : COLORS.green,
                }}
              />
              <div style={{ color: COLORS.text, fontSize: 23 }}>
                PA15 = {pressed ? "0（按下）" : "1（松开）"}
              </div>
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: ledOn ? COLORS.green : COLORS.cardLine,
                  marginLeft: "auto",
                }}
              />
              <div style={{ color: COLORS.text, fontSize: 23 }}>PC13 翻转</div>
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 140), marginTop: 24 }}>
          <Note color={COLORS.accent} frame={frame} start={140}>
            板载 LED 在 PC13，做实验时直接用它；如果接外部 LED，记得串 220Ω 限流电阻
          </Note>
        </div>
      </div>
    </Frame>
  );
};
