import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s11 主循环：改 CCR 实现呼吸
const CODE = `/* USER CODE BEGIN 1 */
uint16_t duty = 0;
int8_t   dir  = 1;
/* USER CODE END 1 */

while (1)
{
  /* USER CODE BEGIN 3 */
  __HAL_TIM_SET_COMPARE(&htim3, TIM_CHANNEL_1, duty);
  HAL_Delay(2);

  if (dir > 0) {
    if (duty >= 999) dir = -1;
    else             duty++;
  } else {
    if (duty == 0)   dir = 1;
    else             duty--;
  }
  /* USER CODE END 3 */
}`;

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  // duty 动画：0→999→0，每帧走 8
  const cycle = 2000;
  const p = (frame * 8) % cycle;
  const duty = p < 1000 ? p : 2000 - p;
  const dirUp = p < 1000;
  return (
    <Frame label="呼吸算法">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 代码"
          title="主循环里只改一个数"
          sub="duty 记录亮度，dir 记录方向"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 40, marginTop: 30 }}>
          <div style={{ width: 820 }}>
            <div style={{ ...fadeSlideUp(frame, 22) }}>
              <CodeBlock code={CODE} title="while(1) 主循环" lang="HAL C" fontSize={18} lineHeight={1.36} />
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {[
              { k: "duty", v: "当前 CCR 值，0 ~ 999", c: COLORS.accent },
              { k: "dir", v: "+1 变亮，-1 变暗", c: COLORS.orange },
              { k: "HAL_Delay(2)", v: "每步停 2 毫秒", c: COLORS.green },
            ].map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 38 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "14px 22px",
                  marginBottom: 14,
                }}
              >
                <div style={{ color: r.c, fontSize: 26, fontWeight: 700, fontFamily: MONO }}>{r.k}</div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 4 }}>{r.v}</div>
              </div>
            ))}

            {/* 实时 duty 条 */}
            <div
              style={{
                ...fadeSlideUp(frame, 90),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 22px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ color: COLORS.muted, fontSize: 22 }}>duty 实时值</span>
                <span style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>
                  {duty}
                </span>
              </div>
              <div
                style={{
                  height: 18,
                  borderRadius: 9,
                  background: COLORS.card,
                  marginTop: 10,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${(duty / 999) * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.orange})`,
                  }}
                />
              </div>
              <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 10 }}>
                dir = {dirUp ? "+1（正在变亮）" : "-1（正在变暗）"}
              </div>
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 118), marginTop: 18 }}>
          <Note color={COLORS.accent} frame={frame} start={118}>
            注意边界用 <span style={{ fontFamily: MONO }}>&gt;= 999</span> 而不是{" "}
            <span style={{ fontFamily: MONO }}>== 999</span>，即使步长改大也不会越界
          </Note>
        </div>
      </div>
    </Frame>
  );
};
