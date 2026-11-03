import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s10 编译、下载与验证
const STEPS = [
  { no: 1, title: "检查 Output 选项", desc: "确认勾选 Create HEX File" },
  { no: 2, title: "编译工程", desc: "提示 0 Error(s), 0 Warning(s)" },
  { no: 3, title: "打开 STC-ISP 下载", desc: "选对芯片型号与串口号" },
  { no: 4, title: "先点下载，再按复位键", desc: "冷启动进入下载模式" },
  { no: 5, title: "按键实测", desc: "按下灯亮，松手灯灭，操作跟手" },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(4, Math.floor((frame - 20) / 48));

  return (
    <Frame label="编译下载">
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
          index="09 / 把程序烧进板子"
          title="编译、下载与验证"
          sub="流程和上一讲完全一致，重点在最后一步的实测"
          startFrame={frame}
        />

        <div
          style={{
            marginTop: 38,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            flex: 1,
          }}
        >
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.orange}
              frame={frame}
              start={24 + i * 12}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <Note color={COLORS.yellow} frame={frame} start={110}>
            没反应时先查两件事：<span style={{ fontWeight: 700 }}>串口号对不对</span>、
            <span style={{ fontWeight: 700 }}>按键有没有接到 P3.4</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
