import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s5 新建工程 + 配 PC13
const STEPS = [
  { no: 1, title: "打开 CubeMX，点 New Project", desc: "在搜索框输入 STM32F407ZGTx 并选中" },
  { no: 2, title: "进入引脚配置界面", desc: "在右侧芯片图上操作，或直接用搜索框" },
  { no: 3, title: "搜索框输入 PC13", desc: "左键单击这颗引脚，弹出功能菜单" },
  { no: 4, title: "选择 GPIO_Output", desc: "把 PC13 配置成通用输出引脚" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(3, Math.floor((frame - 24) / 62));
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
          index="04 / 第一步"
          title="新建工程并配置 PC13"
          sub="CubeMX 的核心操作就三步：选芯片、点引脚、配参数"
          startFrame={frame}
        />

        <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.accent}
              frame={frame}
              start={24 + i * 16}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.yellow} frame={frame} start={112}>
            引脚颜色含义：<span style={{ color: COLORS.green, fontWeight: 700 }}>绿色 = 已配置</span>；
            黄色 = 有复用功能未定；灰色 = 未使用
          </Note>
        </div>
      </div>
    </Frame>
  );
};
