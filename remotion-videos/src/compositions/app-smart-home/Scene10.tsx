import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 小结 + 下一讲
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const points = [
    "智能家居 13 项案例已上网，标注主控 / 通信 / 难度",
    "共同骨架：感知 · 控制 · 执行 · 交互 · 通信 五层",
    "课程 20 个实验与五层一一对应，缺的只是集成经验",
    "选题口诀：主控别贪高 · 通信想清楚 · 先做最小闭环",
  ];
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="小结" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1060, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "20px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.45 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 240, right: 110, width: 560, padding: 28, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800, letterSpacing: 3, marginBottom: 14 }}>下一讲预告</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>应用案例 2<br />智慧农业</div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          大棚养护 · 云平台 · 水产养殖
          <br />
          单片机怎么进大棚
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：打开 ideas.html 智能家居类，选一个案例，按五层骨架写出它的模块清单</Note>
      </div>
    </Frame>
  );
};
