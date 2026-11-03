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
    "智慧农业 20 项案例已上网，是 11 类里数量最多的",
    "骨架：感知 · 决策 · 执行 · 管理，外加环境标定这一特色",
    "与智能家居技术同源，新增 ADC / 单总线模拟量采集",
    "选题口诀：盆栽代替大棚 · 传感器带校准 · 执行器看功率",
  ];
  return (
    <Frame label="应用案例 2 智慧农业">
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
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>应用案例 3<br />智能小车</div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          循迹 · 避障 · 泊车 · 搬运
          <br />
          移动的综合实验平台
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：设计一个"带回差的浇水逻辑"，写出伪代码并说明上下限怎么定</Note>
      </div>
    </Frame>
  );
};
