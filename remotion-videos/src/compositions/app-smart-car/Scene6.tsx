import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 通用骨架：四层
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = [
    { t: "动力层", d: "电机 + 驱动模块", d2: "PWM 调速 · 差速转向", c: COLORS.orange },
    { t: "感知层", d: "红外 · 超声波 · 编码器 · 陀螺仪", d2: "给决策层供数据", c: COLORS.green },
    { t: "决策层", d: "循迹逻辑 · 避障逻辑 · 路径规划", d2: "if 条件的组合艺术", c: COLORS.accent },
    { t: "电源层", d: "电池 + 稳压", d2: "电机噪音大，数字电路单独供电", c: "#c586f0" },
  ];
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="小车的通用骨架 —— 四层" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 200, left: 100, width: 1620, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, fontFamily: FONT }}>
        {layers.map((l, i) => (
          <div key={i} style={{ padding: 26, borderRadius: 16, background: COLORS.card, border: `3px solid ${l.c}` }}>
            <div style={{ color: l.c, fontSize: 30, fontWeight: 800 }}>{l.t}</div>
            <div style={{ color: COLORS.text, fontSize: 25, marginTop: 12 }}>{l.d}</div>
            <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 8 }}>{l.d2}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>四层里任何一层薄弱，车都不听话 —— 调车先分层排查，别一头扎进代码</Note>
      </div>
    </Frame>
  );
};
