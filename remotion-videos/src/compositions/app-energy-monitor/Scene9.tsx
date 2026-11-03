import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 三个坑
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const pits = [
    { t: "强电安全", d: "带电操作是大忌", fix: "断电接线 + 外壳隔离" },
    { t: "采样不同步", d: "功率和电量对不上", fix: "定时器定采样周期，别用延时" },
    { t: "累计电量掉电丢失", d: "断一次电全白测", fix: "定期写入 Flash / 外部存储" },
  ];
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="三个最常见的坑" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 220, left: 100, width: 1620, display: "flex", gap: 24, fontFamily: FONT }}>
        {pits.map((p, i) => (
          <div key={i} style={{ flex: 1, padding: 28, borderRadius: 16, background: COLORS.card, border: "2px solid #c06060", borderTop: "8px solid #c06060" }}>
            <div style={{ color: "#e87070", fontSize: 38, fontWeight: 800 }}>{"①②③"[i]}</div>
            <div style={{ color: COLORS.text, fontSize: 29, fontWeight: 800, marginTop: 10 }}>{p.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.5 }}>{p.d}</div>
            <div style={{ color: COLORS.green, fontSize: 24, marginTop: 14 }}>{p.fix}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>再强调一次：涉及 220V 的实验一律先经老师确认接线 —— 安全第一</Note>
      </div>
    </Frame>
  );
};
