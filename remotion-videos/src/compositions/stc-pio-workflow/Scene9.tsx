import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 串口监视器
const CODE = `#include <stdio.h>

void main()
{
    // 需要先初始化串口（下一讲详讲）
    printf("System Ready\\r\\n");
    printf("Count = %d\\r\\n", 123);
    while (1) { }
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="串口监视器">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 调试利器"
          title="串口监视器：让程序开口说话"
          sub="点底部插头图标即可打开"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 42 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 760 }}>
            <CodeBlock code={CODE} title="main.c（示例）" lang="C51" />
            <div
              style={{
                marginTop: 22,
                background: COLORS.codeBg,
                border: "1px solid #1e2d4d",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <div style={{ background: COLORS.panel, padding: "10px 18px", color: COLORS.muted, fontSize: 18 }}>
                Serial Monitor · 9600 baud
              </div>
              <div style={{ padding: "16px 18px", fontFamily: "monospace", fontSize: 22, color: "#9cdcfe", lineHeight: 1.7 }}>
                System Ready
                <br />
                Count = 123
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26, paddingTop: 4 }}>
            <div style={{ ...fadeSlideUp(frame, 44) }}>
              <Bullet text="printf 的内容会实时显示在监视器里" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 62) }}>
              <Bullet text="调试时把关键变量打出来，比盯着灯猜快得多" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 80) }}>
              <Bullet text="波特率必须和 monitor_speed 一致" color={COLORS.accent} size={28} />
            </div>
            <div style={{ ...fadeSlideUp(frame, 98) }}>
              <Bullet text="下载时会占用串口，先关监视器再烧写" color={COLORS.accent} size={28} />
            </div>

            <div style={{ ...fadeSlideUp(frame, 124), marginTop: 4 }}>
              <Note frame={frame} start={124}>
                这是下一讲串口通信的必备工具，先认识它的位置
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
