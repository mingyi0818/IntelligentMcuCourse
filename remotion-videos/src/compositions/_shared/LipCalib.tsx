import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { COLORS } from "../_shared/design-base";

// 把 Avatar 的口型几何参数以固定振幅可视化，用于校准（不进正式视频）
import { MOUTH } from "../_shared/Avatar";

const AVATAR_SRC = staticFile("assets/avatar.jpg");

const Row: React.FC<{ label: string; mouth: number }> = ({ label, mouth }) => {
  const size = 260;
  const mouthHpx = size * MOUTH.h;
  const openMax = mouthHpx * 1.35;
  const openPx = mouth * openMax;
  const downBias = openPx * 0.22;
  const glow = Math.min(0.9, mouth * 1.05);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 90, color: COLORS.muted, fontSize: 20 }}>
        {label}
      </div>
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          border: `2px solid ${COLORS.accent}`,
        }}
      >
        <img
          src={AVATAR_SRC}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        {/* 口腔暗部（与 Avatar 同参数） */}
        <div
          style={{
            position: "absolute",
            left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
            top: `${MOUTH.cy * 100}%`,
            width: `${MOUTH.w * 100}%`,
            height: `${openMax}px`,
            transform: `translateY(calc(-50% + ${downBias}px)) scaleY(${Math.max(
              mouth,
              0.06
            )})`,
            transformOrigin: "50% 50%",
            background:
              "radial-gradient(ellipse 72% 62% at 50% 46%, #4a1f26 0%, #2a0f13 55%, #140608 100%)",
            borderRadius: "50%",
            opacity: glow,
          }}
        />
        {/* 唇沿高光 */}
        <div
          style={{
            position: "absolute",
            left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
            top: `${MOUTH.cy * 100}%`,
            width: `${MOUTH.w * 100}%`,
            height: Math.max(1, openPx * 0.14),
            transform: "translateY(-50%)",
            background:
              "linear-gradient(90deg, rgba(255,214,196,0) 0%, rgba(255,222,206,0.5) 18%, rgba(255,222,206,0.5) 82%, rgba(255,214,196,0) 100%)",
            opacity: Math.min(0.7, mouth * 0.9),
            borderRadius: 999,
          }}
        />
        {/* 下唇下压 */}
        <div
          style={{
            position: "absolute",
            left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
            top: `${MOUTH.cy * 100}%`,
            width: `${MOUTH.w * 100}%`,
            height: size * 0.12,
            overflow: "hidden",
            transform: `translateY(${openPx * 0.3}px)`,
          }}
        >
          <img
            src={AVATAR_SRC}
            style={{
              position: "absolute",
              left: `${-(MOUTH.cx - MOUTH.w / 2) * size}px`,
              top: `${-MOUTH.cy * size}px`,
              width: size,
              height: size,
              objectFit: "cover",
            }}
          />
        </div>
      </div>
      <div style={{ color: COLORS.text, fontSize: 22 }}>
        mouth={mouth.toFixed(2)} open={openPx.toFixed(1)}px
      </div>
    </div>
  );
};

// 校准用组合：一屏展示 0 / 0.25 / 0.5 / 0.75 / 1.0 五档口型
export const LipCalib: React.FC = () => {
  useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        padding: 30,
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      {[0, 0.25, 0.5, 0.75, 1.0].map((m) => (
        <Row key={m} label={`档 ${m}`} mouth={m} />
      ))}
    </AbsoluteFill>
  );
};
