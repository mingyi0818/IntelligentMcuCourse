import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 案例三：搬运小车（AGV 缩小版）
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const steps = ["沿磁条/色带行驶", "到站停靠", "装载货物", "返回起点"];
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="案例三 · 自动货物搬运小车（AGV 缩小版）" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 230, left: 100, width: 1620, display: "flex", gap: 18, fontFamily: FONT }}>
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div style={{ flex: 1, padding: "26px 18px", borderRadius: 16, background: COLORS.card, border: `3px solid ${COLORS.accent}`, textAlign: "center" }}>
              <div style={{ color: COLORS.accent, fontSize: 34, fontWeight: 800 }}>{i + 1}</div>
              <div style={{ color: COLORS.text, fontSize: 25, marginTop: 10, fontWeight: 700 }}>{s}</div>
            </div>
            {i < steps.length - 1 && <div style={{ alignSelf: "center", color: "#8899aa", fontSize: 34 }}>→</div>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 65), position: "absolute", top: 460, left: 100, width: 1620, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.orange}`, fontFamily: FONT }}>
        <div style={{ color: "#e0c060", fontSize: 25, marginBottom: 10 }}>它考察的不是炫功能，而是</div>
        <div style={{ color: COLORS.text, fontSize: 29, fontWeight: 800 }}>
          系统可靠性 —— 连续运行不出错，比什么都重要
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>对应网站「六、工业与安防类」：基于 STM32 的自动货物搬运机器小车，车体可加机械臂或托盘</Note>
      </div>
    </Frame>
  );
};
