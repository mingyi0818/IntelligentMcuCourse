import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = 0.55 + 0.45 * Math.sin(frame / 20);
  return (
    <Frame label="应用案例 4 能耗监测">
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 100px", fontFamily: FONT }}>
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          单片机原理及应用 · 应用案例篇
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 82, fontWeight: 800, lineHeight: 1.16 }}>
          能耗监测案例拆解
          <br />
          单片机当抄表员
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          智能电表 · 分路监测 · 光伏节点 —— 测得准 · 传得稳
        </div>
        <div style={{ ...fadeSlideUp(frame, 30), position: "absolute", right: 120, top: 170, width: 220, height: 220, borderRadius: "50%", border: `5px solid ${COLORS.green}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${40 * glow}px rgba(60,220,120,0.5)` }}>
          <div style={{ color: COLORS.green, fontSize: 52, fontWeight: 800, fontFamily: "Consolas, monospace" }}>128W</div>
          <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 6 }}>实时功率</div>
        </div>
        <div style={{ ...fadeSlideUp(frame, 30), position: "absolute", bottom: 90, left: 100, borderLeft: `4px solid ${COLORS.accent}`, paddingLeft: 20, display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>主讲：曾镜源</div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>嘉应学院计算机学院</div>
        </div>
      </div>
    </Frame>
  );
};
