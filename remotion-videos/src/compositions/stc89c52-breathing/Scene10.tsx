import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s10 编译下载与观察
const STEPS = [
  { no: 1, title: "在 PlatformIO 里点编译", desc: "或 Keil 编译，确认 0 Error 并生成 HEX" },
  { no: 2, title: "用 STC-ISP 下载", desc: "选对芯片与串口号，先点下载再按复位键" },
  { no: 3, title: "观察亮度变化", desc: "应平滑渐变，看不出跳变，也看不出闪烁" },
  { no: 4, title: "数一个呼吸周期", desc: "约 4 秒完成一轮 暗 → 最亮 → 暗" },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(3, Math.floor((frame - 24) / 56));
  return (
    <Frame label="下载验证">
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
          index="09 / 下载看效果"
          title="编译下载，观察亮度"
          sub="平滑是标准，闪烁就是错"
          startFrame={frame}
        />

        <div style={{ marginTop: 42, display: "flex", flexDirection: "column", gap: 22, flex: 1 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.orange}
              frame={frame}
              start={24 + i * 14}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          <Note color={COLORS.orange} frame={frame} start={110}>
            效果对照：<span style={{ fontWeight: 700 }}>平滑渐变 = 正确</span>；有明暗跳变或闪烁 = 频率太低或 duty 步进太大
          </Note>
        </div>
      </div>
    </Frame>
  );
};
