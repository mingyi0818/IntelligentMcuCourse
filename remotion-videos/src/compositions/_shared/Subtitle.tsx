import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./design-base";

// 底部句级字幕：当前相对时间命中 [startSec, endSec) 即显示该句
export const Subtitle: React.FC<{
  subs: { text: string; startSec: number; endSec: number }[];
}> = ({ subs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = subs.find((s) => t >= s.startSec && t < s.endSec);
  if (!cur) return null;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 70,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        zIndex: 5,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background: "rgba(13,21,38,0.82)",
          borderRadius: 10,
          padding: "10px 22px",
          color: COLORS.text,
          fontSize: 30,
          fontFamily: "Inter",
          maxWidth: 1400,
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {cur.text}
      </div>
    </div>
  );
};
