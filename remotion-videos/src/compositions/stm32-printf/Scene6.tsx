import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 CubeMX 配置 USART1
const STEPS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "进入 Connectivity → USART1", desc: "左侧分类树里点开串口一" },
  { no: 2, title: "模式选 Asynchronous", desc: "异步模式，PA9/PA10 自动映射为 TX/RX" },
  { no: 3, title: "波特率改 115200", desc: "其余保持默认：8 位、无校验、1 停止位" },
  { no: 4, title: "生成代码", desc: "右上角 GENERATE CODE" },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="CubeMX 配置串口">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 配置"
          title="CubeMX 四步开串口"
          sub="串口是少数配置项极简的外设"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 36 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {STEPS.map((s, i) => (
              <StepRow
                key={s.no}
                no={s.no}
                title={s.title}
                desc={s.desc}
                frame={frame}
                start={24 + i * 18}
                color={COLORS.accent}
              />
            ))}
          </div>

          <div style={{ width: 560 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 28),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
                fontFamily: "monospace",
                fontSize: 24,
                lineHeight: 1.8,
                color: COLORS.muted,
              }}
            >
              Mode：
              <span style={{ color: COLORS.accent }}>Asynchronous</span>
              <br />
              <br />
              Baud Rate：
              <span style={{ color: COLORS.accent }}>115200</span>
              <br />
              Word Length：
              <span style={{ color: COLORS.text }}>8 Bits</span>
              <br />
              Parity：
              <span style={{ color: COLORS.text }}>None</span>
              <br />
              Stop Bits：
              <span style={{ color: COLORS.text }}>1</span>
              <br />
              <br />
              <span style={{ color: COLORS.green }}>PA9 → USART1_TX ✓</span>
              <br />
              <span style={{ color: COLORS.green }}>PA10 → USART1_RX ✓</span>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
