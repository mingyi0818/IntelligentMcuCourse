import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 逐行扫描确定行号
const SIZE = 56;
const GAP = 12;

const RowScan: React.FC<{ activeRow: number; hitCol: number }> = ({ activeRow, hitCol }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: GAP }}>
    {[0, 1, 2, 3].map((r) => {
      const isDrivenLow = r === activeRow;
      return (
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 66,
              color: isDrivenLow ? COLORS.accent : COLORS.muted,
              fontSize: 19,
              fontFamily: "monospace",
            }}
          >
            H{r}={isDrivenLow ? "0" : "1"}
          </div>
          {[0, 1, 2, 3].map((c) => {
            const key = r === 1 && c === hitCol; // 假设按下的键在第 1 行
            const lit = isDrivenLow && c === hitCol;
            return (
              <div
                key={c}
                style={{
                  width: SIZE,
                  height: SIZE,
                  borderRadius: 9,
                  background: lit ? COLORS.orange : key ? COLORS.card : COLORS.card,
                  border: `2px solid ${lit ? COLORS.orange : key ? COLORS.muted : COLORS.cardLine}`,
                  opacity: key ? 1 : 0.4,
                }}
              />
            );
          })}
          <div
            style={{
              marginLeft: 14,
              color: isDrivenLow ? COLORS.orange : COLORS.muted,
              fontSize: 20,
              fontFamily: "monospace",
            }}
          >
            {isDrivenLow ? "读列 → 检出 0" : "读列 → 全 1"}
          </div>
        </div>
      );
    })}
  </div>
);

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  // 每 40 帧切换一行，逐行扫描
  const activeRow = Math.floor(frame / 40) % 4;

  return (
    <Frame label="扫描第二步">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 再定行号"
          title="一行一行拉低，逐行扫描"
          sub="哪一行拉低时列线变低，键就在那一行"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 40, alignItems: "flex-start" }}>
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0 }}>
            <RowScan activeRow={activeRow} hitCol={2} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 46),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "18px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 12 }}>扫描流程</div>
              <div style={{ fontFamily: "monospace", fontSize: 22, color: "#cfe3ff", lineHeight: 1.9 }}>
                行0 拉低 → 读列 → 无 0
                <br />
                行1 拉低 → 读列 → <span style={{ color: COLORS.orange }}>检出 0（列2）</span>
                <br />
                行2 拉低 → 读列 → 无 0
                <br />
                行3 拉低 → 读列 → 无 0
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 82) }}>
              <Note color={COLORS.accent} frame={frame} start={82}>
                行 1 + 列 2 → 唯一确定：按下的键是 <span style={{ fontWeight: 700 }}>K7</span>（按行优先编号）
              </Note>
            </div>

            <div style={{ ...fadeSlideUp(frame, 110), color: COLORS.muted, fontSize: 24, lineHeight: 1.6 }}>
              完整扫描一次只要几百微秒，人手速度根本感觉不到延迟
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
