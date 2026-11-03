import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 为什么是经典选题
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="为什么智能小车是经典选题？" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 230, left: 100, width: 1620, display: "flex", gap: 26, fontFamily: FONT }}>
        {[
          { t: "移动的综合实验台", d: "电机控制、传感器融合、路径决策、无线通信，全能在四个轮子上练", c: COLORS.green },
          { t: "调试看得见摸得着", d: "车跑偏了、撞墙了 —— 问题直观，迭代快", c: COLORS.accent },
          { t: "适合团队分工", d: "硬件、控制、感知可拆给不同成员，竞赛常青树", c: COLORS.orange },
        ].map((c, i) => (
          <div key={i} style={{ flex: 1, padding: 32, borderRadius: 18, background: COLORS.card, border: `3px solid ${c.c}`, borderTop: `10px solid ${c.c}` }}>
            <div style={{ color: c.c, fontSize: 44, fontWeight: 800, opacity: 0.9 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 800, marginTop: 12, lineHeight: 1.35 }}>{c.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>{c.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>对应网站「五、智能交通类」11 项 +「八、机器人与无人系统类」15 项，合计 20 多个相关案例</Note>
      </div>
    </Frame>
  );
};
