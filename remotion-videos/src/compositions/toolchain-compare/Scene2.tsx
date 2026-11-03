import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 已碰过的工具
const USED = [
  { stage: "STC 阶段", tools: "STC-ISP + Keil / STC-ISP + VS Code (PlatformIO)", c: COLORS.orange },
  { stage: "STM32 阶段", tools: "CubeMX 生成工程 + MDK-ARM 编译调试", c: COLORS.accent },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="工具盘点">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 盘点"
          title="到目前为止，我们用过哪些工具"
          sub="是时候理一理它们的关系了"
          startFrame={frame}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 40 }}>
          {USED.map((u, i) => (
            <div
              key={u.stage}
              style={{
                ...fadeSlideUp(frame, 24 + i * 20),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${u.c}`,
                borderRadius: 14,
                padding: "24px 30px",
              }}
            >
              <div style={{ color: u.c, fontSize: 28, fontWeight: 800 }}>{u.stage}</div>
              <div style={{ color: COLORS.text, fontSize: 28, marginTop: 10, fontFamily: "monospace" }}>
                {u.tools}
              </div>
            </div>
          ))}
        </div>

        {/* 汇合示意 */}
        <div
          style={{
            ...fadeSlideUp(frame, 70),
            marginTop: 38,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 26,
          }}
        >
          {["编辑器", "构建系统", "编译器", "下载器", "调试器"].map((t, i) => (
            <React.Fragment key={t}>
              <div
                style={{
                  padding: "14px 28px",
                  borderRadius: 12,
                  background: COLORS.codeBg,
                  border: `1px solid ${COLORS.cardLine}`,
                  color: COLORS.muted,
                  fontSize: 25,
                }}
              >
                {t}
              </div>
              {i < 4 && <div style={{ color: COLORS.cardLine, fontSize: 30 }}>+</div>}
            </React.Fragment>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 104), marginTop: 32 }}>
          <Note color={COLORS.accent} frame={frame} start={104}>
            <span style={{ fontWeight: 700 }}>工具链 = 这些环节的组合方式</span>。不同工具链，只是组合方式不同
          </Note>
        </div>
      </div>
    </Frame>
  );
};
