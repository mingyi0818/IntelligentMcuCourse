import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 两条路线取舍
const SCENARIOS = [
  { t: "只想快速跑通实验", pick: "STC-ISP + Keil", why: "装好即用，课上演示都用它", c: COLORS.muted },
  { t: "长期写单片机项目", pick: "PlatformIO", why: "补全强、库管理自动、可进 Git", c: COLORS.accent },
  { t: "同时维护 STM32 工程", pick: "PlatformIO", why: "一个 IDE 管多个平台与芯片", c: COLORS.accent },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="取舍建议">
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
          index="09 / 怎么选"
          title="按你的场景来选"
          sub="两条路线都保留，不必二选一"
          startFrame={frame}
        />

        <div style={{ marginTop: 76, display: "flex", flexDirection: "column", gap: 30, flex: 1 }}>
          {SCENARIOS.map((s, i) => (
            <div
              key={s.t}
              style={{
                ...fadeSlideUp(frame, 26 + i * 18),
                display: "flex",
                alignItems: "center",
                gap: 28,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${s.c}`,
                borderRadius: 14,
                padding: "20px 26px",
              }}
            >
              <div style={{ width: 340, color: COLORS.text, fontSize: 28 }}>{s.t}</div>
              <div
                style={{
                  minWidth: 210,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: `2px solid ${s.c}`,
                  color: s.c,
                  fontSize: 24,
                  fontWeight: 800,
                  textAlign: "center",
                }}
              >
                {s.pick}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 25 }}>{s.why}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={110}>
            工程文件是纯文本，可以直接放进 Git 做版本管理——团队协作和实验报告存档都方便
          </Note>
        </div>
      </div>
    </Frame>
  );
};
