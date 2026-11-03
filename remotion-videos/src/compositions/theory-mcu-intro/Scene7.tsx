import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 课程路线图：4 理论 + 12 实验 + 4 案例
const MODULES = [
  {
    no: "01",
    title: "理论基础",
    count: "4 讲",
    color: COLORS.accent,
    items: ["单片机结构", "最小系统电路", "SFR 寄存器", "C51 编程"],
  },
  {
    no: "02",
    title: "动手实验",
    count: "12 讲",
    color: COLORS.orange,
    items: ["STC-ISP + Keil", "PlatformIO", "CubeMX + MDK", "呼吸灯/串口/按键"],
  },
  {
    no: "03",
    title: "工程案例",
    count: "4 讲",
    color: COLORS.green,
    items: ["智能家居", "环境监测", "智能小车", "能源监控"],
  },
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="课程路线">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          06 / 学习路线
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
          二十讲，三个板块
        </div>

        <div style={{ display: "flex", gap: 24 }}>
          {MODULES.map((m, i) => (
            <div
              key={m.no}
              style={{
                ...staggerList(frame, i, 10, 14),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderTop: `4px solid ${m.color}`,
                borderRadius: 16,
                padding: "24px 26px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ color: m.color, fontSize: 40, fontWeight: 800 }}>
                  {m.no}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 24 }}>{m.count}</div>
              </div>
              <div
                style={{
                  color: COLORS.text,
                  fontSize: 34,
                  fontWeight: 700,
                  marginTop: 6,
                }}
              >
                {m.title}
              </div>
              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                }}
              >
                {m.items.map((it) => (
                  <div
                    key={it}
                    style={{
                      color: COLORS.muted,
                      fontSize: 23,
                      paddingLeft: 14,
                      borderLeft: `2px solid ${m.color}66`,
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
            ...fadeSlideUp(frame, 56),
            marginTop: 32,
            textAlign: "center",
            color: COLORS.text,
            fontSize: 28,
          }}
        >
          学完这 20 讲，你就能独立完成一个单片机工程项目
        </div>
      </div>
    </Frame>
  );
};
