import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s8 编译与下载
const STEPS = [
  { no: 1, title: "点底部状态栏的对勾图标", desc: "执行 Build，终端会打印编译全过程" },
  { no: 2, title: "看到 SUCCESS 与占用空间", desc: "RAM / Flash 的占用率一并打印出来" },
  { no: 3, title: "打开 STC-ISP，选好串口号", desc: "芯片型号选 STC89C52RC" },
  { no: 4, title: "导入 .pio 目录下的 firmware.hex", desc: "路径：.pio/build/stc89c52rc/" },
  { no: 5, title: "先点下载，再按板子复位键", desc: "冷启动进入 ISP 下载模式" },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(4, Math.floor((frame - 24) / 52));
  return (
    <Frame label="编译下载">
      <div
        style={{
          padding: `50px ${AVATAR.safeRight}px 36px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="07 / 编译与烧写"
          title="两个图标搞定编译和下载"
          sub="最后一步仍然交给 STC-ISP"
          startFrame={frame}
        />

        <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.accent}
              frame={frame}
              start={24 + i * 12}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 18 }}>
          <Note color={COLORS.yellow} frame={frame} start={110}>
            编译报错先看终端第一行错误，<span style={{ fontWeight: 700 }}>后面的错误往往是它引起的连锁反应</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
