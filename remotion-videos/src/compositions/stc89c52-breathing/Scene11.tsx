import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note, Bullet } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 常见问题排查
const BUGS = [
  { n: "1", t: "初值算错了", d: "100µs 对应 0xFFA4，写成别的值频率就不对", c: COLORS.red },
  { n: "2", t: "忘了重装初值", d: "进中断不重装 TH0/TL0，周期会变成 71ms→7Hz，闪得厉害", c: COLORS.red },
  { n: "3", t: "三个开关没全开", d: "ET0、TR0、EA 少一个，中断根本不进，灯一直不亮", c: COLORS.red },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="排错清单">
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
          index="10 / 没效果怎么查"
          title="三个最常见的原因"
          sub="按顺序排查，八九不离十"
          startFrame={frame}
        />

        <div style={{ marginTop: 52, display: "flex", flexDirection: "column", gap: 28, flex: 1 }}>
          {BUGS.map((b, i) => (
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
                  background: "rgba(248,113,113,0.16)",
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
              <div style={{ minWidth: 300, color: COLORS.text, fontSize: 30, fontWeight: 700 }}>{b.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 26, lineHeight: 1.45 }}>{b.d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.green} frame={frame} start={120}>
            调试技巧：把 <span style={{ fontFamily: "monospace" }}>duty</span> 固定成 50 先验证 PWM 是否工作，
            再打开渐变逻辑
          </Note>
        </div>
      </div>
    </Frame>
  );
};
