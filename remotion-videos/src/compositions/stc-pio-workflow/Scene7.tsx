import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s7 把上一讲代码搬过来
const CODE = `#include <REG52.H>

sbit LED1 = P3^5;
sbit LED2 = P3^6;
sbit LED3 = P3^7;

void DelayMs(unsigned int ms)
{
    unsigned int i, j;
    for (i = 0; i < ms; i++)
        for (j = 0; j < 110; j++);
}

void main()
{
    while (1)
    {
        LED1 = LED2 = LED3 = 0;
        DelayMs(500);
        LED1 = LED2 = LED3 = 1;
        DelayMs(500);
    }
}`;

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="移植代码">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 代码照搬"
          title="把上一讲的 LED 程序搬过来"
          sub="头文件写法与 Keil 完全一致，不用改"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 46, marginTop: 26 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 880 }}>
            <CodeBlock code={CODE} title="src/main.c" lang="C51" fontSize={19} lineHeight={1.42} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "删掉新建工程时自动生成的示例 main 函数",
              "粘贴上面的代码，保存",
              "注意 REG52.H 用尖括号，大小写按原文写",
              "如果提示找不到头文件，说明框架没装齐，重新创建工程",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 44 + i * 18) }}>
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.accent}`,
                    borderRadius: 12,
                    padding: "14px 20px",
                    color: COLORS.text,
                    fontSize: 25,
                  }}
                >
                  <span style={{ color: COLORS.accent, fontWeight: 800 }}>{i + 1}</span>
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 132), marginTop: 6 }}>
              <Note frame={frame} start={132}>
                从 Keil 迁移代码，<span style={{ fontWeight: 700 }}>语法零改动</span>；真正会变的只有工程配置方式
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
