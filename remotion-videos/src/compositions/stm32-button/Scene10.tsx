import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 中断里三条纪律
const RULES = [
  {
    no: "①",
    title: "不要写延时",
    desc: "HAL_Delay 在中断里可能直接卡死——它依赖的中断被你自己挡住了",
    color: COLORS.red,
  },
  {
    no: "②",
    title: "不要打印串口",
    desc: "串口输出毫秒级耗时，主循环整个被拖住",
    color: COLORS.orange,
  },
  {
    no: "③",
    title: "不要长循环运算",
    desc: "只做置标志、存数值这类微秒级动作",
    color: COLORS.yellow,
  },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="中断纪律">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 纪律"
          title="中断函数里，三件事不要做"
          sub="中断是插队执行，你慢一毫秒，全系统跟着慢"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 30, marginTop: 36 }}>
          {RULES.map((r, i) => (
            <div
              key={r.no}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${r.color}`,
                borderRadius: 14,
                padding: "24px 26px",
              }}
            >
              <div style={{ color: r.color, fontSize: 46, fontWeight: 800 }}>{r.no}</div>
              <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700, marginTop: 12 }}>
                {r.title}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.55 }}>
                {r.desc}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 88),
            marginTop: 34,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "20px 26px",
            fontFamily: "monospace",
            fontSize: 25,
            lineHeight: 1.7,
          }}
        >
          <span style={{ color: COLORS.muted }}>正确示范：</span>
          <br />
          <span style={{ color: COLORS.text }}>void HAL_GPIO_EXTI_Callback(uint16_t pin) {"{"}</span>
          <br />
          &nbsp;&nbsp;
          <span style={{ color: COLORS.green }}>if (pin == GPIO_PIN_15) flag = 1;</span>
          <br />
          <span style={{ color: COLORS.text }}>{"}"}</span>
          <span style={{ color: COLORS.muted }}>{"   // 干完就走，微秒级"}</span>
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={116}>
            口诀：<span style={{ fontWeight: 700 }}>中断只报信，处理回主循环</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
