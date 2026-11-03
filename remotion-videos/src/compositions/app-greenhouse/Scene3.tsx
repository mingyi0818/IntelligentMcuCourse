import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s3 案例一：大棚植物养护系统（三段式）
const CHAIN = [
  { t: "DHT11", d: "空气温湿度", c: COLORS.green },
  { t: "土壤湿度", d: "插入盆土", c: COLORS.green },
  { t: "光照传感器", d: "棚顶采光", c: COLORS.green },
  { t: "单片机", d: "轮询 · 阈值判断", c: COLORS.accent },
  { t: "水泵", d: "浇水", c: COLORS.orange },
  { t: "风机", d: "通风", c: COLORS.orange },
  { t: "补光灯", d: "补光", c: COLORS.orange },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="案例一 · 大棚植物养护系统（单片机）" />
      <svg width="1660" height="360" style={{ position: "absolute", top: 220, left: 110 }} fontFamily={FONT}>
        {/* 传感器列 */}
        {CHAIN.map((n, i) => {
          const isSense = i < 3, isCtrl = i === 3, isAct = i > 3;
          const col = isSense ? 0 : isCtrl ? 1 : 2;
          const row = isSense ? i : isAct ? i - 4 : 0;
          const x = 60 + col * 520;
          const y = isCtrl ? 140 : 30 + row * 110;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 12) / 12));
          return (
            <g key={i} opacity={shown}>
              <rect x={x} y={y} width={300} height={92} rx={12} fill="#1a2634" stroke={n.c} strokeWidth={3} />
              <text x={x + 150} y={y + 40} fill={n.c} fontSize={26} fontWeight={800} textAnchor="middle">{n.t}</text>
              <text x={x + 150} y={y + 70} fill={COLORS.muted} fontSize={20} textAnchor="middle">{n.d}</text>
              {isSense && <line x1={x + 300} y1={y + 46} x2={580} y2={186} stroke="#8899aa" strokeWidth={2.5} />}
              {isAct && <line x1={580} y1={186} x2={x} y2={y + 46} stroke="#8899aa" strokeWidth={2.5} />}
            </g>
          );
        })}
      </svg>
      <div style={{ ...fadeSlideUp(frame, 120), position: "absolute", top: 630, left: 110, right: 110, padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.6 }}>
          三段式结构：<b style={{ color: COLORS.green }}>传感器</b> → <b style={{ color: COLORS.accent }}>阈值判断</b> → <b style={{ color: COLORS.orange }}>执行器</b>，一目了然
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 150), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #16：基于单片机的大棚植物养护系统</Note>
      </div>
    </Frame>
  );
};
