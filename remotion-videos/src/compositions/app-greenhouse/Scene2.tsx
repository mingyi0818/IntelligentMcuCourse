import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 为什么值得做
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = [
    { t: "测量对象真实", d: "温度、湿度、光照、土壤水分 —— 看得见摸得着的物理量", c: COLORS.green },
    { t: "控制逻辑清晰", d: "超阈值就开风机、浇水、补光 —— 练阈值控制基本功", c: COLORS.accent },
    { t: "扩展空间大", d: "加云平台 = 物联网项目；加预测算法 = 数据项目", c: COLORS.orange },
  ];
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="智慧农业为什么值得做？" />
      <div style={{ ...staggerList(frame, 0, 18), position: "absolute", top: 230, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        {cards.map((c, i) => (
          <div key={i} style={{ flex: 1, padding: 32, borderRadius: 18, background: COLORS.card, border: `3px solid ${c.c}`, borderTop: `10px solid ${c.c}` }}>
            <div style={{ color: c.c, fontSize: 44, fontWeight: 800, opacity: 0.9 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 31, fontWeight: 800, marginTop: 12 }}>{c.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 25, marginTop: 14, lineHeight: 1.6 }}>{c.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课程网站「二、智慧农业类」共 20 项案例，是 11 个分类里数量最多的一类</Note>
      </div>
    </Frame>
  );
};
