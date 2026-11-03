import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s5 引脚定义：sbit
const CODE = `#include <REG52.H>

sbit KEY  = P3^4;   // 按键：低电平有效
sbit LED1 = P3^5;   // LED1
sbit LED2 = P3^6;   // LED2
sbit LED3 = P3^7;   // LED3

void main()
{
    while (1)
    {
        // 待填写：读取 KEY 的电平
    }
}`;

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="引脚定义">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="04 / 先给引脚起名字"
          title="用 sbit 定义按键和 LED"
          sub="打开上一讲 STC-ISP 导出的 Keil 工程"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 40 }}>
          <div style={{ ...fadeSlideUp(frame, 22), width: 900 }}>
            <CodeBlock code={CODE} title="main.c" lang="C51" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ ...fadeSlideUp(frame, 40) }}>
              <Bullet text="sbit 用来定义特殊功能寄存器的某一位" color={COLORS.orange} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 56) }}>
              <Bullet text="格式：sbit 名字 = P口^位号" color={COLORS.orange} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 72) }}>
              <Bullet text="按「含义」命名，别写 P34 这种名字" color={COLORS.orange} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 88) }}>
              <Bullet text="命名清楚，半年后你自己还看得懂" color={COLORS.orange} />
            </div>

            <div style={{ ...fadeSlideUp(frame, 110), marginTop: 6 }}>
              <Note frame={frame} start={110}>
                P3 口的每一位都可以单独寻址，所以能用 sbit 直接操作
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
