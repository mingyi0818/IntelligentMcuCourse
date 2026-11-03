import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 为什么单独讲
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="为什么单独讲能耗监测？" />
      <div style={{ ...staggerList(frame, 0, 18), position: "absolute", top: 230, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        {[
          { t: "真实需求", d: "双碳背景下，宿舍、实验室、机房都要计量", c: COLORS.green },
          { t: "最纯粹的数据采集", d: "没有复杂执行机构，重点全在测得准、传得稳", c: COLORS.accent },
          { t: "衔接后续课程", d: "数据存下来是数据库课题，分析起来是算法课题", c: COLORS.orange },
        ].map((c, i) => (
          <div key={i} style={{ flex: 1, padding: 32, borderRadius: 18, background: COLORS.card, border: `3px solid ${c.c}`, borderTop: `10px solid ${c.c}` }}>
            <div style={{ color: c.c, fontSize: 44, fontWeight: 800, opacity: 0.9 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 800, marginTop: 12, lineHeight: 1.35 }}>{c.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>{c.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>对应网站「十、数据采集与测控类」7 项，加上散布在各类里的电能计量案例（如智能插座 PZEM 方案）</Note>
      </div>
    </Frame>
  );
};
