import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note, Bullet } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 重定向代码
const CODE = `#include <stdio.h>

/* MDK-ARM：重定向 fputc */
int fputc(int ch, FILE *f)
{
  HAL_UART_Transmit(&huart1, (uint8_t *)&ch,
                    1, 0xFFFF);
  return ch;
}

/* GCC（含 CMake）：再补一个别名 */
int __io_putchar(int ch) __attribute__((weak));
int __io_putchar(int ch)
{
  HAL_UART_Transmit(&huart1, (uint8_t *)&ch,
                    1, 0xFFFF);
  return ch;
}`;

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="重定向代码">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 代码"
          title="一个函数完成重定向"
          sub="把每个字符交给 HAL 发出去"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 30 }}>
          <div style={{ width: 880 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="Core/Src/main.c（文件底部）" lang="HAL C" fontSize={18} lineHeight={1.42} />
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "&huart1 是 CubeMX 生成的串口句柄",
              "0xFFFF 是超时时间，足够发一个字符",
              "MDK 用 fputc，GCC 用 __io_putchar",
              "课程实验两种都给，按工具链选用",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  color: COLORS.text,
                  fontSize: 24,
                  lineHeight: 1.45,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 116) }}>
              <Note color={COLORS.yellow} frame={frame} start={116}>
                MDK 里如果链接报错，在工程选项勾选 <span style={{ fontWeight: 700 }}>Use MicroLIB</span>
              </Note>
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 140), marginTop: 22 }}>
          <Bullet text="放在 USER CODE 0 区内，重新生成代码不会被清掉" size={26} />
        </div>
      </div>
    </Frame>
  );
};
