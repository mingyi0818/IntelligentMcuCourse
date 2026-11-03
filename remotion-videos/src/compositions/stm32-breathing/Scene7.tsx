import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 预分频 PSC：84MHz → 1MHz
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const psc = 83;
  return (
    <Frame label="预分频器 PSC">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 算频率"
          title="第二步：用 PSC 把时钟降下来"
          sub="84MHz 太快，先分频到 1MHz，方便后面算时间"
          startFrame={frame}
        />

        {/* 公式 */}
        <div
          style={{
            ...fadeSlideUp(frame, 22),
            marginTop: 34,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "26px 32px",
            fontFamily: MONO,
            fontSize: 38,
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <span style={{ color: COLORS.muted }}>计数频率 =</span>
          <span style={{ color: COLORS.orange, fontWeight: 700 }}>84 MHz</span>
          <span style={{ color: COLORS.muted }}>/ (</span>
          <span style={{ color: COLORS.accent, fontWeight: 700 }}>PSC</span>
          <span style={{ color: COLORS.muted }}>+ 1) = 84 / (83 + 1) =</span>
          <span style={{ color: COLORS.green, fontWeight: 800 }}>1 MHz</span>
        </div>

        {/* 分频示意 */}
        <div
          style={{
            ...fadeSlideUp(frame, 46),
            marginTop: 30,
            background: COLORS.card,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "22px 28px",
          }}
        >
          <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 14 }}>
            每 84 个定时器时钟，计数器才加一
          </div>
          <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 78 }}>
            {Array.from({ length: 42 }).map((_, i) => {
              const head = i === 41;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: head ? 66 : 26,
                    background: head ? COLORS.accent : COLORS.cardLine,
                    borderRadius: 3,
                  }}
                />
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
            <div style={{ color: COLORS.muted, fontSize: 22 }}>84MHz 时钟脉冲</div>
            <div style={{ color: COLORS.accent, fontSize: 22 }}>CNT +1</div>
          </div>
        </div>

        {/* 结果 */}
        <div style={{ display: "flex", gap: 26, marginTop: 30 }}>
          <div
            style={{
              ...fadeSlideUp(frame, 74),
              flex: 1,
              background: `${COLORS.green}14`,
              border: `1px solid ${COLORS.green}55`,
              borderRadius: 14,
              padding: "22px 26px",
              textAlign: "center",
            }}
          >
            <div style={{ color: COLORS.muted, fontSize: 24 }}>计数频率</div>
            <div style={{ color: COLORS.green, fontSize: 52, fontWeight: 800, fontFamily: MONO, marginTop: 6 }}>
              1 MHz
            </div>
            <div style={{ color: COLORS.text, fontSize: 24, marginTop: 6 }}>每 1 微秒加一</div>
          </div>
          <div
            style={{
              ...fadeSlideUp(frame, 94),
              flex: 1,
              background: COLORS.card,
              border: `1px solid ${COLORS.cardLine}`,
              borderRadius: 14,
              padding: "22px 26px",
              textAlign: "center",
            }}
          >
            <div style={{ color: COLORS.muted, fontSize: 24 }}>PSC 写入值</div>
            <div style={{ color: COLORS.accent, fontSize: 52, fontWeight: 800, fontFamily: MONO, marginTop: 6 }}>
              {psc}
            </div>
            <div style={{ color: COLORS.text, fontSize: 24, marginTop: 6 }}>寄存器里写的是 83</div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 26 }}>
          <Note color={COLORS.yellow} frame={frame} start={116}>
            注意是 <span style={{ fontFamily: MONO }}>PSC + 1</span> 参与运算，想分频 84 倍就要填 83，初学者经常在这里差一
          </Note>
        </div>
      </div>
    </Frame>
  );
};
