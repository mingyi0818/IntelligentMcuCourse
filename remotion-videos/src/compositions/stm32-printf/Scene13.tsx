import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s13 格式化输出
const FMTS: { f: string; d: string; ex: string }[] = [
  { f: "%d", d: "十进制整数", ex: "printf(\"count=%d\", n)" },
  { f: "%f", d: "浮点小数", ex: "printf(\"temp=%.1f\", t)" },
  { f: "%s", d: "字符串", ex: "printf(\"name=%s\", s)" },
  { f: "%5d", d: "宽度 5，右对齐", ex: "表格化输出更整齐" },
  { f: "%.2f", d: "保留两位小数", ex: "printf(\"v=%.2f\", volt)" },
  { f: "%x", d: "十六进制", ex: "printf(\"reg=%x\", r)" },
];

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="格式化输出">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="12 / 进阶"
          title="printf 的真正威力在格式化"
          sub="变量名、数值、单位拼成一行，一眼看懂"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ flex: 1 }}>
            {FMTS.map((f, i) => (
              <div
                key={f.f}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 14),
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "14px 22px",
                  marginBottom: 11,
                }}
              >
                <div
                  style={{
                    width: 110,
                    color: COLORS.accent,
                    fontSize: 26,
                    fontWeight: 800,
                    fontFamily: MONO,
                  }}
                >
                  {f.f}
                </div>
                <div style={{ width: 220, color: COLORS.text, fontSize: 24 }}>{f.d}</div>
                <div style={{ flex: 1, color: COLORS.muted, fontSize: 21, fontFamily: MONO }}>
                  {f.ex}
                </div>
              </div>
            ))}
          </div>

          <div style={{ width: 520 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 34),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
                fontFamily: MONO,
                fontSize: 24,
                lineHeight: 1.8,
              }}
            >
              <span style={{ color: COLORS.muted }}>// 调试输出的好习惯</span>
              <br />
              <span style={{ color: COLORS.green }}>
                printf(&quot;temp=%.1f, humi=%d%%\r\n&quot;,
              </span>
              <br />
              <span style={{ color: COLORS.green }}>{"       temp, humi);"}</span>
              <br />
              <br />
              <span style={{ color: COLORS.muted }}>// 输出</span>
              <br />
              <span style={{ color: COLORS.text }}>temp=25.3, humi=60%</span>
            </div>

            <div style={{ ...fadeSlideUp(frame, 116), marginTop: 24 }}>
              <Note color={COLORS.green} frame={frame} start={116}>
                打印<span style={{ fontWeight: 700 }}>变量名 = 数值 + 单位</span>，回头翻日志时不用猜每个数是什么
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
