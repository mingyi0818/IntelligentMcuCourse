import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 引脚复用 / 坐标定位
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="坐标定位">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 为什么能省"
          title="行号 + 列号 = 坐标"
          sub="引脚复用：一根线同时服务四个按键"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 46 }}>
          {/* 独立按键 vs 矩阵 */}
          <div style={{ ...fadeSlideUp(frame, 24), flexShrink: 0, width: 620 }}>
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, padding: "26px 30px" }}>
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 20 }}>引脚占用对比</div>
              {[
                { t: "16 个独立按键", v: "16 根引脚", w: 100, c: COLORS.red },
                { t: "4×4 矩阵键盘", v: "8 根引脚", w: 50, c: COLORS.green },
              ].map((x) => (
                <div key={x.t} style={{ marginBottom: 22 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ color: COLORS.text, fontSize: 25 }}>{x.t}</span>
                    <span style={{ color: x.c, fontSize: 25, fontWeight: 800 }}>{x.v}</span>
                  </div>
                  <div style={{ height: 20, background: COLORS.panel, borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ width: `${x.w}%`, height: "100%", background: x.c, borderRadius: 6 }} />
                  </div>
                </div>
              ))}
              <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 8 }}>
                STC89C52RC 一共只有 32 根 I/O，省一半非常关键
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              "按键的坐标 = 它所在的行 + 所在的列",
              "知道行号和列号，就能唯一确定一个键",
              "问题变成：怎么把行号和列号读出来",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 56 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.orange}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  color: COLORS.text,
                  fontSize: 28,
                  lineHeight: 1.45,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 132), marginTop: 4 }}>
              <Note color={COLORS.orange} frame={frame} start={132}>
                下一步就介绍标准解法：<span style={{ fontWeight: 700 }}>逐行扫描法</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
