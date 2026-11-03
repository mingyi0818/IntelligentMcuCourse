import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 扫描第一步：行全拉低，读列确定列号
const SIZE = 64;
const GAP = 14;
const Grid: React.FC<{
  rowsLow: number[];
  colsLow: number[];
  label?: string;
}> = ({ rowsLow, colsLow, label }) => (
  <div>
    {label && <div style={{ color: COLORS.muted, fontSize: 21, marginBottom: 12 }}>{label}</div>}
    <div style={{ display: "flex", flexDirection: "column", gap: GAP }}>
      {[0, 1, 2, 3].map((r) => (
        <div key={r} style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 74,
              color: rowsLow.includes(r) ? COLORS.accent : COLORS.muted,
              fontSize: 20,
              fontFamily: "monospace",
            }}
          >
            H{r}={rowsLow.includes(r) ? "0" : "1"}
          </div>
          {[0, 1, 2, 3].map((c) => {
            const active = rowsLow.includes(r) && colsLow.includes(c);
            return (
              <div
                key={c}
                style={{
                  width: SIZE,
                  height: SIZE,
                  borderRadius: 10,
                  background: active ? COLORS.orange : COLORS.card,
                  border: `2px solid ${active ? COLORS.orange : COLORS.cardLine}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: active ? "#0b1120" : COLORS.muted,
                  fontSize: 24,
                  fontWeight: 700,
                }}
              >
                {active ? "0" : "—"}
              </div>
            );
          })}
        </div>
      ))}
      <div style={{ display: "flex", gap: 12, marginLeft: 86, marginTop: 6 }}>
        {[0, 1, 2, 3].map((c) => (
          <div
            key={c}
            style={{
              width: SIZE,
              textAlign: "center",
              color: colsLow.includes(c) ? COLORS.orange : COLORS.muted,
              fontSize: 20,
              fontFamily: "monospace",
            }}
          >
            L{c}={colsLow.includes(c) ? "0" : "1"}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="扫描第一步">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 先定列号"
          title="四行全拉低，读四列"
          sub="哪一列变低，就说明这一列上有键按下"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 34, alignItems: "flex-start" }}>
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0 }}>
            <Grid rowsLow={[0, 1, 2, 3]} colsLow={[2]} label="行全部输出 0，读列线电平" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              "四根行线全部输出低电平（当作驱动）",
              "四根列线设为输入（当作读取）",
              "列线内部有上拉，没按键时读到全 1",
              "如果某根列线读到 0，说明该列上有键按下",
              "本例中读到的列 = 列 2",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.orange}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                  color: COLORS.text,
                  fontSize: 25,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 136) }}>
              <Note color={COLORS.yellow} frame={frame} start={136}>
                列线必须靠<span style={{ fontWeight: 700 }}>上拉或内部上拉</span>保持高电平，否则读出来全是随机的
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
