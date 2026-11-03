import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 接线注意事项
const TIPS = [
  { n: "1", t: "行列不要接反", d: "接反会导致键值整行或整列错位，看起来像按键坏了", c: COLORS.orange },
  { n: "2", t: "认准四脚轻触开关", d: "同一侧的两个脚内部连通；对角两个脚才是真正的开关两端", c: COLORS.orange },
  { n: "3", t: "读不到值先量通路", d: "万用表打到蜂鸣档，按下键测两端是否导通", c: COLORS.red },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="接线注意">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="11 / 硬件排查"
          title="接线时的三个坑"
          sub="硬件问题靠软件是调不出来的"
          startFrame={frame}
        />

        <div style={{ marginTop: 54, display: "flex", flexDirection: "column", gap: 28, flex: 1 }}>
          {TIPS.map((b, i) => (
            <div
              key={b.n}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                display: "flex",
                alignItems: "center",
                gap: 28,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${b.c}`,
                borderRadius: 14,
                padding: "22px 28px",
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: "50%",
                  background: `${b.c}26`,
                  color: b.c,
                  fontSize: 26,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {b.n}
              </div>
              <div style={{ minWidth: 340, color: COLORS.text, fontSize: 30, fontWeight: 700 }}>{b.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 25, lineHeight: 1.45 }}>{b.d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.green} frame={frame} start={120}>
            一条经验：<span style={{ fontWeight: 700 }}>先用万用表确认硬件，再用示波器或串口确认信号，最后才怀疑代码</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
