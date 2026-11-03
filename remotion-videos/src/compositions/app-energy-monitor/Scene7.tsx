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
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="课程实验 ↔ 项目层 一一对应" />
      <div style={{ ...staggerList(frame, 0, 10), position: "absolute", top: 190, left: 100, width: 1620, fontFamily: FONT }}>
        {[
          { exp: "STM32 ADC 采样（STM32 部分）", lay: "采集层 · 核心新增技能", c: COLORS.green },
          { exp: "串口 printf 实验", lay: "传输层 · PZEM 协议解析", c: COLORS.accent },
          { exp: "定时器中断实验", lay: "采集层 · 固定采样周期", c: COLORS.orange },
          { exp: "智能家居讲的继电器驱动", lay: "处理层 · 超功率断电", c: "#c586f0" },
          { exp: "自学：滑动平均滤波", lay: "采集层 · 一行代码上手", c: "#e0c060" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "15px 26px", marginBottom: 12, borderRadius: 12, background: COLORS.card, border: "2px solid #3a4a60" }}>
            <div style={{ color: COLORS.text, fontSize: 26, flex: 1 }}>{x.exp}</div>
            <div style={{ color: COLORS.accent, fontSize: 24 }}>→</div>
            <div style={{ color: x.c, fontSize: 25, fontWeight: 800, width: 430, textAlign: "right" }}>{x.lay}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课程 20 个实验里，ADC 和串口这两讲是能耗监测的顶梁柱</Note>
      </div>
    </Frame>
  );
};
