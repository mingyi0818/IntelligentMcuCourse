import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s6 两款芯片参数对比（含条形对比）
const SPEC = [
  { k: "位数", a: "8 位", b: "32 位", ra: 0.25, rb: 1 },
  { k: "主频", a: "11.0592 MHz", b: "168 MHz", ra: 0.07, rb: 1 },
  { k: "闪存", a: "4 KB", b: "1024 KB", ra: 0.004, rb: 1 },
  { k: "内存", a: "512 B", b: "192 KB", ra: 0.003, rb: 1 },
  { k: "引脚", a: "32 个", b: "114 个", ra: 0.28, rb: 1 },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="硬件规格">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          05 / 课程用芯片
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 6),
            color: COLORS.text,
            fontSize: 54,
            fontWeight: 800,
            marginBottom: 30,
          }}
        >
          两款开发板参数对比
        </div>

        {/* 表头 */}
        <div style={{ display: "flex", gap: 20, marginBottom: 22 }}>
          <div style={{ width: 150 }} />
          <div
            style={{
              flex: 1,
              background: "rgba(249,115,22,0.14)",
              border: `1px solid ${COLORS.orange}`,
              borderRadius: 12,
              padding: "12px 18px",
              color: COLORS.orange,
              fontSize: 28,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            STC89C52RC
          </div>
          <div
            style={{
              flex: 1,
              background: "rgba(52,211,153,0.14)",
              border: `1px solid ${COLORS.green}`,
              borderRadius: 12,
              padding: "12px 18px",
              color: COLORS.green,
              fontSize: 28,
              fontWeight: 800,
              textAlign: "center",
            }}
          >
            STM32F407ZGT6
          </div>
        </div>

        {/* 对比行：条形可视化（条形占固定轨道宽，避免文字被挤出） */}
        {SPEC.map((s, i) => {
          const p = interpolate(frame, [14 + i * 9, 40 + i * 9], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={s.k}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 130,
                  color: COLORS.muted,
                  fontSize: 26,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {s.k}
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                {[
                  { r: s.ra, label: s.a, color: COLORS.orange },
                  { r: s.rb, label: s.b, color: COLORS.green },
                ].map((bar, bi) => (
                  <div
                    key={bi}
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    {/* 轨道固定 420px，条宽按比例；文字始终跟在条后 */}
                    <div
                      style={{
                        width: 420,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          width: Math.max(6, bar.r * 420) * p,
                          height: 20,
                          background: bar.color,
                          opacity: 0.78,
                          borderRadius: 4,
                        }}
                      />
                    </div>
                    <span
                      style={{
                        color: COLORS.text,
                        fontSize: 24,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        <div
          style={{
            ...fadeSlideUp(frame, 90),
            marginTop: 24,
            color: COLORS.muted,
            fontSize: 25,
          }}
        >
          条形按相对比例绘制（闪存、内存差距过大，已做视觉压缩，非严格等比）
        </div>
      </div>
    </Frame>
  );
};
