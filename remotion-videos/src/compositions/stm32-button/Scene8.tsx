import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 中断服务函数的两层结构
const CODE = `void EXTI15_10_IRQHandler(void)
{
  HAL_GPIO_EXTI_IRQHandler(GPIO_PIN_15);
}

/* HAL 通用处理函数内部：
   1. 清除 EXTI15 的中断标志
   2. 调用 HAL_GPIO_EXTI_Callback(GPIO_PIN_15)
*/`;

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="两层结构">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 结构"
          title="从服务函数到回调函数"
          sub="HAL 把杂活干完，把干净出口留给你"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ width: 880 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="stm32f4xx_it.c" lang="HAL C" fontSize={23} lineHeight={1.65} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {[
              {
                t: "第一层：服务函数",
                d: "在 stm32f4xx_it.c 里，十到十五共用一个入口 EXTI15_10_IRQHandler",
                c: COLORS.accent,
              },
              {
                t: "第二层：通用处理",
                d: "HAL_GPIO_EXTI_IRQHandler 先清标志，再调回调，避免反复进中断",
                c: COLORS.orange,
              },
              {
                t: "你的位置：回调函数",
                d: "写业务逻辑的地方，名字固定，不用自己声明关联",
                c: COLORS.green,
              },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 34 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  marginBottom: 16,
                }}
              >
                <div style={{ color: r.c, fontSize: 26, fontWeight: 700 }}>{r.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6, lineHeight: 1.5 }}>
                  {r.d}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 104) }}>
              <Note color={COLORS.red} frame={frame} start={104}>
                不要自己去改 IRQHandler，逻辑一律写在回调里
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
