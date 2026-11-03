import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 定时器是什么：加计数到溢出 → 触发中断
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  // 计数器从 0 跑到阈值再溢出，循环演示
  const cyc = (frame % 150) / 150;
  const cnt = Math.round(interpolate(cyc, [0, 0.85, 1], [65500, 65535, 65500]));
  const overflow = cyc > 0.85 && cyc < 0.97;

  return (
    <Frame label="定时器原理">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 它是什么"
          title="定时器就是硬件计数器"
          sub="机器周期加一，溢出就触发中断"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 44 }}>
          {/* 计数器示意 */}
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0, width: 560 }}>
            <div
              style={{
                background: COLORS.card,
                border: `1px solid ${overflow ? COLORS.yellow : COLORS.cardLine}`,
                borderRadius: 16,
                padding: "26px 30px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 14 }}>
                TH0 : TL0 （16 位计数器）
              </div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 62,
                  fontWeight: 800,
                  color: overflow ? COLORS.yellow : COLORS.accent,
                  letterSpacing: 3,
                }}
              >
                {cnt.toString(16).toUpperCase().padStart(4, "0")}
              </div>
              <div style={{ marginTop: 18, height: 14, background: COLORS.panel, borderRadius: 7, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${cyc * 100}%`,
                    background: overflow ? COLORS.yellow : COLORS.accent,
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    padding: "8px 20px",
                    borderRadius: 999,
                    fontSize: 24,
                    fontWeight: 800,
                    color: overflow ? COLORS.yellow : COLORS.muted,
                    border: `2px solid ${overflow ? COLORS.yellow : COLORS.cardLine}`,
                    background: overflow ? "rgba(251,191,36,0.14)" : "transparent",
                    opacity: overflow ? 1 : 0.5,
                  }}
                >
                  TF0 溢出标志置 1
                </div>
                {overflow && (
                  <div style={{ color: COLORS.yellow, fontSize: 26, fontWeight: 700 }}>→ 跳转中断函数</div>
                )}
              </div>
            </div>
          </div>

          {/* 要点 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 10 }}>
            {[
              "51 单片机内部有 T0 与 T1 两个定时器/计数器",
              "本质是一个加一计数器，每来一个机器周期加一",
              "加到 65535 再加一就溢出，硬件自动置位 TF0",
              "开中断后，CPU 会暂停主程序去执行中断函数",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                  color: COLORS.text,
                  fontSize: 27,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 118), marginTop: 6 }}>
              <Note frame={frame} start={118}>
                定时器在<span style={{ fontWeight: 700 }}>后台独立运行</span>，CPU 这段时间可以干别的事
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
