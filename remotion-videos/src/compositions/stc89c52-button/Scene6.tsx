import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s6 最朴素的检测写法 + 抖动现象
const CODE = `void main()
{
    while (1)
    {
        if (KEY == 0)      // 读到低电平：按下
            LED1 = 0;      // 点亮（共阳接法）
        else
            LED1 = 1;      // 熄灭
    }
}`;

const SYMPTOMS = [
  { t: "按下时灯确实亮了", c: COLORS.green },
  { t: "有时松手了灯还亮着", c: COLORS.red },
  { t: "有时按一下灯闪好几下", c: COLORS.red },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="朴素写法">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="05 / 先写出最直白的版本"
          title="直接判断引脚电平"
          sub="逻辑没错，但下载后你会发现它不稳定"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 38 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 860 }}>
            <CodeBlock code={CODE} title="main.c（初版）" lang="C51" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {SYMPTOMS.map((s, i) => (
              <div
                key={s.t}
                style={{
                  ...fadeSlideUp(frame, 44 + i * 18),
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${s.c}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  color: COLORS.text,
                  fontSize: 27,
                }}
              >
                <span style={{ color: s.c, fontSize: 30, fontWeight: 800 }}>
                  {s.c === COLORS.green ? "√" : "×"}
                </span>
                {s.t}
              </div>
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 108),
                marginTop: 8,
                textAlign: "center",
                border: `2px dashed ${COLORS.yellow}`,
                borderRadius: 14,
                padding: "18px 20px",
                color: COLORS.yellow,
                fontSize: 30,
                fontWeight: 800,
              }}
            >
              这就是"抖动"现象
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
