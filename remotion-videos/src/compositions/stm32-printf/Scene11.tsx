import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 运行现象
const LINES = 8;

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  // 每约 1 秒（30帧×1）滚出一行
  const visible = Math.min(Math.floor(frame / 24) + 1, LINES);
  return (
    <Frame label="运行现象">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 验证"
          title="烧录，复位，看它说话"
          sub="每秒一行，计数值连续增长"
          startFrame={frame}
        />

        <div
          style={{
            ...fadeSlideUp(frame, 22),
            marginTop: 32,
            background: "#000000aa",
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "22px 28px",
            fontFamily: "monospace",
            fontSize: 27,
            lineHeight: 1.75,
            minHeight: 460,
          }}
        >
          <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 10 }}>
            COM3 · 115200-8-N-1 · 已连接
          </div>
          {Array.from({ length: LINES }).map((_, i) => {
            const show = i < visible;
            const latest = i === visible - 1;
            return (
              <div
                key={i}
                style={{
                  opacity: show ? (latest ? 1 : 0.55) : 0,
                  color: latest ? COLORS.green : COLORS.text,
                }}
              >
                {show ? `Hello STM32! count = ${i + 1}` : "."}
                {latest && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 14,
                      height: 28,
                      background: COLORS.green,
                      marginLeft: 8,
                      opacity: interpolate(frame % 30, [0, 15, 30], [1, 0, 1]),
                      verticalAlign: "middle",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ ...fadeSlideUp(frame, 110), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={110}>
            从这一刻起，<span style={{ fontWeight: 700 }}>芯片里的任何变量都能实时查看</span>——这就是有嘴和没嘴的区别
          </Note>
        </div>
      </div>
    </Frame>
  );
};
