import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 案例二：实验室分路能耗监测（RS485 轮询）
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const nodes = ["插座 A 路", "插座 B 路", "照明路", "空调路"];
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="案例二 · 实验室分路能耗监测" />
      <svg width="1000" height="340" style={{ position: "absolute", top: 200, left: 110 }} fontFamily={FONT}>
        {nodes.map((s, i) => {
          const y = 24 + i * 78;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 12) / 12));
          return (
            <g key={i} opacity={shown}>
              <rect x={20} y={y} width={280} height={62} rx={12} fill="#1a2634" stroke={COLORS.green} strokeWidth={3} />
              <text x={160} y={y + 39} fill={COLORS.green} fontSize={24} fontWeight={700} textAnchor="middle">{s}</text>
              <line x1={300} y1={y + 31} x2={560} y2={y + 31} stroke="#8899aa" strokeWidth={2.5} />
            </g>
          );
        })}
        <line x1={560} y1={55} x2={560} y2={271} stroke={COLORS.accent} strokeWidth={5} />
        <text x={560} y={310} fill={COLORS.accent} fontSize={22} textAnchor="middle">RS485 总线 · 主机挨个点名读取</text>
        <line x1={560} y1={163} x2={760} y2={163} stroke="#8899aa" strokeWidth={2.5} />
        <rect x={760} y={113} width={220} height={100} rx={12} fill="#152a44" stroke={COLORS.accent} strokeWidth={3} />
        <text x={870} y={155} fill={COLORS.accent} fontSize={26} fontWeight={800} textAnchor="middle">主控</text>
        <text x={870} y={189} fill={COLORS.muted} fontSize={20} textAnchor="middle">屏幕 + 上云</text>
      </svg>
      <div style={{ ...staggerList(frame, 60, 14), position: "absolute", top: 210, right: 110, width: 640, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.orange}` }}>
          <div style={{ color: COLORS.orange, fontSize: 26, fontWeight: 800 }}>每路一个计量点</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 8, lineHeight: 1.5 }}>互感器或计量芯片，分类显示、按天出报表</div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 25, fontWeight: 800, lineHeight: 1.55 }}>
            技术要点：RS485 多机轮询 —— 水产养殖案例用过的同一套总线
          </div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>互感器方案不用接触强电 —— 测量端天然隔离，安全省心</Note>
      </div>
    </Frame>
  );
};
