import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 中断服务函数代码
const CODE = `void Timer0_ISR(void) interrupt 1
{
    TH0 = 0xFF;              // ① 重装初值
    TL0 = 0xA4;

    if (pwm_cnt < duty)      // ② 比较决定亮灭
        LED1 = 0;            //    低电平点亮
    else
        LED1 = 1;

    if (++pwm_cnt >= 100)    // ③ 周期归零
        pwm_cnt = 0;

    if (++step_tick >= 200)  // ④ 20ms 调整一次
    {
        step_tick = 0;
        duty += dir;
        if (duty >= 100) { duty = 100; dir = -1; }
        if (duty <=   0) { duty =   0; dir =  1; }
    }
}`;

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="中断代码">
      <div style={{ padding: `48px ${AVATAR.safeRight}px 34px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 写代码"
          title="中断里做四件事"
          sub="重装初值 → 比较输出 → 计数归零 → 调整占空比"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 46, marginTop: 22 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 860 }}>
            <CodeBlock code={CODE} title="Timer0_ISR()" lang="C51" fontSize={18} lineHeight={1.4} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, paddingTop: 2 }}>
            {[
              { n: "①", t: "重装初值", d: "方式 1 不会自动重装，落一步全盘皆错" },
              { n: "②", t: "比较输出", d: "pwm_cnt < duty 就点亮，否则熄灭" },
              { n: "③", t: "计数归零", d: "数到 100 归零，构成 100Hz 的周期" },
              { n: "④", t: "调整占空比", d: "每 200 次中断（20ms）动一次 duty" },
            ].map((s, i) => (
              <div
                key={s.n}
                style={{
                  ...fadeSlideUp(frame, 44 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.orange}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800 }}>{s.n}</span>
                  <span style={{ color: COLORS.text, fontSize: 26, fontWeight: 700 }}>{s.t}</span>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 4 }}>{s.d}</div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 128), marginTop: 2 }}>
              <Note color={COLORS.red} frame={frame} start={128}>
                中断里<span style={{ fontWeight: 700 }}>不要用浮点和长循环</span>，否则会拖慢响应
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
