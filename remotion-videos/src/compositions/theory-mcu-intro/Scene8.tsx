import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 学习准备：硬件 / 软件 / 基础
const PREP = [
  {
    icon: "🔧",
    title: "硬件",
    color: COLORS.orange,
    items: ["STC89C52RC 开发板", "STM32F407ZGT6 开发板", "Type-C 数据线"],
  },
  {
    icon: "💻",
    title: "软件",
    color: COLORS.accent,
    items: ["Keil C51 / MDK-ARM", "STC-ISP 下载工具", "VS Code + PlatformIO"],
  },
  {
    icon: "📚",
    title: "基础",
    color: COLORS.green,
    items: ["C 语言（指针/位运算）", "计算机组成原理", "电子电路基础"],
  },
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="学前准备">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          07 / 开工之前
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
          准备好这三样东西
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {PREP.map((p, i) => (
            <div
              key={p.title}
              style={{
                ...staggerList(frame, i, 10, 14),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "26px 28px",
              }}
            >
              <div style={{ fontSize: 44 }}>{p.icon}</div>
              <div
                style={{
                  color: p.color,
                  fontSize: 34,
                  fontWeight: 800,
                  marginTop: 8,
                }}
              >
                {p.title}
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {p.items.map((it) => (
                  <div
                    key={it}
                    style={{
                      color: COLORS.text,
                      fontSize: 24,
                      background: COLORS.panel,
                      borderRadius: 8,
                      padding: "10px 14px",
                    }}
                  >
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 52),
            marginTop: 30,
            background: "rgba(251,191,36,0.12)",
            borderLeft: `4px solid ${COLORS.yellow}`,
            borderRadius: 10,
            padding: "16px 24px",
            color: COLORS.text,
            fontSize: 26,
          }}
        >
          特别提醒：C 语言的指针与位运算是单片机编程的日常工具，务必先复习到位
        </div>
      </div>
    </Frame>
  );
};
