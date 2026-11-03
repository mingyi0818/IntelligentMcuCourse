import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 案例二：自动泊车
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="案例二 · 自动泊车系统（多传感器融合）" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 200, left: 100, width: 1620, display: "flex", gap: 22, fontFamily: FONT }}>
        {[
          { t: "超声波阵列", d: "探测车位边界", c: COLORS.green },
          { t: "编码器", d: "测轮速与位移", c: COLORS.accent },
          { t: "陀螺仪", d: "感知车身姿态", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ flex: 1, padding: 26, borderRadius: 16, background: COLORS.card, border: `3px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 30, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 10 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 55), position: "absolute", top: 420, left: 100, width: 1620, display: "flex", alignItems: "center", gap: 24, fontFamily: FONT }}>
        <div style={{ flex: 1, textAlign: "center", color: COLORS.accent, fontSize: 40, fontWeight: 800 }}>↓ 融合 ↓</div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 65), position: "absolute", top: 500, left: 100, width: 1620, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 28, lineHeight: 1.65 }}>
          主控融合三路数据 → <b style={{ color: COLORS.accent }}>规划泊车路径</b>
          <br />
          <span style={{ color: COLORS.muted, fontSize: 25 }}>难点在融合：单一传感器都有误差，互补才能定位 —— 这是往机器人方向进阶的一步</span>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>对应网站「五、智能交通类」：基于多传感器融合的智能自动泊车系统，难度 ★★★★☆</Note>
      </div>
    </Frame>
  );
};
