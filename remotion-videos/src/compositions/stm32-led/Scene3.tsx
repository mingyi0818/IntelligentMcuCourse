import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s3 HAL 库是什么
const CODE = `// 传统寄存器写法（本课程不用）
GPIOC->BSRR = (1 << 13);        // 直接操作寄存器

// HAL 库写法（本课程采用）
HAL_GPIO_WritePin(GPIOC, GPIO_PIN_13, GPIO_PIN_RESET);`;

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="认识 HAL 库">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 核心概念"
          title="HAL 库是什么"
          sub="Hardware Abstraction Layer，硬件抽象层"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 40 }}>
          <div style={{ ...fadeSlideUp(frame, 22), width: 900 }}>
            <CodeBlock code={CODE} title="两种写法对比" lang="HAL C" fontSize={22} lineHeight={1.7} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              { t: "把寄存器操作封装成函数", c: COLORS.accent },
              { t: "好处一：可读性高，看函数名就知道在干什么", c: COLORS.green },
              { t: "好处二：跨芯片移植容易，F1 换 F4 改动很小", c: COLORS.green },
              { t: "代价一：代码体积略大", c: COLORS.yellow },
              { t: "代价二：执行效率略低于直接写寄存器", c: COLORS.yellow },
            ].map((x, i) => (
              <div
                key={x.t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${x.c}`,
                  borderRadius: 12,
                  padding: "15px 22px",
                  color: COLORS.text,
                  fontSize: 25,
                  lineHeight: 1.45,
                }}
              >
                {x.t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 136), marginTop: 4 }}>
              <Note frame={frame} start={136}>
                对课程实验来说，<span style={{ fontWeight: 700 }}>可读性远比省那几百字节重要</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
