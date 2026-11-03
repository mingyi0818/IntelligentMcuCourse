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
    "C51 = 标准 C + 三件套：存储区修饰符 / bit·sbit / interrupt",
    "data 快而小 · xdata 大而慢 · code 存 Flash 不占 RAM",
    "bit 开新变量 · sbit 起旧别名 · 中断号 0/1/2/3/4 要背",
    "共享变量加 volatile · 大表加 code · 精确延时用定时器",
  ];
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="小结" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1060, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "20px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, flexShrink: 0 }}>
              {i + 1}
            </div>
            <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.45 }}>{p}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 240, right: 110, width: 560, padding: 28, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800, letterSpacing: 3, marginBottom: 14 }}>下一讲预告</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>
          应用案例篇
        </div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          智能家居 · 智慧大棚
          <br />
          智能小车 · 能耗监测
          <br />
          用这块芯片做真正的作品
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：把流水灯骨架程序抄一遍并运行，标注出"三件套"各自的位置</Note>
      </div>
    </Frame>
  );
};
