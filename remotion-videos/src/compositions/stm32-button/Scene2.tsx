import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 查询方式的三个问题
const ISSUES = [
  {
    no: "01",
    title: "CPU 被拖慢",
    desc: "主循环必须反复去读引脚，查询次数远多于有效按键",
    color: COLORS.red,
  },
  {
    no: "02",
    title: "按键被漏掉",
    desc: "主循环某处耗时长，期间按下的键就丢失了",
    color: COLORS.orange,
  },
  {
    no: "03",
    title: "逻辑搅在一起",
    desc: "按键检测和业务代码混写，越写越乱",
    color: COLORS.yellow,
  },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="查询方式的问题">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 现状"
          title="主循环里查询按键，有三个问题"
          sub="STC 阶段我们一直这么写，它能用但不够好"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 30, marginTop: 36 }}>
          {ISSUES.map((it, i) => (
            <div
              key={it.no}
              style={{
                ...fadeSlideUp(frame, 26 + i * 20),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${it.color}`,
                borderRadius: 14,
                padding: "24px 26px",
              }}
            >
              <div style={{ color: it.color, fontSize: 42, fontWeight: 800, opacity: 0.9 }}>
                {it.no}
              </div>
              <div style={{ color: COLORS.text, fontSize: 31, fontWeight: 700, marginTop: 14 }}>
                {it.title}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 25, marginTop: 12, lineHeight: 1.55 }}>
                {it.desc}
              </div>
            </div>
          ))}
        </div>

        {/* 查询示意 */}
        <div
          style={{
            ...fadeSlideUp(frame, 88),
            marginTop: 34,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "20px 26px",
            fontFamily: "monospace",
            fontSize: 25,
            color: COLORS.muted,
            lineHeight: 1.7,
          }}
        >
          while (1) {"{"}
          <br />
          &nbsp;&nbsp;if (KEY == 0) {"{"}...{"}"}&nbsp;&nbsp;
          <span style={{ color: COLORS.red }}>// 十万次循环里可能只有一次是有效按下</span>
          <br />
          &nbsp;&nbsp;do_something();
          <br />
          {"}"}
        </div>

        <div style={{ ...fadeSlideUp(frame, 116), marginTop: 24 }}>
          <Note color={COLORS.accent} frame={frame} start={116}>
            中断方式反过来：<span style={{ fontWeight: 700 }}>平时 CPU 随便干别的，按键一按，硬件主动通知它</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
