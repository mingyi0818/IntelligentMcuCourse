import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 小结与下一讲
const SUMMARY: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "认清三种工具链", desc: "MDK 全家桶、CMake 命令行、CubeIDE 一条龙" },
  { no: 2, title: "按场景选工具", desc: "教学用 MDK，工程用 CMake，原型用 CubeIDE" },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 小结"
          title="这一讲我们理清了工具选择"
          sub="课程主线：MDK-ARM 做实验，CMake 做进阶"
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

        <div style={{ ...fadeSlideUp(frame, 76), marginTop: 28 }}>
          <Note color={COLORS.green} frame={frame} start={76}>
            把工具当仆人，别当主人——<span style={{ fontWeight: 700 }}>真正要紧的是寄存器、外设和工程思维</span>
          </Note>
        </div>

        {/* 下一讲 */}
        <div
          style={{
            ...fadeSlideUp(frame, 100),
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
              单片机最小系统：一块板子最少需要什么
            </div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
              电源、时钟、复位、下载口，四要素缺一不可
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
