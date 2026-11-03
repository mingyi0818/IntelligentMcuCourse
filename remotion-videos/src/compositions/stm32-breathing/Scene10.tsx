import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s10 生成的代码：初始化 + 启动
const CODE = `/* USER CODE BEGIN 2 */
HAL_TIM_PWM_Start(&htim3, TIM_CHANNEL_1);
__HAL_TIM_SET_COMPARE(&htim3, TIM_CHANNEL_1, 0);
/* USER CODE END 2 */`;

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="启动 PWM 输出">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 代码"
          title="两行代码把波形开出来"
          sub="CubeMX 只负责初始化，输出还要手动启动"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 34 }}>
          <div style={{ width: 900 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="Core/Src/main.c · USER CODE 2" lang="HAL C" fontSize={25} lineHeight={1.7} />
            </div>

            <div
              style={{
                ...fadeSlideUp(frame, 44),
                marginTop: 22,
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 24px",
                fontFamily: "monospace",
                fontSize: 24,
                color: COLORS.muted,
                lineHeight: 1.7,
              }}
            >
              HAL_TIM_PWM_Start( 定时器句柄 , 通道号 );
              <br />
              <span style={{ color: COLORS.text }}>&nbsp;&nbsp;↑ &amp;htim3</span>
              <span style={{ color: COLORS.accent }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↑ TIM_CHANNEL_1</span>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "MX_TIM3_Init() 已完成初始化，不要改它",
              "不调用 Start，PA6 上不会有波形",
              "SET_COMPARE 用来写 CCR，也就是亮度",
              "两行都要写在 USER CODE BEGIN 2 之内",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 50 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${i === 1 ? COLORS.red : COLORS.accent}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  color: COLORS.text,
                  fontSize: 25,
                  lineHeight: 1.45,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 128) }}>
              <Note color={COLORS.red} frame={frame} start={128}>
                最常见的翻车点：<span style={{ fontWeight: 700 }}>配置全对但忘了 Start</span>，用万用表量 PA6 只有恒定电平
              </Note>
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 152), marginTop: 26 }}>
          <Bullet text="这句启动放一次就够，之后改亮度只改 CCR，不用重复启动" size={26} />
        </div>
      </div>
    </Frame>
  );
};
