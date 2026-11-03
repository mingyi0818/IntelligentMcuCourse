import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 实测与对比
const ROWS = [
  { k: "一分钟内偏差", a: "肉眼几乎看不出", b: "随编译优化变化", c: "定时器胜" },
  { k: "主循环状态", a: "完全空闲，可做别的事", b: "被延时卡死", c: "定时器胜" },
  { k: "换晶振需改代码", a: "只需改初值 2 个数", b: "需重调循环次数", c: "定时器胜" },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="对比验证">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 对比"
          title="定时器 vs 软件延时"
          sub="用秒表对照，差距一眼看得出来"
          startFrame={frame}
        />

        <div style={{ marginTop: 50, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ display: "flex", background: COLORS.panel }}>
            {["对比点", "定时器中断", "DelayMs 空转", "结论"].map((h, i) => (
              <div
                key={h}
                style={{
                  flex: i === 0 ? 1 : 1.5,
                  padding: "18px 24px",
                  color: i === 1 ? COLORS.accent : COLORS.text,
                  fontSize: 27,
                  fontWeight: 700,
                  borderRight: i < 3 ? `1px solid ${COLORS.cardLine}` : undefined,
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 24 + i * 20),
                display: "flex",
                background: i % 2 ? COLORS.card : "transparent",
                borderTop: `1px solid ${COLORS.cardLine}`,
              }}
            >
              <div style={{ flex: 1, padding: "20px 24px", color: COLORS.muted, fontSize: 25, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.k}
              </div>
              <div style={{ flex: 1.5, padding: "20px 24px", color: COLORS.accent, fontSize: 25, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.a}
              </div>
              <div style={{ flex: 1.5, padding: "20px 24px", color: COLORS.text, fontSize: 25, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.b}
              </div>
              <div style={{ flex: 1.5, padding: "20px 24px", color: COLORS.green, fontSize: 25, fontWeight: 700 }}>
                {r.c} ✔
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 32 }}>
          <Note color={COLORS.green} frame={frame} start={110}>
            中断驱动的意义：把"时间"这件事从主程序里解耦出来，主循环只关心业务逻辑
          </Note>
        </div>
      </div>
    </Frame>
  );
};
