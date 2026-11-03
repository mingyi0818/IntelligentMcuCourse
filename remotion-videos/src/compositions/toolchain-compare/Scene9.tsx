import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s9 CubeIDE 什么时候用
const CASES = [
  { t: "快速验证想法", d: "配置到烧录一气呵成，十分钟出第一个点灯", c: COLORS.accent },
  { t: "免安装烦恼", d: "一个安装包搞定，实验室机房批量部署省事", c: COLORS.green },
  { t: "官方例程多", d: "ST 的很多例程直接以 CubeIDE 工程提供", c: COLORS.orange },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="CubeIDE 定位">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 选型"
          title="STM32CubeIDE：留作自助探索"
          sub="课程会介绍，实验不强制使用"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 30, marginTop: 40 }}>
          {CASES.map((c, i) => (
            <div
              key={c.t}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${c.c}`,
                borderRadius: 14,
                padding: "26px 28px",
              }}
            >
              <div style={{ color: c.c, fontSize: 30, fontWeight: 800 }}>{c.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 25, marginTop: 14, lineHeight: 1.6 }}>
                {c.d}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 36 }}>
          <Note color={COLORS.accent} frame={frame} start={96}>
            建议路径：<span style={{ fontWeight: 700 }}>先用 MDK 跟完基础实验，再玩 CubeIDE 和 CMake</span>，顺序反了容易被工具卡住
          </Note>
        </div>
      </div>
    </Frame>
  );
};
