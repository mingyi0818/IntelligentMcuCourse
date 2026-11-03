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
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="选题建议三条" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 210, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 22, fontFamily: FONT }}>
        {[
          { n: "1", t: "从一路做起", d: "先精确测一路插座，再谈多路汇总 —— 贪多必失", c: COLORS.green },
          { n: "2", t: "计量方案量力选", d: "预算够用 PZEM 成品模块；想深入就玩互感器 + ADC 自己算有效值", c: COLORS.accent },
          { n: "3", t: "时间戳从第一天就记录", d: "数据带时间才有分析价值 —— 答辩时一张功耗曲线胜过千言万语", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "24px 30px", borderRadius: 16, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: x.c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, flexShrink: 0 }}>{x.n}</div>
            <div style={{ width: 400, color: x.c, fontSize: 29, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.5, flex: 1 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>一路插座 + 一周数据 + 一张曲线图，就足以支撑一次合格的课设答辩</Note>
      </div>
    </Frame>
  );
};
