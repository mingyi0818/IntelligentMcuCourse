import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 100px", fontFamily: FONT }}>
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          单片机原理及应用 · 应用案例篇
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 82, fontWeight: 800, lineHeight: 1.16 }}>
          智能小车案例拆解
          <br />
          移动的综合实验平台
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          循迹避障 · 自动泊车 · 搬运小车 —— 四个轮子上的单片机
        </div>
        <div style={{ ...fadeSlideUp(frame, 30), position: "absolute", bottom: 90, left: 100, borderLeft: `4px solid ${COLORS.accent}`, paddingLeft: 20, display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>主讲：曾镜源</div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>嘉应学院计算机学院</div>
        </div>
      </div>
    </Frame>
  );
};
