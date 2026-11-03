import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 中断函数写法
const CODE = `void Timer0_ISR(void) interrupt 1
{
    TH0 = 0x4B;     // 必须重装初值
    TL0 = 0xFD;

    // 这里写你要做的事
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="中断函数">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 固定写法"
          title="中断服务函数的语法"
          sub="interrupt 关键字加编号，写错就进不来"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 44 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 820 }}>
            <CodeBlock code={CODE} title="Timer0_ISR()" lang="C51" fontSize={24} lineHeight={1.7} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 }}>
            <div style={{ ...fadeSlideUp(frame, 40) }}>
              <Bullet text="函数名随便起，但后面的 interrupt 1 不能改" color={COLORS.yellow} size={27} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 58) }}>
              <Bullet text="编号 1 就是 T0，T1 是 3，串口是 4，外部中断 0 是 0" color={COLORS.yellow} size={27} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 76) }}>
              <Bullet text="中断函数不能有返回值、不能用参数、也不要手动调用它" color={COLORS.yellow} size={27} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 94) }}>
              <Bullet text="进入后立刻重装初值——方式 1 不会自动重装" color={COLORS.yellow} size={27} />
            </div>

            <div style={{ ...fadeSlideUp(frame, 120), marginTop: 4 }}>
              <Note color={COLORS.orange} frame={frame} start={120}>
                中断函数执行时间要尽量短，否则会拖慢主程序甚至丢事件
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
