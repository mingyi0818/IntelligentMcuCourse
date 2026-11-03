import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s2 实验目的
const GOALS = [
  { no: 1, title: "看懂轻触按键的电路接法", desc: "上拉电阻 + 低电平有效" },
  { no: 2, title: "用程序读取引脚电平状态", desc: "sbit 定义 + 直接判断" },
  { no: 3, title: "理解为什么要做消抖", desc: "机械触点弹跳的后果" },
  { no: 4, title: "掌握按键控制灯的写法", desc: "按下 / 松手 边沿检测" },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验目的">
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
          index="01 / 这一讲要达成什么"
          title="实验目的"
          sub="四个目标，是人机交互的第一块基石"
          startFrame={frame}
        />

        <div
          style={{
            marginTop: 44,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            flex: 1,
          }}
        >
          {GOALS.map((g, i) => (
            <StepRow
              key={g.no}
              no={g.no}
              title={g.title}
              desc={g.desc}
              color={COLORS.orange}
              frame={frame}
              start={26 + i * 14}
            />
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note frame={frame} start={100}>
            这是后面做按键菜单、参数设置、中断唤醒的<span style={{ color: COLORS.orange, fontWeight: 700 }}>共同基础</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
