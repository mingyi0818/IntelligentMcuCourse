import React from "react";
import { COLORS, FONT } from "./design-base";
import { fadeSlideUp, staggerList } from "./anim";

// ============ 通用场景标题 ============
export const SceneTitle: React.FC<{
  index?: string;
  title: string;
  sub?: string;
  startFrame?: number;
  justify?: "flex-start" | "center";
}> = ({ index, title, sub, startFrame = 0, justify = "flex-start" }) => (
  <div style={{ textAlign: justify === "center" ? "center" : "left" }}>
    {index && (
      <div
        style={{
          ...fadeSlideUp(startFrame, 0),
          color: COLORS.accent,
          fontSize: 30,
          marginBottom: 4,
        }}
      >
        {index}
      </div>
    )}
    <div
      style={{
        ...fadeSlideUp(startFrame, 6),
        color: COLORS.text,
        fontSize: 54,
        fontWeight: 800,
        fontFamily: FONT,
      }}
    >
      {title}
    </div>
    {sub && (
      <div
        style={{
          ...fadeSlideUp(startFrame, 12),
          color: COLORS.muted,
          fontSize: 27,
          marginTop: 10,
        }}
      >
        {sub}
      </div>
    )}
  </div>
);

// ============ 卡片 ============
export const Card: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
  accent?: string;
  frame?: number;
  index?: number;
  start?: number;
}> = ({ children, style, accent, frame = 999, index = 0, start = 0 }) => (
  <div
    style={{
      ...(frame < 999 ? staggerList(frame, index, 9, start) : {}),
      background: COLORS.card,
      border: `1px solid ${COLORS.cardLine}`,
      borderLeft: accent ? `5px solid ${accent}` : undefined,
      borderRadius: 14,
      padding: "18px 24px",
      ...style,
    }}
  >
    {children}
  </div>
);

// ============ 要点条目（圆点 + 文字） ============
export const Bullet: React.FC<{
  text: string;
  color?: string;
  size?: number;
}> = ({ text, color = COLORS.accent, size = 27 }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
    <div
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: color,
        marginTop: size * 0.45,
        flexShrink: 0,
      }}
    />
    <div style={{ color: COLORS.text, fontSize: size, lineHeight: 1.5 }}>
      {text}
    </div>
  </div>
);

// ============ 提示条（注意/提醒） ============
export const Note: React.FC<{
  children: React.ReactNode;
  color?: string;
  frame?: number;
  start?: number;
}> = ({ children, color = COLORS.yellow, frame = 999, start = 0 }) => (
  <div
    style={{
      ...(frame < 999 ? fadeSlideUp(frame, start) : {}),
      background: `${color}1f`,
      borderLeft: `4px solid ${color}`,
      borderRadius: 10,
      padding: "16px 22px",
      color: COLORS.text,
      fontSize: 26,
      lineHeight: 1.5,
    }}
  >
    {children}
  </div>
);

// ============ 步骤序号条 ============
export const StepRow: React.FC<{
  no: number;
  title: string;
  desc?: string;
  color?: string;
  frame?: number;
  start?: number;
  active?: boolean;
}> = ({ no, title, desc, color = COLORS.accent, frame = 999, start = 0, active }) => (
  <div
    style={{
      ...(frame < 999 ? fadeSlideUp(frame, start) : {}),
      display: "flex",
      alignItems: "center",
      gap: 20,
      background: active ? `${color}1f` : COLORS.card,
      border: `1px solid ${active ? color : COLORS.cardLine}`,
      borderRadius: 14,
      padding: "16px 24px",
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: `${color}26`,
        color,
        fontSize: 26,
        fontWeight: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {no}
    </div>
    <div>
      <div style={{ color: COLORS.text, fontSize: 29, fontWeight: 700 }}>
        {title}
      </div>
      {desc && (
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 3 }}>
          {desc}
        </div>
      )}
    </div>
  </div>
);
