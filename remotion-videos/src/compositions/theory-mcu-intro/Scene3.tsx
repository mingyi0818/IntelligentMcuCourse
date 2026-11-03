import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s3 单片机 vs 通用计算机：对比表
const ROWS = [
  { k: "定位", a: "通用计算", b: "专用控制" },
  { k: "主频", a: "GHz 级多核", b: "MHz 级单核" },
  { k: "内存", a: "GB 级", b: "KB 级" },
  { k: "存储", a: "硬盘/SSD", b: "片内 Flash" },
  { k: "系统", a: "有操作系统", b: "多为裸机/RTOS" },
  { k: "追求", a: "性能", b: "成本、功耗、可靠" },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="概念对比">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          02 / 它和电脑有什么不同
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 6),
            color: COLORS.text,
            fontSize: 54,
            fontWeight: 800,
            marginBottom: 32,
          }}
        >
          通用计算机 vs 单片机
        </div>

        <div
          style={{
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          {/* 表头 */}
          <div style={{ display: "flex", background: COLORS.panel }}>
            {["对比项", "通用计算机 (PC)", "单片机 (MCU)"].map((h, i) => (
              <div
                key={h}
                style={{
                  flex: i === 0 ? 1 : 1.6,
                  padding: "18px 24px",
                  color: i === 2 ? COLORS.accent : COLORS.text,
                  fontSize: 28,
                  fontWeight: 700,
                  borderRight:
                    i < 2 ? `1px solid ${COLORS.cardLine}` : undefined,
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {/* 表体 */}
          {ROWS.map((r, i) => {
            const op = interpolate(frame, [16 + i * 8, 34 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={r.k}
                style={{
                  display: "flex",
                  opacity: op,
                  background: i % 2 ? COLORS.card : "transparent",
                  borderTop: `1px solid ${COLORS.cardLine}`,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    padding: "16px 24px",
                    color: COLORS.muted,
                    fontSize: 26,
                    borderRight: `1px solid ${COLORS.cardLine}`,
                  }}
                >
                  {r.k}
                </div>
                <div
                  style={{
                    flex: 1.6,
                    padding: "16px 24px",
                    color: COLORS.text,
                    fontSize: 26,
                    borderRight: `1px solid ${COLORS.cardLine}`,
                  }}
                >
                  {r.a}
                </div>
                <div
                  style={{
                    flex: 1.6,
                    padding: "16px 24px",
                    color: COLORS.accent,
                    fontSize: 26,
                  }}
                >
                  {r.b}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
};
