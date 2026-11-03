import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 松手检测 + 完整边沿检测写法
const CODE = `if (KEY == 0)                 // ① 等按下
{
    DelayMs(20);              //    消抖
    if (KEY == 0)
    {
        LED1 = !LED1;         // ② 执行动作：翻转 LED

        while (KEY == 0);     // ③ 等松手（按住不放就卡在这）
        DelayMs(20);          //    松手也要消抖
    }
}`;

const FLOW = [
  { n: "1", t: "等按下 + 消抖", d: "读到低电平并延时确认" },
  { n: "2", t: "执行动作", d: "翻转 LED / 计数 / 切换模式" },
  { n: "3", t: "等松手 + 消抖", d: "while 等待变回高电平" },
  { n: "4", t: "回到循环开头", d: "一次按下只响应一次" },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(3, Math.floor((frame - 30) / 45));

  return (
    <Frame label="边沿检测">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="08 / 完整的按键写法"
          title="按下要消抖，松手也要消抖"
          sub="这个结构叫做边沿检测"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 36 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 880 }}>
            <CodeBlock code={CODE} title="main.c（完整版）" lang="C51" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {FLOW.map((f, i) => (
              <div
                key={f.n}
                style={{
                  ...fadeSlideUp(frame, 44 + i * 15),
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: i === active ? "rgba(249,115,22,0.14)" : COLORS.card,
                  border: `1px solid ${i === active ? COLORS.orange : COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: `${COLORS.orange}26`,
                    color: COLORS.orange,
                    fontSize: 24,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {f.n}
                </div>
                <div>
                  <div style={{ color: COLORS.text, fontSize: 26, fontWeight: 700 }}>{f.t}</div>
                  <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 2 }}>{f.d}</div>
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 120), marginTop: 4 }}>
              <Note frame={frame} start={120}>
                去掉第 ③ 步，按住不放就会被当成<span style={{ color: COLORS.red, fontWeight: 700 }}>连续多次按下</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
