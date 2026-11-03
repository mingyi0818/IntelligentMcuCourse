import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 四个常见问题
const ISSUES: { sym: string; title: string; cause: string; fix: string; color: string }[] = [
  {
    sym: "完全没输出",
    title: "助手一个字都收不到",
    cause: "TX/RX 没交叉，或共地线没接",
    fix: "TX→RX、RX→TX，GND 必连",
    color: COLORS.red,
  },
  {
    sym: "全是乱码",
    title: "能收到但都是怪字符",
    cause: "两边波特率不一致",
    fix: "统一改成 115200",
    color: COLORS.orange,
  },
  {
    sym: "偶尔丢字",
    title: "一行里少几个字符",
    cause: "超时时间太短，字符没发完",
    fix: "把 0xFFFF 再放大，或降波特率验证",
    color: COLORS.yellow,
  },
  {
    sym: "程序卡死",
    title: "一执行 printf 就不动了",
    cause: "重定向函数没写，或 MicroLIB 没勾",
    fix: "补 fputc / 勾 Use MicroLIB",
    color: COLORS.accent,
  },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="常见问题">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 排错"
          title="四种现象，按表排查"
          sub="串口问题九成出在这四处"
          startFrame={frame}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginTop: 34,
          }}
        >
          {ISSUES.map((it, i) => (
            <div
              key={it.sym}
              style={{
                ...fadeSlideUp(frame, 26 + i * 18),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${it.color}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    background: `${it.color}22`,
                    border: `1px solid ${it.color}`,
                    borderRadius: 8,
                    padding: "5px 14px",
                    color: it.color,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {it.sym}
                </div>
                <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700 }}>{it.title}</div>
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.5 }}>
                原因：{it.cause}
              </div>
              <div style={{ color: it.color, fontSize: 24, marginTop: 8, lineHeight: 1.5 }}>
                处理：{it.fix}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 112), marginTop: 28 }}>
          <Note color={COLORS.accent} frame={frame} start={112}>
            排查顺序：<span style={{ fontWeight: 700 }}>先查接线，再查参数，最后查代码</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
