import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Card, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 什么是最小系统
const ITEMS: { t: string; d: string; c: string }[] = [
  { t: "电源", d: "给它能量", c: COLORS.orange },
  { t: "时钟", d: "给它节拍", c: COLORS.accent },
  { t: "复位", d: "从干净状态启动", c: COLORS.green },
  { t: "下载口", d: "把程序送进去", c: COLORS.primary },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="什么是最小系统">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 定义"
          title="最小系统 = 最少电路 + 能跑"
          sub="四样东西，缺一个芯片都不动"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 26, marginTop: 44 }}>
          {ITEMS.map((it, i) => (
            <Card key={it.t} frame={frame} index={i} start={26} accent={it.c} style={{ flex: 1 }}>
              <div style={{ color: it.c, fontSize: 34, fontWeight: 800 }}>{it.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 10 }}>{it.d}</div>
            </Card>
          ))}
        </div>

        {/* 拟人比喻 */}
        <div
          style={{
            ...fadeSlideUp(frame, 88),
            marginTop: 44,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          {[
            { t: "电源", d: "吃饱饭" },
            { t: "时钟", d: "心跳节律" },
            { t: "复位", d: "睡醒清空" },
            { t: "下载口", d: "灌输记忆" },
          ].map((x, i) => (
            <React.Fragment key={x.t}>
              <div style={{ textAlign: "center" }}>
                <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700 }}>{x.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6 }}>{x.d}</div>
              </div>
              {i < 3 && <div style={{ color: COLORS.cardLine, fontSize: 30 }}>·</div>}
            </React.Fragment>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 30 }}>
          <Note color={COLORS.accent} frame={frame} start={116}>
            任何开发板，剥掉外设之后剩下的都是这四样——<span style={{ fontWeight: 700 }}>看懂最小系统，就看懂了所有板子</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
