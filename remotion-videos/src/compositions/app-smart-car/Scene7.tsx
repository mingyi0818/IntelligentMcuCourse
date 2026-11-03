import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 课程知识对接
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="课程实验 ↔ 小车功能 一一对应" />
      <div style={{ ...staggerList(frame, 0, 10), position: "absolute", top: 190, left: 100, width: 1620, fontFamily: FONT }}>
        {[
          { exp: "呼吸灯 PWM 实验（STM32）", lay: "动力层 · PWM 调速", c: COLORS.orange },
          { exp: "定时器中断实验（STC）", lay: "感知层 · 超声波捕获脉宽", c: COLORS.green },
          { exp: "按键与中断实验", lay: "交互层 · 按键遥控", c: COLORS.accent },
          { exp: "C51 条件判断（第4讲）", lay: "决策层 · 循迹/避障逻辑", c: "#c586f0" },
          { exp: "新增：TB6612 / L298N 驱动模块", lay: "动力层 · 一路 PWM + 两个方向引脚", c: "#e0c060" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "15px 26px", marginBottom: 12, borderRadius: 12, background: COLORS.card, border: "2px solid #3a4a60" }}>
            <div style={{ color: COLORS.text, fontSize: 26, flex: 1 }}>{x.exp}</div>
            <div style={{ color: COLORS.accent, fontSize: 24 }}>→</div>
            <div style={{ color: x.c, fontSize: 25, fontWeight: 800, width: 480, textAlign: "right" }}>{x.lay}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>唯一要自学的新东西是电机驱动模块 —— 半小时就能上手</Note>
      </div>
    </Frame>
  );
};
