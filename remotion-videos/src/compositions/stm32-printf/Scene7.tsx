import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 printf 与 fputc 的关系
const FLOW = [
  { no: 1, title: "你调用 printf", desc: "printf(\"count = %d\", n)", color: COLORS.accent },
  { no: 2, title: "printf 逐字符调用 fputc", desc: "格式化完成后，一个字符一个字符往外送", color: COLORS.primary },
  { no: 3, title: "fputc 决定送到哪里", desc: "电脑上默认送屏幕；单片机上没人实现它", color: COLORS.orange },
  { no: 4, title: "我们重写 fputc → 走串口", desc: "重定向完成，printf 从此说串口的话", color: COLORS.green },
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="printf 重定向原理">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 原理"
          title="printf 的输出由 fputc 决定"
          sub="重定向 = 自己实现这个底层出口"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            {FLOW.map((f, i) => (
              <StepRow
                key={f.no}
                no={f.no}
                title={f.title}
                desc={f.desc}
                color={f.color}
                frame={frame}
                start={24 + i * 18}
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
                padding: "22px 26px",
                fontFamily: "monospace",
                fontSize: 26,
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: COLORS.muted }}>// 电脑上</span>
              <br />
              printf → fputc → <span style={{ color: COLORS.text }}>屏幕</span>
              <br />
              <br />
              <span style={{ color: COLORS.muted }}>// 单片机上（重定向后）</span>
              <br />
              printf → fputc →{" "}
              <span style={{ color: COLORS.green, fontWeight: 800 }}>USART1 → 电脑</span>
            </div>

            <div style={{ ...fadeSlideUp(frame, 96), marginTop: 26 }}>
              <Note color={COLORS.accent} frame={frame} start={96}>
                这个思想叫<span style={{ fontWeight: 700 }}>依赖底层出口</span>：上层 printf 不变，换个出口就能去任何地方
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
