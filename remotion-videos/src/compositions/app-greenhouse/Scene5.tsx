import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 案例三：智能水产养殖（RS485 总线）
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const sensors = ["溶解氧传感器", "pH 传感器", "水温传感器"];
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="案例三 · 智能水产养殖系统（STM32）" />
      <svg width="1000" height="330" style={{ position: "absolute", top: 200, left: 110 }} fontFamily={FONT}>
        {sensors.map((s, i) => {
          const y = 30 + i * 100;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 12) / 12));
          return (
            <g key={i} opacity={shown}>
              <rect x={20} y={y} width={300} height={72} rx={12} fill="#1a2634" stroke={COLORS.green} strokeWidth={3} />
              <text x={170} y={y + 44} fill={COLORS.green} fontSize={25} fontWeight={700} textAnchor="middle">{s}</text>
              <line x1={320} y1={y + 36} x2={560} y2={y + 36} stroke="#8899aa" strokeWidth={2.5} />
            </g>
          );
        })}
        {/* 485 总线 */}
        <line x1={560} y1={66} x2={560} y2={266} stroke={COLORS.accent} strokeWidth={5} />
        <text x={560} y={300} fill={COLORS.accent} fontSize={22} textAnchor="middle">RS485 差分总线（一根线挂多个从机）</text>
        <line x1={560} y1={166} x2={760} y2={166} stroke="#8899aa" strokeWidth={2.5} />
        <rect x={760} y={116} width={220} height={100} rx={12} fill="#152a44" stroke={COLORS.accent} strokeWidth={3} />
        <text x={870} y={158} fill={COLORS.accent} fontSize={26} fontWeight={800} textAnchor="middle">STM32 主控</text>
        <text x={870} y={192} fill={COLORS.muted} fontSize={20} textAnchor="middle">轮询读取</text>
      </svg>
      <div style={{ ...staggerList(frame, 50, 14), position: "absolute", top: 200, right: 110, width: 640, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 26, fontWeight: 800 }}>执行端</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 8, lineHeight: 1.5 }}>增氧机按溶氧阈值自动启停 · 投料机定时定量</div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 25, fontWeight: 800, lineHeight: 1.55 }}>
            亮点：RS485 抗干扰强、距离远 —— 工业现场标准做法
          </div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #14：基于 STM32 的智能水产养殖系统，难度 ★★★☆☆</Note>
      </div>
    </Frame>
  );
};
