import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s4 「单片」的含义：把完整计算机系统集成进一颗芯片（冯诺依曼结构图）
const BLOCKS = [
  { label: "运算器 ALU", color: COLORS.accent },
  { label: "控制器 CU", color: COLORS.primary },
  { label: "存储器", color: COLORS.green },
  { label: "输入接口", color: COLORS.orange },
  { label: "输出接口", color: COLORS.yellow },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  // 外围方框收缩动画：从散开收拢进"一颗芯片"
  const shrink = interpolate(frame, [40, 100], [1, 0.62], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Frame label="核心概念">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 30 }}>
          03 / 为什么叫"单片"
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
          一整套计算机，装进一颗芯片
        </div>

        <div
          style={{
            position: "relative",
            height: 430,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* 芯片外壳（收拢目标） */}
          <div
            style={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: 18,
              border: `2px dashed ${COLORS.cardLine}`,
              background: "rgba(34,211,238,0.05)",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: -46,
                width: "100%",
                textAlign: "center",
                color: COLORS.accent,
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              一颗芯片
            </div>
          </div>

          {/* 五个功能块：环形分布，收拢时保持间距不重叠 */}
          {BLOCKS.map((b, i) => {
            const ang = (i / BLOCKS.length) * Math.PI * 2 - Math.PI / 2;
            const R = 140 + 100 * (1 - shrink); // 收拢时半径 140→200 之间平滑
            const x = Math.cos(ang) * R * 1.55;
            const y = Math.sin(ang) * R * 0.82;
            return (
              <div
                key={b.label}
                style={{
                  ...popIn(frame, 4 + i * 5, 30),
                  position: "absolute",
                  transform: `translate(${x}px, ${y}px)`,
                  background: "rgba(13,21,38,0.94)",
                  border: `2px solid ${b.color}`,
                  borderRadius: 12,
                  padding: "10px 16px",
                  color: b.color,
                  fontSize: 23,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {b.label}
              </div>
            );
          })}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 104),
            color: COLORS.muted,
            fontSize: 26,
            textAlign: "center",
          }}
        >
          冯诺依曼结构的五大部件，全部集成在单一硅片上 → 单片微型计算机
        </div>
      </div>
    </Frame>
  );
};
