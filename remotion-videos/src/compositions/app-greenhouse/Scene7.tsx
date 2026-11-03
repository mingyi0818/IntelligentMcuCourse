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
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="课程实验 ↔ 项目层 一一对应" />
      <div style={{ ...staggerList(frame, 0, 10), position: "absolute", top: 190, left: 100, width: 1620, fontFamily: FONT }}>
        {[
          { exp: "DHT11 单总线 / 土壤湿度 ADC（STM32）", lay: "感知层 · 模拟量采集（新增）", c: COLORS.green },
          { exp: "定时器中断实验", lay: "决策层 · 轮询周期与定时投喂", c: COLORS.accent },
          { exp: "呼吸灯 PWM 实验", lay: "执行层 · 风机调速", c: COLORS.orange },
          { exp: "继电器（智能家居讲的驱动方法）", lay: "执行层 · 水泵启停", c: "#c586f0" },
          { exp: "串口 printf 实验", lay: "传输层 · 通信框架直接沿用", c: "#e0c060" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "15px 26px", marginBottom: 12, borderRadius: 12, background: COLORS.card, border: "2px solid #3a4a60" }}>
            <div style={{ color: COLORS.text, fontSize: 26, flex: 1 }}>{x.exp}</div>
            <div style={{ color: COLORS.accent, fontSize: 24 }}>→</div>
            <div style={{ color: x.c, fontSize: 25, fontWeight: 800, width: 470, textAlign: "right" }}>{x.lay}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>与智能家居相比，新增技能集中在模拟量采集（ADC / 单总线）这一块</Note>
      </div>
    </Frame>
  );
};
