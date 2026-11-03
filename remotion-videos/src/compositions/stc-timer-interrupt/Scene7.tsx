import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s7 TMOD / TH0 / TL0 配置
const CODE = `void Timer0_Init(void)
{
    TMOD &= 0xF0;    // 保留 T1 设置，清空 T0
    TMOD |= 0x01;    // T0 方式 1：16 位定时器

    TH0 = 0x4B;      // 高 8 位初值
    TL0 = 0xFD;      // 低 8 位初值
}`;

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="配置定时器">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 写配置"
          title="TMOD 与初值寄存器"
          sub="先清后置，别用直接赋值"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 40 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 800 }}>
            <CodeBlock code={CODE} title="Timer0_Init()" lang="C51" fontSize={24} lineHeight={1.65} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26, paddingTop: 6 }}>
            <div style={{ ...fadeSlideUp(frame, 42) }}>
              <Bullet text="TMOD 低四位 = T0，高四位 = T1，改 T0 别动 T1" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 60) }}>
              <Bullet text="不能写 TMOD = 0x01，那样会把 T1 的配置一起清掉" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 78) }}>
              <Bullet text="所以先 &0xF0 清低四位，再 |0x01 置方式 1" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 96) }}>
              <Bullet text="TH0/TL0 必须用前面算出来的 0x4B / 0xFD" color={COLORS.accent} size={28} />
            </div>

            <div style={{ ...fadeSlideUp(frame, 122), marginTop: 4 }}>
              <Note frame={frame} start={122}>
                这是单片机编程里非常典型的一个坑：<span style={{ fontWeight: 700 }}>共享寄存器要用位操作</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
