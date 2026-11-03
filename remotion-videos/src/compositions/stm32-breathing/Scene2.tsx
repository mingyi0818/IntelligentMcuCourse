import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 为什么要换成硬件 PWM
const ROWS: { k: string; soft: string; hard: string; bad?: boolean }[] = [
  { k: "中断次数", soft: "每秒约 2 万次", hard: "一次都不进", bad: true },
  { k: "CPU 占用", soft: "几乎全被占满", hard: "只改一个数字", bad: true },
  { k: "波形精度", soft: "受中断抖动影响", hard: "由时钟硬件保证" },
  { k: "引脚选择", soft: "任意 IO 都可以", hard: "只能用定时器通道" },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="为什么用硬件PWM">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 动机"
          title="软件 PWM 的代价"
          sub="同样输出 1kHz，两种做法的开销差了一个量级"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 40, marginTop: 30 }}>
          {/* 软件 PWM 的中断流 */}
          <div style={{ width: 620 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 22),
                background: `${COLORS.red}14`,
                border: `1px solid ${COLORS.red}55`,
                borderRadius: 14,
                padding: "18px 22px",
              }}
            >
              <div style={{ color: COLORS.red, fontSize: 27, fontWeight: 700, marginBottom: 12 }}>
                软件 PWM：靠中断翻转
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 96 }}>
                {Array.from({ length: 34 }).map((_, i) => {
                  const on = (i + Math.floor(frame / 6)) % 4 < 2;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: on ? 80 : 30,
                        background: on ? COLORS.red : COLORS.cardLine,
                        borderRadius: 3,
                      }}
                    />
                  );
                })}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 12, lineHeight: 1.5 }}>
                每半个周期进一次中断，1kHz 就要每秒 2000 次；若再细分到 100 级，就是每秒 2 万次
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 46), marginTop: 20 }}>
              <Note color={COLORS.yellow} frame={frame} start={46}>
                中断进出要压栈、出栈、跳转，<span style={{ fontWeight: 700 }}>CPU 时间被大量浪费在重复劳动上</span>
              </Note>
            </div>
          </div>

          {/* 对比表 */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "170px 1fr 1fr",
                gap: 10,
                marginBottom: 12,
              }}
            >
              <div />
              <div style={{ ...fadeSlideUp(frame, 24), color: COLORS.red, fontSize: 24, fontWeight: 700, textAlign: "center" }}>
                软件 PWM
              </div>
              <div style={{ ...fadeSlideUp(frame, 24), color: COLORS.green, fontSize: 24, fontWeight: 700, textAlign: "center" }}>
                硬件 PWM
              </div>
            </div>
            {ROWS.map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 34 + i * 14),
                  display: "grid",
                  gridTemplateColumns: "170px 1fr 1fr",
                  gap: 10,
                  alignItems: "center",
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "16px 18px",
                  marginBottom: 10,
                }}
              >
                <div style={{ color: COLORS.text, fontSize: 25, fontWeight: 700 }}>{r.k}</div>
                <div style={{ color: r.bad ? COLORS.red : COLORS.muted, fontSize: 24, textAlign: "center" }}>
                  {r.soft}
                </div>
                <div style={{ color: COLORS.green, fontSize: 24, textAlign: "center" }}>{r.hard}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
};
