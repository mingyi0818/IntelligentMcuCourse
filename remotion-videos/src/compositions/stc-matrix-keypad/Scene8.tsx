import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s8 扫描代码
const CODE = `#define ROW_MASK 0xF0    // P1 高四位：行
#define COL_MASK 0x0F    // P1 低四位：列

unsigned char KeyScan(void)
{
    unsigned char row, col;
    for (row = 0; row < 4; row++)
    {
        P1 = ~(0x10 << row);     // 只把第 row 行拉低
        col = P1 & COL_MASK;     // 读列线

        if (col != COL_MASK)     // 有列变低 → 有键按下
            return row * 4 + (col_bit(col)) + 1;
    }
    return 0;                    // 无按键
}`;

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="扫描代码">
      <div style={{ padding: `50px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 写扫描函数"
          title="用位掩码做行列分离"
          sub="P1 高四位接行，低四位接列"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 46, marginTop: 26 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 880 }}>
            <CodeBlock code={CODE} title="keypad.c" lang="C51" fontSize={19} lineHeight={1.45} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "ROW_MASK 与 COL_MASK 把 8 位口一分为二",
              "只拉低一行，其余三行保持高电平",
              "col != COL_MASK 表示有列被拉低",
              "键值 = 行号 × 4 + 列号 + 1，得到 1~16",
              "col_bit 是把位位置转成列号的辅助函数",
            ].map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "13px 20px",
                  color: COLORS.text,
                  fontSize: 24,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 136) }}>
              <Note frame={frame} start={136}>
                返回 0 表示"无按键"，这是<span style={{ fontWeight: 700 }}>函数接口约定</span>，主程序靠它判断
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
