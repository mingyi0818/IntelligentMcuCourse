import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 消抖：硬件电容 + 软件时间戳
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  // 抖动示意：前段抖动，后段稳定
  const bounce = [1, 0, 1, 1, 0, 1, 0, 0];
  const idx = Math.min(Math.floor(frame / 12), bounce.length - 1);
  const stable = frame > bounce.length * 12 + 30;

  return (
    <Frame label="按键消抖">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 消抖"
          title="一次按下，可能触发好几次中断"
          sub="机械触点闭合瞬间会抖动几毫秒"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          {/* 抖动波形 */}
          <div style={{ width: 760 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 12 }}>
                实际电平：按下瞬间反复跳变
              </div>
              <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 90 }}>
                {bounce.map((b, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: (i <= idx ? b : 1) ? 74 : 22,
                      background:
                        i <= idx && !stable
                          ? b
                            ? COLORS.accent
                            : COLORS.cardLine
                          : stable
                            ? COLORS.cardLine
                            : COLORS.cardLine,
                      borderRadius: 3,
                    }}
                  />
                ))}
                {stable &&
                  Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={`s${i}`}
                      style={{ flex: 1, height: 22, background: COLORS.cardLine, borderRadius: 3 }}
                    />
                  ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                <span style={{ color: COLORS.red, fontSize: 21 }}>抖动区（约 5~10ms）</span>
                <span style={{ color: COLORS.green, fontSize: 21 }}>稳定低电平</span>
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 56), marginTop: 22 }}>
              <Note color={COLORS.red} frame={frame} start={56}>
                不处理的话，LED 可能一次按键翻转两三次，看起来像「失灵」
              </Note>
            </div>
          </div>

          {/* 两种办法 */}
          <div style={{ flex: 1 }}>
            {[
              {
                t: "硬件办法：并联电容",
                d: "按键两端并 0.1µF，抖动被滤平，代价是多一个元件",
                c: COLORS.accent,
                code: "电容 0.1µF",
              },
              {
                t: "软件办法：记录时间戳",
                d: "回调里记下触发时刻，间隔小于 20ms 的触发直接忽略",
                c: COLORS.green,
                code: "now - last < 20ms → 丢弃",
              },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 66 + i * 22),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  marginBottom: 18,
                }}
              >
                <div style={{ color: r.c, fontSize: 27, fontWeight: 700 }}>{r.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8, lineHeight: 1.5 }}>
                  {r.d}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: MONO,
                    fontSize: 22,
                    color: r.c,
                    background: COLORS.codeBg,
                    borderRadius: 8,
                    padding: "8px 14px",
                    display: "inline-block",
                  }}
                >
                  {r.code}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 118) }}>
              <Note color={COLORS.yellow} frame={frame} start={118}>
                千万不要在回调里 HAL_Delay(20) 等抖动过去——那正是纪律第一条禁止的
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
