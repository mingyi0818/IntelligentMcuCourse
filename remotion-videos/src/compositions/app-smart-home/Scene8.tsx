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
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="选题建议三条" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 210, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 22, fontFamily: FONT }}>
        {[
          { n: "1", t: "主控别贪高", d: "只用开关和显示 → STC89C52 够用；要联网或语音 → STM32 / ESP32", c: COLORS.green },
          { n: "2", t: "通信想清楚", d: "WiFi 走家庭路由 · 蓝牙直连手机；别为时髦上 4G 模组，成本翻几倍", c: COLORS.accent },
          { n: "3", t: "先做最小闭环", d: "一个传感器 + 一路执行器先跑通，再逐步加功能 —— 别一上来铺满五层", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "24px 30px", borderRadius: 16, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: x.c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, flexShrink: 0 }}>
              {x.n}
            </div>
            <div style={{ width: 320, color: x.c, fontSize: 30, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.5, flex: 1 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>最小闭环跑通的那一刻，你就有了能演示的成果 —— 之后每加一个功能都是加分项</Note>
      </div>
    </Frame>
  );
};
