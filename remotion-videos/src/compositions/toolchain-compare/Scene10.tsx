import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 场景选型表
const SCENES = [
  { s: "跟着教材做课堂实验", pick: "MDK-ARM", c: COLORS.accent },
  { s: "练现代工程 / 准备实习", pick: "CMake + VS Code", c: COLORS.orange },
  { s: "快速验证一个新想法", pick: "STM32CubeIDE", c: COLORS.green },
  { s: "参加电赛时间紧", pick: "你最熟的那个", c: COLORS.yellow },
  { s: "进入企业做项目", pick: "CMake + CI 居多", c: COLORS.orange },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="场景选型">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 建议"
          title="场景选型表"
          sub="遇到什么情况，用什么工具"
          startFrame={frame}
        />

        <div style={{ marginTop: 36 }}>
          {SCENES.map((r, i) => (
            <div
              key={r.s}
              style={{
                ...fadeSlideUp(frame, 24 + i * 18),
                display: "flex",
                alignItems: "center",
                gap: 28,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "19px 26px",
                marginBottom: 13,
              }}
            >
              <div style={{ flex: 1, color: COLORS.text, fontSize: 27 }}>{r.s}</div>
              <div style={{ color: COLORS.muted, fontSize: 26 }}>→</div>
              <div
                style={{
                  width: 330,
                  textAlign: "center",
                  padding: "10px 0",
                  borderRadius: 10,
                  background: `${r.c}1c`,
                  border: `1px solid ${r.c}`,
                  color: r.c,
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {r.pick}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 122), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={122}>
            工具没有高下之分，<span style={{ fontWeight: 700 }}>合适就是最好</span>；换工具的成本，远小于不敢换工具的代价
          </Note>
        </div>
      </div>
    </Frame>
  );
};
