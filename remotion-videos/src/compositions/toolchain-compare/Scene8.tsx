import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s8 为什么还要学 CMake
const REASONS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "企业项目在用", desc: "服务器上自动构建固件，每天几十次" },
  { no: 2, title: "工程可复现", desc: "脚本描述依赖，换台电脑照样编译" },
  { no: 3, title: "与课程进阶衔接", desc: "写过的构建脚本到企业几乎原样能用" },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="课程主线二">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 选型"
          title="课程为什么还要讲 CMake"
          sub="它是现代嵌入式的通行证"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {REASONS.map((r, i) => (
              <StepRow
                key={r.no}
                no={r.no}
                title={r.title}
                desc={r.desc}
                frame={frame}
                start={24 + i * 20}
                color={COLORS.orange}
              />
            ))}
          </div>

          <div style={{ width: 560 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 30),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
                fontFamily: MONO,
                fontSize: 23,
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: COLORS.muted }}># 企业里典型的一天</span>
              <br />
              <span style={{ color: COLORS.green }}>git push</span>
              <span style={{ color: COLORS.muted }}> → 触发服务器</span>
              <br />
              <span style={{ color: COLORS.accent }}>cmake --build</span>
              <span style={{ color: COLORS.muted }}> → 自动编译</span>
              <br />
              <span style={{ color: COLORS.accent }}>run tests</span>
              <span style={{ color: COLORS.muted }}> → 自动测试</span>
              <br />
              <span style={{ color: COLORS.text }}>→ 出固件包</span>
            </div>

            <div style={{ ...fadeSlideUp(frame, 104), marginTop: 24 }}>
              <Note color={COLORS.orange} frame={frame} start={104}>
                课程里的进阶实验会用 CMake 构建，<span style={{ fontWeight: 700 }}>当作职业预演</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
