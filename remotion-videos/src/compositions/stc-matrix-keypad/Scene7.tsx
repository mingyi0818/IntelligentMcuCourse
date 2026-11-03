import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 线反转法
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="另一种解法">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 进阶技巧"
          title="线反转法：一次读出行和列"
          sub="行列身份交换，把两次读数拼起来"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 44 }}>
          {[
            {
              n: "第 1 次",
              d: "行线输出全 0，列线输入",
              r: "读列线 → 0b1011",
              h: "得到列的位置",
              c: COLORS.accent,
            },
            {
              n: "第 2 次",
              d: "列线输出全 0，行线输入",
              r: "读行线 → 0b1101",
              h: "得到行的位置",
              c: COLORS.orange,
            },
          ].map((s, i) => (
            <div
              key={s.n}
              style={{
                ...fadeSlideUp(frame, 26 + i * 22),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${s.c}`,
                borderRadius: 16,
                padding: "26px 30px",
              }}
            >
              <div style={{ color: s.c, fontSize: 26, fontWeight: 800, marginBottom: 16 }}>{s.n}</div>
              <div style={{ color: COLORS.text, fontSize: 26, marginBottom: 14 }}>{s.d}</div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 30,
                  fontWeight: 800,
                  color: s.c,
                  background: COLORS.codeBg,
                  borderRadius: 10,
                  padding: "14px 18px",
                  marginBottom: 14,
                }}
              >
                {s.r}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24 }}>{s.h}</div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 36 }}>
          <Note color={COLORS.green} frame={frame} start={96}>
            两次读数拼起来（高四位行、低四位列）即得键码——
            <span style={{ fontWeight: 700 }}>代码更短，但要求引脚可以双向切换</span>
          </Note>
        </div>

        <div style={{ ...fadeSlideUp(frame, 128), marginTop: 24, color: COLORS.muted, fontSize: 25, lineHeight: 1.6 }}>
          对比：逐行扫描要读四次，线反转法只读两次。两种方法课程都要掌握，实验报告里可以对比耗时
        </div>
      </div>
    </Frame>
  );
};
