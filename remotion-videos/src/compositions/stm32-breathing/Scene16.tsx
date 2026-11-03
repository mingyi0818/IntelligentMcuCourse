import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s16 小结与下一讲
const SUMMARY: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "理解三个寄存器", desc: "CNT 一直在跑，ARR 定周期，CCR 定亮度" },
  { no: 2, title: "算出 1kHz 的参数", desc: "PSC = 83，ARR = 999，时钟 84MHz 是前提" },
  { no: 3, title: "用 CubeMX 配 TIM3", desc: "通道一映射到 PA6，两行代码启动输出" },
  { no: 4, title: "写出呼吸效果", desc: "duty 加减配合方向变量，约四秒一轮" },
];

export const Scene16: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="15 / 小结"
          title="这一讲我们做了四件事"
          sub="硬件 PWM 是调速、调光、控温的共同基础"
          startFrame={frame}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
            marginTop: 30,
          }}
        >
          {SUMMARY.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              frame={frame}
              start={26 + i * 18}
              color={COLORS.accent}
            />
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 104), marginTop: 28 }}>
          <Note color={COLORS.green} frame={frame} start={104}>
            同一套机制换个负载就是新应用：接电机就是调速，接舵机就是转角，接加热丝就是控温
          </Note>
        </div>

        {/* 下一讲 */}
        <div
          style={{
            ...fadeSlideUp(frame, 130),
            marginTop: 30,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              background: `${COLORS.orange}22`,
              border: `1px solid ${COLORS.orange}`,
              borderRadius: 8,
              padding: "6px 16px",
              color: COLORS.orange,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            下一讲
          </div>
          <div>
            <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700 }}>
              外部中断 EXTI：用中断方式响应按键
            </div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
              从查询式按键升级到事件驱动，PA15 按键配合 HAL 回调
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
