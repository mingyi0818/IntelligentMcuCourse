import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 三个坑
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const pits = [
    { t: "传感器受潮", d: "大棚湿度高，裸板几天就发霉", fix: "三防漆 + 防水盒" },
    { t: "DHT11 精度低", d: "±2℃ 误差对育苗不够用", fix: "重要场景换 DHT22 / SHT 系列" },
    { t: "浇水逻辑太天真", d: "湿度低就浇水 → 反复启停", fix: "加回差：低于下限开，高于上限停" },
  ];
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="三个最常见的坑" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 220, left: 100, width: 1620, display: "flex", gap: 24, fontFamily: FONT }}>
        {pits.map((p, i) => (
          <div key={i} style={{ flex: 1, padding: 28, borderRadius: 16, background: COLORS.card, border: "2px solid #c06060", borderTop: "8px solid #c06060" }}>
            <div style={{ color: "#e87070", fontSize: 38, fontWeight: 800 }}>{"①②③"[i]}</div>
            <div style={{ color: COLORS.text, fontSize: 29, fontWeight: 800, marginTop: 10 }}>{p.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.5 }}>{p.d}</div>
            <div style={{ color: COLORS.green, fontSize: 24, marginTop: 14 }}>{p.fix}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>回差控制是自动化基本功：空调、冰箱全是这个逻辑 —— 学一次用一辈子</Note>
      </div>
    </Frame>
  );
};
