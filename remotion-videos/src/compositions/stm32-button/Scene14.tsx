import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s14 小结与下一讲
const SUMMARY: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "理解 EXTI 与引脚映射", desc: "线号 = 引脚号，同号线只能选一个端口" },
  { no: 2, title: "配好触发沿与 NVIC", desc: "接 GND 的按键用下降沿 + 上拉，勾选使能" },
  { no: 3, title: "在回调里写业务", desc: "HAL 通用函数清标志，我们只写 Callback" },
  { no: 4, title: "消抖与标志位写法", desc: "电容或时间戳消抖，中断置标志主循环处理" },
];

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="13 / 小结"
          title="这一讲我们做了三件事"
          sub="中断是嵌入式实时性的地基"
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
            学完中断，「查询式」的思路就可以退休了——后面的串口接收、定时采集、传感器读取全部走中断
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
              串口通信：把数据打印到电脑
            </div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
              USART 配置、printf 重定向，调试从此有了窗口
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
