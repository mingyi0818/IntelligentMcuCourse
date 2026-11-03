import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s9 CubeMX 配置五步
const STEPS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "找到 TIM3", desc: "左侧 Pinout 视图中 Timers → TIM3" },
  { no: 2, title: "时钟源选内部时钟", desc: "Clock Source = Internal Clock" },
  { no: 3, title: "通道一选 PWM 生成", desc: "Channel1 = PWM Generation CH1，PA6 自动映射" },
  { no: 4, title: "填写参数", desc: "PSC=83，ARR=999，Pulse=0，Mode=PWM mode 1" },
  { no: 5, title: "生成代码", desc: "右上角 GENERATE CODE" },
];

const PARAMS: { k: string; v: string; c: string }[] = [
  { k: "Prescaler (PSC)", v: "83", c: COLORS.accent },
  { k: "Counter Period (ARR)", v: "999", c: COLORS.orange },
  { k: "Pulse (CCR)", v: "0", c: COLORS.green },
  { k: "Mode", v: "PWM mode 1", c: COLORS.text },
  { k: "CH Polarity", v: "High", c: COLORS.text },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="CubeMX 配置">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 配置"
          title="CubeMX 里五步搞定"
          sub="所有配置都交给工具，不手写初始化代码"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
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

          <div style={{ width: 560 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 30),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 14 }}>
                Parameter Settings 参数表
              </div>
              {PARAMS.map((p, i) => (
                <div
                  key={p.k}
                  style={{
                    ...fadeSlideUp(frame, 40 + i * 12),
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 0",
                    borderBottom: i < PARAMS.length - 1 ? `1px solid ${COLORS.cardLine}` : "none",
                  }}
                >
                  <span style={{ color: COLORS.muted, fontSize: 24 }}>{p.k}</span>
                  <span style={{ color: p.c, fontSize: 27, fontWeight: 700, fontFamily: MONO }}>
                    {p.v}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ ...fadeSlideUp(frame, 116), marginTop: 20 }}>
              <Note color={COLORS.yellow} frame={frame} start={116}>
                Pulse 就是 CCR 的初始值，先填 0 让灯全灭，后面由程序慢慢改
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
