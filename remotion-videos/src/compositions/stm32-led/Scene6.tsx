import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 GPIO 输出参数
const PARAMS = [
  { k: "GPIO output level", v: "High", d: "上电默认高电平，LED 熄灭", c: COLORS.green },
  { k: "GPIO mode", v: "Output Push Pull", d: "推挽输出，能主动输出高低电平", c: COLORS.accent },
  { k: "GPIO Pull-up/Pull-down", v: "No pull-up and no pull-down", d: "输出模式不需要上下拉", c: COLORS.muted },
  { k: "Maximum output speed", v: "Low", d: "点 LED 用不到高速，Low 够省电", c: COLORS.muted },
  { k: "User Label", v: "LED1", d: "给它起名，生成的宏更好读", c: COLORS.orange },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="输出参数">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="05 / 配参数"
          title="GPIO 输出模式的五个参数"
          sub="每一项都影响最终行为，别乱填"
          startFrame={frame}
        />

        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
          {PARAMS.map((p, i) => (
            <div
              key={p.k}
              style={{
                ...fadeSlideUp(frame, 24 + i * 15),
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${p.c}`,
                borderRadius: 12,
                padding: "15px 24px",
              }}
            >
              <div style={{ minWidth: 330, color: COLORS.muted, fontSize: 24 }}>{p.k}</div>
              <div
                style={{
                  minWidth: 300,
                  color: p.c,
                  fontSize: 25,
                  fontWeight: 700,
                  fontFamily: "monospace",
                }}
              >
                {p.v}
              </div>
              <div style={{ color: COLORS.text, fontSize: 24 }}>{p.d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 30 }}>
          <Note color={COLORS.orange} frame={frame} start={112}>
            把 User Label 填成 <span style={{ fontFamily: "monospace", fontWeight: 700 }}>LED1</span>，
            生成代码后会自动有 <span style={{ fontFamily: "monospace" }}>LED1_Pin</span> 宏，比写 GPIO_PIN_13 清楚
          </Note>
        </div>
      </div>
    </Frame>
  );
};
