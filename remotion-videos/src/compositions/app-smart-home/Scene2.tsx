import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 为什么适合入门
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const cards = [
    { t: "需求人人熟悉", d: "开关灯、控温、安防 —— 场景不用解释，答辩省力气", c: COLORS.green },
    { t: "硬件门槛低", d: "继电器、传感器、WiFi 模块全是廉价通用件", c: COLORS.accent },
    { t: "技术链完整", d: "感知、控制、通信、交互一个不少，串起全部课程实验", c: COLORS.orange },
  ];
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="为什么智能家居适合入门选题？" />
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
        <Note>课程网站「一、智能家居类」共 13 项案例，每项标注主控、通信方式与难度星级</Note>
      </div>
    </Frame>
  );
};
