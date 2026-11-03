import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";

// s3 环境安装三步
const STEPS = [
  { no: 1, title: "安装 VS Code", desc: "官网 code.visualstudio.com 下载安装包，一路下一步" },
  { no: 2, title: "安装 PlatformIO IDE 扩展", desc: "扩展市场搜索 PlatformIO IDE；首次会自动下载 Python 与工具链，需等几分钟" },
  { no: 3, title: "安装 CH340 串口驱动", desc: "板载 USB 转串口芯片，装好才能在设备管理器看到 COM 口" },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(2, Math.floor((frame - 24) / 70));
  return (
    <Frame label="环境安装">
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
          index="02 / 装环境"
          title="三步装好开发环境"
          sub="全程免费，不需要任何授权"
          startFrame={frame}
        />

        <div style={{ marginTop: 46, display: "flex", flexDirection: "column", gap: 26, flex: 1 }}>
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

        <div style={{ marginTop: 30 }}>
          <Note color={COLORS.yellow} frame={frame} start={130}>
            第二步下载工具链时<span style={{ fontWeight: 700 }}>不要中断</span>，中途关掉会留下不完整的包，最省事的办法是删掉后重装
          </Note>
        </div>
      </div>
    </Frame>
  );
};
