import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 小结 + 下一讲
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const points = [
    "小车 = 移动的综合实验台，骨架：动力 · 感知 · 决策 · 电源",
    "课程 PWM / 定时器 / 中断实验全部直接复用",
    "新增只有电机驱动模块（TB6612 或 L298N）",
    "选题口诀：底盘买现成 · 供电独立稳压 · 加状态指示",
  ];
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="小结" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1060, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "20px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.45 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 240, right: 110, width: 560, padding: 28, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800, letterSpacing: 3, marginBottom: 14 }}>下一讲预告</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>应用案例 4<br />能耗监测</div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          智能电表 · 分路监测 · 光伏节点
          <br />
          单片机当一名合格的抄表员
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：画出你的循迹小车四层骨架图，标注每层用的模块和对应课程实验</Note>
      </div>
    </Frame>
  );
};
