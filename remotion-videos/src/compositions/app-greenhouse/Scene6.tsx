import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 四层骨架 + 农业特色
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = [
    { t: "感知", d: "温湿度 · 土壤 · 水质传感器布点", c: COLORS.green },
    { t: "决策", d: "阈值判断或简单联动规则", c: COLORS.accent },
    { t: "执行", d: "水泵 · 风机 · 补光灯 · 增氧机", c: COLORS.orange },
    { t: "管理", d: "本地屏幕 + 云端平台", c: "#c586f0" },
  ];
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="共同骨架 —— 感知 · 决策 · 执行 · 管理" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 195, left: 100, width: 1620, display: "flex", gap: 20, fontFamily: FONT }}>
        {layers.map((l, i) => (
          <div key={i} style={{ flex: 1, padding: 26, borderRadius: 16, background: COLORS.card, border: `3px solid ${l.c}`, borderTop: `10px solid ${l.c}` }}>
            <div style={{ color: l.c, fontSize: 32, fontWeight: 800 }}>{l.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.55 }}>{l.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 65), position: "absolute", top: 500, left: 100, width: 1620, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 25, marginBottom: 10 }}>农业项目比家居多出的一层</div>
        <div style={{ color: COLORS.text, fontSize: 29, lineHeight: 1.6 }}>
          <b style={{ color: COLORS.accent }}>环境参数标定</b> —— 土壤湿度多少算"干"？必须拿实物实测，不能拍脑袋
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>标定数据记进实验报告 —— 这是农业类项目答辩时最有说服力的部分</Note>
      </div>
    </Frame>
  );
};
