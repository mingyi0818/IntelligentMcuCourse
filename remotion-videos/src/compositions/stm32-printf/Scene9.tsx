import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 主循环 printf
const CODE = `/* USER CODE BEGIN 1 */
uint16_t count = 0;
/* USER CODE END 1 */

while (1)
{
  /* USER CODE BEGIN 3 */
  count++;
  printf("Hello STM32! count = %d\\r\\n", count);
  HAL_Delay(1000);
  /* USER CODE END 3 */
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="主循环打印">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 代码"
          title="主循环里放心用 printf"
          sub="写法和你熟悉的 C 语言一模一样"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 30 }}>
          <div style={{ width: 860 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="while(1) 主循环" lang="HAL C" fontSize={19} lineHeight={1.5} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {[
              { k: "count++", v: "每轮加一，当秒计数用" },
              { k: "%d", v: "占位符，由后面变量填入" },
              { k: "\\r\\n", v: "回车加换行，终端逐行显示" },
              { k: "HAL_Delay(1000)", v: "一秒一条，正好做心跳" },
            ].map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    width: 210,
                    color: COLORS.accent,
                    fontSize: 24,
                    fontWeight: 700,
                    fontFamily: "monospace",
                  }}
                >
                  {r.k}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 23 }}>{r.v}</div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 112), marginTop: 10 }}>
              <Note color={COLORS.red} frame={frame} start={112}>
                别忘了写 <span style={{ fontFamily: "monospace" }}>\r\n</span>：只发 \n 的话，有些终端会一直挤在同一行
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
