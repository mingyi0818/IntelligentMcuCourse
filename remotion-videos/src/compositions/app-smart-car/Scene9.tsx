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
    { t: "PWM 频率选错", d: "低于 1 kHz 电机啸叫", fix: "一般选 10–20 kHz" },
    { t: "红外循迹怕光", d: "阳光/灯光干扰探头", fix: "现场答辩备遮光条" },
    { t: "超声波有盲区", d: "2 cm 以内读数不可信", fix: "急停逻辑加最小距离保护" },
  ];
  return (
    <Frame label="应用案例 3 智能小车">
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
        <Note>调车口诀：车抖查 PWM 频率 · 车瞎查探头光照 · 车撞查盲区保护</Note>
      </div>
    </Frame>
  );
};
