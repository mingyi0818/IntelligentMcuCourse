import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 学习方法：动手 + 排错 + 记录
const TIPS = [
  {
    no: "1",
    t: "边看边做",
    d: "单片机是动手学科，光看视频学不会，每讲跟着做一遍",
    color: COLORS.accent,
  },
  {
    no: "2",
    t: "别怕出错",
    d: "灯不亮、程序下不进去很正常，排查问题正是学习过程",
    color: COLORS.orange,
  },
  {
    no: "3",
    t: "记录现象",
    d: "把每次的现象和解决方法写下来，这就是经验积累",
    color: COLORS.green,
  },
  {
    no: "4",
    t: "写实验报告",
    d: "目的、原理、步骤、源码、现象、问题、结论，缺一不可",
    color: COLORS.yellow,
  },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="学习方法">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          08 / 怎么学
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 6),
            color: COLORS.text,
            fontSize: 54,
            fontWeight: 800,
            marginBottom: 34,
          }}
        >
          四条学习建议
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {TIPS.map((t, i) => (
            <div
              key={t.no}
              style={{
                ...staggerList(frame, i, 9, 14),
                display: "flex",
                alignItems: "center",
                gap: 22,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${t.color}`,
                borderRadius: 14,
                padding: "20px 26px",
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: `${t.color}22`,
                  color: t.color,
                  fontSize: 28,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {t.no}
              </div>
              <div>
                <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700 }}>
                  {t.t}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 4 }}>
                  {t.d}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
};
