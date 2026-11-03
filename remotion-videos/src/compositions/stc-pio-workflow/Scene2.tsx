import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 为什么换工具：Keil vs PlatformIO 对比
const ROWS = [
  { k: "授权", a: "商业软件，需授权", b: "开源免费" },
  { k: "跨平台", a: "仅 Windows", b: "Win / macOS / Linux" },
  { k: "芯片支持", a: "C51 / ARM 分装", b: "上千种开发板" },
  { k: "库与依赖", a: "手工拷贝", b: "自动下载管理" },
  { k: "代码补全", a: "较弱", b: "VS Code 全功能" },
  { k: "工程管理", a: "二进制工程文件", b: "纯文本，可进 Git" },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="为什么换工具">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 两条路线的差别"
          title="Keil 与 PlatformIO 怎么选"
          sub="功能等价，开发体验差很多"
          startFrame={frame}
        />

        <div style={{ marginTop: 34, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ display: "flex", background: COLORS.panel }}>
            {["对比项", "STC-ISP + Keil", "VS Code + PlatformIO"].map((h, i) => (
              <div
                key={h}
                style={{
                  flex: i === 0 ? 1 : 1.7,
                  padding: "16px 24px",
                  color: i === 2 ? COLORS.accent : COLORS.text,
                  fontSize: 27,
                  fontWeight: 700,
                  borderRight: i < 2 ? `1px solid ${COLORS.cardLine}` : undefined,
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 16 + i * 10),
                display: "flex",
                background: i % 2 ? COLORS.card : "transparent",
                borderTop: `1px solid ${COLORS.cardLine}`,
              }}
            >
              <div style={{ flex: 1, padding: "13px 24px", color: COLORS.muted, fontSize: 25, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.k}
              </div>
              <div style={{ flex: 1.7, padding: "13px 24px", color: COLORS.text, fontSize: 25, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.a}
              </div>
              <div style={{ flex: 1.7, padding: "13px 24px", color: COLORS.accent, fontSize: 25 }}>
                {r.b}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={100}>
            两条路线生成的都是 HEX 文件，最终都靠 STC-ISP 下载——<span style={{ fontWeight: 700 }}>换的只是编辑器与构建系统</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
