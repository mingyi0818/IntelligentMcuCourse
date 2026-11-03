import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s5 platformio.ini 核心三行
const INI = `[env:stc89c52rc]
platform  = intel_mcs51
board     = stc89c52rc
framework = mcs51`;

const KEYS = [
  { k: "[env:...]", v: "环境名，可自取；多环境就复制这一段" },
  { k: "platform", v: "平台标识，8051 内核统一用 intel_mcs51" },
  { k: "board", v: "开发板标识，决定引脚与时钟默认值" },
  { k: "framework", v: "框架，C51 写 mcs51" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="工程配置">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 核心配置"
          title="platformio.ini 决定怎么编译"
          sub="四行配置，是整个工程的总开关"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 42 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 760 }}>
            <CodeBlock code={INI} title="platformio.ini" lang="INI" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {KEYS.map((x, i) => (
              <div
                key={x.k}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "14px 22px",
                }}
              >
                <div style={{ minWidth: 190, color: COLORS.accent, fontSize: 25, fontWeight: 800 }}>
                  {x.k}
                </div>
                <div style={{ color: COLORS.text, fontSize: 25 }}>{x.v}</div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 120), marginTop: 6 }}>
              <Note frame={frame} start={120}>
                名字容易混：<span style={{ color: COLORS.orange }}>intel_mcs51</span> 是 8051 平台标识，
                <span style={{ color: COLORS.orange }}> mcs51</span> 是框架名，两个都不一样
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
