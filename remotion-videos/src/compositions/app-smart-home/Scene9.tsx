import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 三个坑
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const pits = [
    { t: "继电器驱动不动", d: "单片机引脚带不动线圈", fix: "加三极管 / 驱动芯片" },
    { t: "市电安全", d: "强电部分必须隔离", fix: "调试用低压灯珠代替市电" },
    { t: "WiFi 断线无兜底", d: "云一断家就瘫", fix: "本地控制逻辑独立工作" },
  ];
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="三个最常见的坑" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 220, left: 100, width: 1620, display: "flex", gap: 24, fontFamily: FONT }}>
        {pits.map((p, i) => (
          <div key={i} style={{ flex: 1, padding: 28, borderRadius: 16, background: COLORS.card, border: "2px solid #c06060", borderTop: "8px solid #c06060" }}>
            <div style={{ color: "#e87070", fontSize: 38, fontWeight: 800 }}>{"①②③"[i]}</div>
            <div style={{ color: COLORS.text, fontSize: 29, fontWeight: 800, marginTop: 10 }}>{p.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.5 }}>{p.d}</div>
            <div style={{ color: COLORS.green, fontSize: 24, marginTop: 14, fontFamily: MONO }}>✓ {p.fix}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>涉及 220V 的调试一律先经老师确认接线 —— 安全永远排在功能前面</Note>
      </div>
    </Frame>
  );
};
