import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s11 用定时器做 1 秒闪烁
const CODE = `unsigned char cnt = 0;      // 50ms 计数
unsigned int  sec = 0;       // 秒计数

void Timer0_ISR(void) interrupt 1
{
    TH0 = 0x4B;
    TL0 = 0xFD;

    if (++cnt >= 20)         // 20 × 50ms = 1s
    {
        cnt = 0;
        sec++;
        LED1 = !LED1;        // 精确翻转 LED
    }
}`;

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="综合实例">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 用起来"
          title="50ms 中断 → 精确的 1 秒闪烁"
          sub="主循环里什么都不用干"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 34 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 860 }}>
            <CodeBlock code={CODE} title="main.c（片段）" lang="C51" fontSize={20} lineHeight={1.5} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 44),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 12 }}>主函数只需两步</div>
              <div style={{ fontFamily: "monospace", fontSize: 24, color: "#cfe3ff", lineHeight: 1.8 }}>
                Timer0_Init();
                <br />
                while (1) {"{ }"}　<span style={{ color: COLORS.muted }}>// 空转</span>
              </div>
            </div>

            {[
              "所有周期性的工作在中断里完成",
              "主循环空出来，可以随时加按键扫描",
              "定时精度只取决于晶振，不受代码影响",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 76 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.orange}`,
                    borderRadius: 12,
                    padding: "14px 20px",
                    color: COLORS.text,
                    fontSize: 25,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 140), marginTop: 4 }}>
              <Note frame={frame} start={140}>
                `self` 这种全局变量在中断与主循环之间共享，主循环读取时最好<span style={{ fontWeight: 700 }}>先关中断再读</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
