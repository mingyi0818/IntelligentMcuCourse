import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 选题建议
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="选题建议三条" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 210, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 22, fontFamily: FONT }}>
        {[
          { n: "1", t: "从大棚缩小到花盆", d: "一棵盆栽的养护系统，实验室就能完整演示 —— 场景缩小，技术不减", c: COLORS.green },
          { n: "2", t: "传感器选带校准的", d: "裸探头漂移严重，答辩时数据说不清会很被动", c: COLORS.accent },
          { n: "3", t: "执行器注意功率", d: "水泵和风机要用继电器或 MOS 管驱动，别直接接单片机引脚", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "24px 30px", borderRadius: 16, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: x.c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, flexShrink: 0 }}>{x.n}</div>
            <div style={{ width: 380, color: x.c, fontSize: 30, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.5, flex: 1 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>花盆方案 + 云平台 = 物联网课设；花盆方案 + 长期数据 = 数据分析课设 —— 一套硬件吃三个课</Note>
      </div>
    </Frame>
  );
};
