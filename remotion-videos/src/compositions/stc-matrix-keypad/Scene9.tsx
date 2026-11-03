import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s9 消抖与等待松手（与上一讲一致）
const CODE = `key = KeyScan();
if (key != 0)              // ① 扫到按键
{
    DelayMs(20);           // ② 消抖
    if (KeyScan() == key)  // ③ 复检仍相同
    {
        HandleKey(key);    // ④ 执行动作

        while (KeyScan() != 0);   // ⑤ 等松手
        DelayMs(20);              //    松手也消抖
    }
}`;

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="消抖处理">
      <div style={{ padding: `50px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 老规矩"
          title="消抖与等待松手"
          sub="和独立按键完全一样的套路"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 46, marginTop: 30 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 860 }}>
            <CodeBlock code={CODE} title="main.c（片段）" lang="C51" fontSize={20} lineHeight={1.5} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              "机械抖动这件事，矩阵键盘也躲不掉",
              "20ms 延时确认的套路照搬过来就行",
              "复检时要判断「仍是同一个键」，不能只判非 0",
              "松手判断写成 while 循环，简单可靠",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 48 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.orange}`,
                    borderRadius: 12,
                    padding: "16px 22px",
                    color: COLORS.text,
                    fontSize: 25,
                    lineHeight: 1.45,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 128), marginTop: 4 }}>
              <Note color={COLORS.red} frame={frame} start={128}>
                只判"非 0"会误判：抖动期间可能扫到相邻行的键值
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
