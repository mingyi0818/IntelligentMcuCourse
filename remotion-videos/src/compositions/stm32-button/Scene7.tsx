import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 CubeMX 配置五步
const STEPS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "PA15 设为 GPIO_EXTI15", desc: "左键单击引脚，选 External Interrupt 15" },
  { no: 2, title: "模式选下降沿中断", desc: "External Interrupt Mode with Falling edge trigger" },
  { no: 3, title: "上下拉选上拉", desc: "Pull-up，按键未按下时引脚保持高电平" },
  { no: 4, title: "NVIC 勾选 EXTI15_10", desc: "勾选 EXTI line[15:10] interrupts，优先级默认" },
  { no: 5, title: "生成代码", desc: "右上角 GENERATE CODE" },
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="CubeMX 配置">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 配置"
          title="CubeMX 五步配好 EXTI"
          sub="引脚、触发沿、上拉、NVIC，一次点完"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 15 }}>
            {STEPS.map((s, i) => (
              <StepRow
                key={s.no}
                no={s.no}
                title={s.title}
                desc={s.desc}
                frame={frame}
                start={24 + i * 16}
                color={i === 3 ? COLORS.orange : COLORS.accent}
              />
            ))}
          </div>

          <div style={{ width: 540 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 30),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
                fontFamily: "monospace",
                fontSize: 23,
                lineHeight: 1.75,
                color: COLORS.muted,
              }}
            >
              GPIO mode：
              <span style={{ color: COLORS.accent }}>External Interrupt Mode</span>
              <br />
              with Falling edge trigger detection
              <br />
              <br />
              Pull-up/Pull-down：
              <span style={{ color: COLORS.accent }}>Pull-up</span>
              <br />
              <br />
              NVIC：
              <span style={{ color: COLORS.orange }}>EXTI line[15:10] interrupts ✓</span>
            </div>

            <div style={{ ...fadeSlideUp(frame, 118), marginTop: 22 }}>
              <Note color={COLORS.yellow} frame={frame} start={118}>
                PA15 默认是 JTAG 的 JTDI 引脚，CubeMX 生成工程时会自动禁用调试口占用，无需手动处理
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
