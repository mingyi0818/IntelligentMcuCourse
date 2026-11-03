import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 键值的两种用法
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="键值风格">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 怎么用键值"
          title="返回编号，还是返回字符"
          sub="按应用场景来定，没有标准答案"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 46 }}>
          {[
            {
              t: "方案 A：返回编号 1~16",
              c: COLORS.accent,
              code: `key = KeyScan();   // 1~16
switch (key) {
    case 1: Mode1(); break;
    case 2: Mode2(); break;
    case 9: Lock();  break;
}`,
              u: ["适合密码锁、模式切换", "键值连续，便于数组索引", "不能直接当输入用"],
            },
            {
              t: "方案 B：返回键码字符",
              c: COLORS.orange,
              code: `char ch = KeyChar();  // '0'~'9'
if (ch >= '0' && ch <= '9')
    buffer[i++] = ch;   // 存进缓冲区`,
              u: ["适合计算器、数字输入", "可以直接拼字符串", "需要一张映射表"],
            },
          ].map((s, i) => (
            <div
              key={s.t}
              style={{
                ...fadeSlideUp(frame, 26 + i * 22),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${s.c}`,
                borderRadius: 16,
                padding: "24px 28px",
              }}
            >
              <div style={{ color: s.c, fontSize: 27, fontWeight: 800, marginBottom: 18 }}>{s.t}</div>
              <pre
                style={{
                  margin: 0,
                  background: COLORS.codeBg,
                  borderRadius: 10,
                  padding: "16px 18px",
                  fontFamily: "monospace",
                  fontSize: 19,
                  lineHeight: 1.6,
                  color: "#cfe3ff",
                  whiteSpace: "pre-wrap",
                }}
              >
                {s.code}
              </pre>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {s.u.map((u) => (
                  <div key={u} style={{ color: COLORS.muted, fontSize: 23 }}>
                    · {u}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 38 }}>
          <Note color={COLORS.accent} frame={frame} start={116}>
            实际项目里常常<span style={{ fontWeight: 700 }}>两种并存</span>：扫描函数返回编号，再由映射表转成字符
          </Note>
        </div>
      </div>
    </Frame>
  );
};
