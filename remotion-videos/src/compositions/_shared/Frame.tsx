import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, AVATAR } from "./design-base";

// 统一外框：背景网格 + 顶部品牌条(标签在左侧, 右侧净空给头像) + 底部进度条
// brand 由各组合的本地 Frame 包装层传入
export const Frame: React.FC<{
  children: React.ReactNode;
  label?: string;
  brand?: string;
}> = ({ children, label, brand = "单片机原理及应用" }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, fontFamily: "Inter" }}>
      {/* 点阵背景 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(${COLORS.card} 1px, transparent 1px)`,
          backgroundSize: "42px 42px",
          opacity: 0.22,
        }}
      />
      {/* 顶部品牌条：品牌名 + 场景标签同置左侧，右端净空给头像 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          display: "flex",
          alignItems: "center",
          padding: `0 ${AVATAR.safeRight + 20}px 0 44px`,
          gap: 24,
          borderBottom: `1px solid ${COLORS.cardLine}`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            color: COLORS.accent,
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: 2,
            whiteSpace: "nowrap",
          }}
        >
          {brand}
        </div>
        <div
          style={{
            color: COLORS.muted,
            fontSize: 18,
            borderLeft: `1px solid ${COLORS.cardLine}`,
            paddingLeft: 24,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      </div>
      {/* 内容区（避让上下条） */}
      <AbsoluteFill style={{ paddingTop: 64, paddingBottom: 40 }}>
        {children}
      </AbsoluteFill>
      {/* 底部进度条 */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: COLORS.panel,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            backgroundColor: COLORS.primary,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
