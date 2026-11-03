import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s5 两大内核家族谱系：MCS-51(8位) 与 ARM Cortex-M(32位)
const FAMILY = [
  {
    name: "MCS-51 (8051)",
    year: "1980",
    bits: "8 位",
    color: COLORS.orange,
    chips: ["Intel 8051", "AT89C51", "STC89C52RC"],
    note: "结构简单 · 资料丰富 · 最适合入门",
  },
  {
    name: "ARM Cortex-M",
    year: "2004",
    bits: "32 位",
    color: COLORS.green,
    chips: ["STM32F1", "STM32F4", "STM32F407ZGT6"],
    note: "性能强劲 · 外设丰富 · 工程主流",
  },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="发展脉络">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          04 / 两大内核家族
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
          从 8 位到 32 位
        </div>

        <div style={{ display: "flex", gap: 28 }}>
          {FAMILY.map((f, fi) => {
            const op = interpolate(frame, [12 + fi * 14, 34 + fi * 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={f.name}
                style={{
                  opacity: op,
                  transform: `translateX(${(1 - op) * -30}px)`,
                  flex: 1,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderTop: `4px solid ${f.color}`,
                  borderRadius: 16,
                  padding: "26px 30px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 14,
                  }}
                >
                  <div style={{ color: f.color, fontSize: 36, fontWeight: 800 }}>
                    {f.name}
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 22 }}>
                    {f.year}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 10,
                    display: "inline-block",
                    background: `${f.color}22`,
                    color: f.color,
                    fontSize: 24,
                    fontWeight: 700,
                    padding: "4px 14px",
                    borderRadius: 999,
                  }}
                >
                  {f.bits}
                </div>
                <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                  {f.chips.map((c) => (
                    <div
                      key={c}
                      style={{
                        background: COLORS.panel,
                        borderRadius: 8,
                        padding: "10px 16px",
                        color: COLORS.text,
                        fontSize: 24,
                      }}
                    >
                      {c}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 18, color: COLORS.muted, fontSize: 22 }}>
                  {f.note}
                </div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 60),
            marginTop: 30,
            color: COLORS.text,
            fontSize: 27,
            background: "rgba(52,211,153,0.1)",
            borderLeft: `4px solid ${COLORS.green}`,
            padding: "16px 24px",
            borderRadius: 10,
          }}
        >
          课程两款开发板正好各覆盖一族：先看 8 位打基础，再上 32 位做工程
        </div>
      </div>
    </Frame>
  );
};
