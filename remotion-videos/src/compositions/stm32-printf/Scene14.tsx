import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s14 小结与下一讲
const SUMMARY: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "理解串口三根线", desc: "TX / RX / GND，接线必须交叉" },
  { no: 2, title: "配好 USART1", desc: "CubeMX 选异步模式，115200-8-N-1" },
  { no: 3, title: "重定向 printf", desc: "实现 fputc，输出改走串口" },
  { no: 4, title: "建立调试窗口", desc: "变量、传感器数据随时可看" },
];

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="13 / 小结"
          title="这一讲我们做了三件事"
          sub="从此每个实验都有了实时调试窗口"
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
            后面做 ADC、传感器、物联网案例时，<span style={{ fontWeight: 700 }}>先打印再判断</span>会帮你省下大量排错时间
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
              工具链对比：MDK-ARM、CMake 与 STM32CubeIDE
            </div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
              三种方式各适合谁，做项目该怎么选
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
