import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 课程知识对接
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="课程实验 ↔ 项目层 一一对应" />
      <div style={{ ...staggerList(frame, 0, 10), position: "absolute", top: 190, left: 100, width: 1620, fontFamily: FONT }}>
        {[
          { exp: "LED / 数码管 / 按键实验（STC）", lay: "交互层", c: COLORS.green },
          { exp: "定时器中断实验（STC）", lay: "控制层", c: COLORS.accent },
          { exp: "串口 printf 实验（STM32）", lay: "通信层 · 模块对接", c: COLORS.orange },
          { exp: "呼吸灯 PWM 实验（STM32）", lay: "执行层 · 调光调速", c: "#c586f0" },
          { exp: "外部中断按键实验（STM32）", lay: "感知层 · 安防触发", c: "#e0c060" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "15px 26px", marginBottom: 12, borderRadius: 12, background: COLORS.card, border: "2px solid #3a4a60" }}>
            <div style={{ color: COLORS.text, fontSize: 26, fontFamily: MONO, flex: 1 }}>{x.exp}</div>
            <div style={{ color: COLORS.accent, fontSize: 24 }}>→</div>
            <div style={{ color: x.c, fontSize: 26, fontWeight: 800, width: 330, textAlign: "right" }}>{x.lay}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 700, left: 100, width: 1620, padding: 22, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}`, textAlign: "center", fontFamily: FONT }}>
        <span style={{ color: COLORS.green, fontSize: 29, fontWeight: 800 }}>课程 20 个实验做完，智能家居的核心技术你已经全学过</span>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>缺的只是"把它们拼起来"的系统集成经验 —— 这正是毕设要练的东西</Note>
      </div>
    </Frame>
  );
};
