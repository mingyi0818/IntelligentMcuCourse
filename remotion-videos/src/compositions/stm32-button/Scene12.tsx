import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s12 标志位 + 主循环配合
const CODE = `/* 全局 */
volatile uint8_t key_flag = 0;

/* 回调里：只置标志 */
void HAL_GPIO_EXTI_Callback(uint16_t pin)
{
  if (pin == GPIO_PIN_15) key_flag = 1;
}

/* 主循环里：真正处理 */
while (1)
{
  if (key_flag == 1)
  {
    key_flag = 0;
    Toggle_LED();          // 业务逻辑
  }
  other_work();            // 平时干自己的活
}`;

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="标志位写法">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 最佳实践"
          title="中断置标志，主循环处理"
          sub="两边各干各的，代码干净又安全"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 30 }}>
          <div style={{ width: 900 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="Core/Src/main.c" lang="HAL C" fontSize={18} lineHeight={1.42} />
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { t: "volatile 不能省", d: "告诉编译器：这个变量会被中断改掉，别优化掉读取" },
              { t: "标志谁清零", d: "主循环处理完立刻清零，否则动作会重复执行" },
              { t: "为什么这样好", d: "回调只有一行，中断时间极短；业务再复杂也不占用中断" },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${i === 0 ? COLORS.red : COLORS.accent}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                }}
              >
                <div style={{ color: i === 0 ? COLORS.red : COLORS.accent, fontSize: 26, fontWeight: 700 }}>
                  {r.t}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6, lineHeight: 1.5 }}>
                  {r.d}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 108) }}>
              <Note color={COLORS.green} frame={frame} start={108}>
                这个模式贯穿整个嵌入式开发：串口、定时器、ADC 全都是「中断置标志 + 主循环处理」
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
