import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s4 新建工程
const STEPS = [
  { no: 1, title: "点 PlatformIO 图标 → New Project", desc: "在 VS Code 左侧活动栏找到蚂蚁头图标" },
  { no: 2, title: "工程名填 led_blink", desc: "名字用小写加下划线，别用中文和空格" },
  { no: 3, title: "Board 搜索 STC89C52RC", desc: "选中后 Framework 会自动变成 MCS-51" },
  { no: 4, title: "点 Finish，等待创建完成", desc: "首次会下载 8051 工具链（SDCC）" },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(3, Math.floor((frame - 24) / 60));
  return (
    <Frame label="新建工程">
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
          index="03 / 建工程"
          title="新建一个 PlatformIO 工程"
          sub="选对板子，框架会自动匹配"
          startFrame={frame}
        />

        <div style={{ marginTop: 42, display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.accent}
              frame={frame}
              start={24 + i * 14}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={110}>
            工程里有两个位置要记住：代码写在 <span style={{ color: COLORS.orange }}>src/main.c</span>，配置写在
            <span style={{ color: COLORS.orange }}> platformio.ini</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
