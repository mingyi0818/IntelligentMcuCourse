import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 矩阵键盘结构：4 行 4 列 = 16 键
const Keypad: React.FC<{ highlight?: { r: number; c: number } }> = ({ highlight }) => {
  const SIZE = 78;
  const GAP = 16;
  const W = 4 * SIZE + 3 * GAP;
  const H = 4 * SIZE + 3 * GAP;
  return (
    <div style={{ position: "relative", width: W + 60, height: H + 60 }}>
      {/* 行线 */}
      {[0, 1, 2, 3].map((r) => (
        <div
          key={`hr${r}`}
          style={{
            position: "absolute",
            top: 30 + r * (SIZE + GAP) + SIZE / 2 - 1,
            left: 0,
            width: W + 60,
            height: 3,
            background: COLORS.accent,
            opacity: 0.45,
          }}
        />
      ))}
      {/* 列线 */}
      {[0, 1, 2, 3].map((c) => (
        <div
          key={`vc${c}`}
          style={{
            position: "absolute",
            left: 30 + c * (SIZE + GAP) + SIZE / 2 - 1,
            top: 0,
            height: H + 60,
            width: 3,
            background: COLORS.orange,
            opacity: 0.45,
          }}
        />
      ))}
      {/* 按键 */}
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const on = highlight && highlight.r === r && highlight.c === c;
          return (
            <div
              key={`k${r}${c}`}
              style={{
                position: "absolute",
                left: 30 + c * (SIZE + GAP),
                top: 30 + r * (SIZE + GAP),
                width: SIZE,
                height: SIZE,
                borderRadius: 12,
                background: on ? COLORS.accent : COLORS.card,
                border: `2px solid ${on ? COLORS.accent : COLORS.cardLine}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: on ? "#08131f" : COLORS.text,
                fontSize: 30,
                fontWeight: 700,
                boxShadow: on ? `0 0 26px ${COLORS.accent}` : undefined,
              }}
            >
              K{r * 4 + c + 1}
            </div>
          );
        })
      )}
      {/* 行标注 */}
      {["行0", "行1", "行2", "行3"].map((t, r) => (
        <div
          key={t}
          style={{
            position: "absolute",
            left: -6,
            top: 30 + r * (SIZE + GAP) + SIZE / 2 - 30,
            color: COLORS.accent,
            fontSize: 20,
            fontFamily: "monospace",
            transform: "rotate(-90deg)",
            transformOrigin: "center",
          }}
        >
          {t}
        </div>
      ))}
      {/* 顶部列标注 */}
      {["列0", "列1", "列2", "列3"].map((t, c) => (
        <div
          key={t}
          style={{
            position: "absolute",
            left: 30 + c * (SIZE + GAP) + SIZE / 2 - 22,
            top: 2,
            color: COLORS.orange,
            fontSize: 20,
          }}
        >
          {t}
        </div>
      ))}
    </div>
  );
};

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="键盘结构">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 结构"
          title="4 行 × 4 列 = 16 个键"
          sub="只用 8 根引脚就接满 16 个按键"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 60, marginTop: 26, alignItems: "center" }}>
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0 }}>
            <Keypad />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 26 }}>
            {[
              "4 根行线（图中蓝色）横穿每一行",
              "4 根列线（图中橙色）纵穿每一列",
              "每个按键跨接在一条行线和一条列线的交点",
              "8 根引脚 × 复用 → 覆盖 16 个按键",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  color: COLORS.text,
                  fontSize: 28,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 130) }}>
              <Note color={COLORS.accent} frame={frame} start={130}>
                省引脚的代价：必须用<span style={{ fontWeight: 700 }}>扫描</span>才能定位按键，不能像独立按键那样直接读
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
