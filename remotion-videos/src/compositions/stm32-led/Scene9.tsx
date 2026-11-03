import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 用户代码区
const CODE = `int main(void)
{
  HAL_Init();
  SystemClock_Config();
  MX_GPIO_Init();

  /* USER CODE BEGIN 2 */

  /* USER CODE END 2 */

  while (1)
  {
    /* USER CODE BEGIN 3 */
    // 你自己写的代码放这里
    /* USER CODE END 3 */
  }
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="用户代码区">
      <div style={{ padding: `50px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 写在哪"
          title="只准写在 USER CODE 之间"
          sub="写在别处，重新生成就被清掉"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 28 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 780 }}>
            <CodeBlock code={CODE} title="Core/Src/main.c" lang="HAL C" fontSize={19} lineHeight={1.5} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              "CubeMX 已经把初始化代码全部写好了",
              "注释块 USER CODE BEGIN / END 是保护区",
              "再次生成代码时，块外的内容会被覆盖",
              "养成习惯：所有自写代码都放进块内",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${i === 2 ? COLORS.red : COLORS.accent}`,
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

            <div style={{ ...fadeSlideUp(frame, 136) }}>
              <Note color={COLORS.yellow} frame={frame} start={136}>
                这条规则看起来麻烦，但它保证了<span style={{ fontWeight: 700 }}>配置与代码分离</span>，改外设不用重写逻辑
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
