import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 HAL_Delay 依赖 SysTick
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="延时函数">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 关于延时"
          title="HAL_Delay 从哪来"
          sub="它依赖 SysTick 定时器，配置错了就会卡死"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 50 }}>
          <div style={{ flexShrink: 0, width: 760 }}>
            <div style={{ ...fadeSlideUp(frame, 24), background: COLORS.card, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, padding: "26px 30px" }}>
              <div style={{ fontFamily: "monospace", fontSize: 23, color: "#cfe3ff", lineHeight: 2 }}>
                HAL_Init();
                <br />
                &nbsp;&nbsp;↓ 内部调用
                <br />
                HAL_InitTick(TICK_INT_PRIORITY);
                <br />
                &nbsp;&nbsp;↓ 配置
                <br />
                SysTick 每 1ms 产生一次中断
                <br />
                &nbsp;&nbsp;↓
                <br />
                HAL_Delay(n) 等 n 次中断
              </div>
              <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 18 }}>
                所以 HAL_Delay 的单位是毫秒，且必须在 HAL_Init 之后才能用
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "如果卡死在 HAL_Delay 里，先查时钟和 SysTick 中断优先级",
              "在中断服务函数里调用 HAL_Delay 会死锁，绝不要这样写",
              "需要精确计时请用定时器，而不是 HAL_Delay",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 62 + i * 20) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${i === 1 ? COLORS.red : COLORS.yellow}`,
                    borderRadius: 12,
                    padding: "17px 22px",
                    color: COLORS.text,
                    fontSize: 25,
                    lineHeight: 1.5,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 146), marginTop: 6 }}>
              <Note frame={frame} start={146}>
                对比 STC 的 DelayMs：一个靠<span style={{ fontWeight: 700 }}>空转</span>，一个靠
                <span style={{ fontWeight: 700 }}>系统滴答中断</span>——后者让 CPU 在等待时还能处理中断
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
