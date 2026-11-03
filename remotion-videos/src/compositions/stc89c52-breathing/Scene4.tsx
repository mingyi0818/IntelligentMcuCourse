import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 STC 无硬件 PWM，必须软件模拟
const ROWS = [
  { k: "PWM 模块", a: "无（定时器只能定时/计数）", b: "有专用 TIM 外设" },
  { k: "产生方式", a: "定时器中断里手动翻转 IO", b: "配好寄存器后引脚自动输出" },
  { k: "CPU 占用", a: "较高，每次开关都要进中断", b: "几乎为零" },
  { k: "频率精度", a: "受中断响应时间影响", b: "由硬件分频决定，很准" },
  { k: "引脚限制", a: "任意 IO 都可以", b: "必须查复用表（如 TIM3_CH1 = PA6）" },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="平台差异">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 关键差异"
          title="STC89C52RC 没有硬件 PWM"
          sub="所以这一讲的 PWM 必须用软件模拟"
          startFrame={frame}
        />

        <div style={{ marginTop: 36, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ display: "flex", background: COLORS.panel }}>
            {["对比项", "STC89C52RC（本讲）", "STM32F407（后续）"].map((h, i) => (
              <div
                key={h}
                style={{
                  flex: i === 0 ? 1.1 : 1.8,
                  padding: "18px 24px",
                  color: i === 2 ? COLORS.accent : COLORS.text,
                  fontSize: 27,
                  fontWeight: 700,
                  borderRight: i < 2 ? `1px solid ${COLORS.cardLine}` : undefined,
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 20 + i * 12),
                display: "flex",
                background: i % 2 ? COLORS.card : "transparent",
                borderTop: `1px solid ${COLORS.cardLine}`,
              }}
            >
              <div style={{ flex: 1.1, padding: "15px 24px", color: COLORS.muted, fontSize: 24, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.k}
              </div>
              <div style={{ flex: 1.8, padding: "15px 24px", color: COLORS.orange, fontSize: 24, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.a}
              </div>
              <div style={{ flex: 1.8, padding: "15px 24px", color: COLORS.accent, fontSize: 24 }}>
                {r.b}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <Note color={COLORS.yellow} frame={frame} start={100}>
            别被"没有硬件 PWM"劝退——软件模拟的思路在任何单片机上通用，
            <span style={{ fontWeight: 700 }}>理解了原理再用硬件就是降维打击</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
