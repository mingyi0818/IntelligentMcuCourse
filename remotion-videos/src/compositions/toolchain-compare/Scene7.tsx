import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 为什么主用 MDK-ARM
const REASONS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "与教材一致", desc: "实验指导书按 MDK 界面编写，按图操作不卡壳" },
  { no: 2, title: "调试直观", desc: "入门阶段「看得到变量」比什么都重要" },
  { no: 3, title: "资料最多", desc: "搜报错信息，几乎都有现成答案" },
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="课程主线一">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 选型"
          title="课程为什么主用 MDK-ARM"
          sub="教学阶段，稳比炫重要"
          startFrame={frame}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 40 }}>
          {REASONS.map((r, i) => (
            <StepRow
              key={r.no}
              no={r.no}
              title={r.title}
              desc={r.desc}
              frame={frame}
              start={24 + i * 20}
              color={COLORS.accent}
            />
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 88),
            marginTop: 36,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "22px 28px",
            fontFamily: "monospace",
            fontSize: 26,
            lineHeight: 1.8,
            color: COLORS.muted,
          }}
        >
          课程实验主线：
          <br />
          <span style={{ color: COLORS.accent }}>CubeMX 生成工程 → MDK-ARM 编译 → ST-Link 下载调试</span>
        </div>
      </div>
    </Frame>
  );
};
