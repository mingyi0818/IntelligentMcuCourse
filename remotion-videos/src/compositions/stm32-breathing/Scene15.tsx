import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s15 与 STC 软件 PWM 对比
const ROWS: { k: string; stc: string; stm: string }[] = [
  { k: "中断次数", stc: "每翻转一次进一次", stm: "一次都不进" },
  { k: "CPU 占用", stc: "占用大量时间", stm: "几乎不占用" },
  { k: "波形精度", stc: "受中断抖动影响", stm: "由时钟硬件保证" },
  { k: "引脚自由度", stc: "任意 IO 都可以", stm: "只能用定时器通道" },
  { k: "实现难度", stc: "要自己写翻转逻辑", stm: "配参数 + 改 CCR" },
  { k: "最高频率", stc: "受中断频率限制", stm: "可达兆赫兹级别" },
];

export const Scene15: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="两种 PWM 对比">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="14 / 对比"
          title="硬件 PWM 与软件 PWM"
          sub="左边是 STC89C52RC 的做法，右边是 STM32 的做法"
          startFrame={frame}
        />

        <div style={{ marginTop: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "340px 1fr 1fr", gap: 14, marginBottom: 14 }}>
            <div />
            <div
              style={{
                ...fadeSlideUp(frame, 22),
                textAlign: "center",
                color: COLORS.orange,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              STC89C52RC 软件 PWM
            </div>
            <div
              style={{
                ...fadeSlideUp(frame, 22),
                textAlign: "center",
                color: COLORS.accent,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              STM32F407 硬件 PWM
            </div>
          </div>

          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 32 + i * 14),
                display: "grid",
                gridTemplateColumns: "340px 1fr 1fr",
                gap: 14,
                alignItems: "center",
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "16px 22px",
                marginBottom: 12,
              }}
            >
              <div style={{ color: COLORS.text, fontSize: 26, fontWeight: 700 }}>{r.k}</div>
              <div style={{ color: COLORS.muted, fontSize: 25, textAlign: "center" }}>{r.stc}</div>
              <div style={{ color: COLORS.accent, fontSize: 25, textAlign: "center" }}>{r.stm}</div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 118), marginTop: 26 }}>
          <Note color={COLORS.yellow} frame={frame} start={118}>
            硬件 PWM 唯一的代价是<span style={{ fontWeight: 700 }}>引脚被限定在定时器通道上</span>；真正做产品时，画板阶段就要把通道引脚留出来
          </Note>
        </div>
      </div>
    </Frame>
  );
};
