import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 三个开关 ET0 / TR0 / EA
const CODE = `    ET0 = 1;    // 允许 T0 中断（门锁）
    TR0 = 1;    // 启动 T0 计数（发动机）
    EA  = 1;    // 开总中断（大门）`;

const SW = [
  { k: "ET0", t: "定时器 0 中断允许", d: "决定 T0 溢出时要不要产生中断请求", c: COLORS.accent },
  { k: "TR0", t: "定时器 0 运行控制", d: "置 1 开始计数，清 0 停止计数", c: COLORS.orange },
  { k: "EA", t: "总中断允许", d: "所有中断的总闸，忘了它什么都进不去", c: COLORS.yellow },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="三个开关">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 打开中断"
          title="ET0、TR0、EA 缺一不可"
          sub="一个都不能少，少一个就毫无反应"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 44 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 720 }}>
            <CodeBlock code={CODE} title="Timer0_Init() 续" lang="C51" fontSize={25} lineHeight={1.8} />
            <div style={{ ...fadeSlideUp(frame, 110), marginTop: 26 }}>
              <Note color={COLORS.yellow} frame={frame} start={110}>
                中断就像进一道门：<span style={{ fontWeight: 700 }}>ET 是门锁，EA 是大门</span>，两个都开才进得去
              </Note>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, paddingTop: 4 }}>
            {SW.map((s, i) => (
              <div
                key={s.k}
                style={{
                  ...fadeSlideUp(frame, 44 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${s.c}`,
                  borderRadius: 14,
                  padding: "20px 26px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ color: s.c, fontSize: 32, fontWeight: 800, fontFamily: "monospace", minWidth: 90 }}>
                    {s.k}
                  </div>
                  <div style={{ color: COLORS.text, fontSize: 28, fontWeight: 700 }}>{s.t}</div>
                </div>
                <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8 }}>{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
};
