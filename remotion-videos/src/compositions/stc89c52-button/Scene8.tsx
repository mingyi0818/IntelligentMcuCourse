import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 软件消抖：延时 20ms 再确认
const CODE = `if (KEY == 0)          // ① 第一次读到低电平
{
    DelayMs(20);       // ② 等 20 毫秒，让抖动过去
    if (KEY == 0)      // ③ 再看一次，仍是低电平
    {
        LED1 = 0;      // ④ 确认真的按下了 → 点亮
    }
}`;

const STEPS = [
  { t: "0 ms", d: "读到低电平，先别急着认" },
  { t: "20 ms", d: "延时后复检，抖动已结束" },
  { t: "确认", d: "仍是低电平 → 判定按下" },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const cursor = interpolate(frame, [50, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Frame label="软件消抖">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="07 / 延时确认法"
          title="软件消抖：等 20 毫秒再看一眼"
          sub="抖动最多十几毫秒，20 毫秒后电平已经稳定"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 38 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 880 }}>
            <CodeBlock code={CODE} title="main.c（消抖版）" lang="C51" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {/* 时间线动画 */}
            <div
              style={{
                ...fadeSlideUp(frame, 44),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 16 }}>
                按下瞬间的时间线
              </div>
              <div style={{ position: "relative", height: 12, background: COLORS.panel, borderRadius: 6 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: 12,
                    width: `${cursor * 100}%`,
                    background: COLORS.orange,
                    borderRadius: 6,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${cursor * 100}%`,
                    top: -8,
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: COLORS.orange,
                    transform: "translateX(-50%)",
                    boxShadow: `0 0 22px ${COLORS.orange}`,
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
                {STEPS.map((s, i) => {
                  const on = cursor >= [0.05, 0.62, 0.95][i];
                  return (
                    <div key={s.t} style={{ textAlign: "center", opacity: on ? 1 : 0.3 }}>
                      <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800 }}>{s.t}</div>
                      <div style={{ color: COLORS.muted, fontSize: 19, marginTop: 4, maxWidth: 160 }}>
                        {s.d}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 96) }}>
              <Bullet text="20ms 是经验值：大于抖动、小于人手最快连按间隔" color={COLORS.orange} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 116) }}>
              <Bullet text="延时直接复用前面写好的 DelayMs 函数" color={COLORS.orange} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 136) }}>
              <Bullet text="缺点是这 20ms 里 CPU 在空等——后面可用定时器中断解决" color={COLORS.orange} />
            </div>

            <div style={{ ...fadeSlideUp(frame, 160), marginTop: 4 }}>
              <Note frame={frame} start={160}>
                注意必须<span style={{ fontWeight: 800 }}>复检第二次</span>，只延时不复检等于没消抖
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
