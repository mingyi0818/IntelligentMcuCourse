import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s3 案例一：智能插座（架构链）
const CHAIN = [
  { t: "市电 220V", c: "#c06060" },
  { t: "继电器\n通断控制", c: COLORS.orange },
  { t: "PZEM-004T\n电能计量", c: COLORS.green },
  { t: "ESP32 主控", c: COLORS.accent },
  { t: "WiFi/MQTT\n云平台", c: "#c586f0" },
  { t: "手机小程序\n远程开关", c: "#e0c060" },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="案例一 · 智能插座系统（ESP32）" />
      <svg width="1660" height="300" style={{ position: "absolute", top: 210, left: 110 }} fontFamily={FONT}>
        {CHAIN.map((n, i) => {
          const x = 30 + i * 268;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 14) / 14));
          const lines = n.t.split("\n");
          return (
            <g key={i} opacity={shown}>
              {i > 0 && (
                <line x1={x - 40} y1={105} x2={x + 14} y2={105} stroke="#8899aa" strokeWidth={3} markerEnd="url(#arr)" />
              )}
              <rect x={x} y={45} width={200} height={120} rx={14} fill="#1a2634" stroke={n.c} strokeWidth={3} />
              {lines.map((l, j) => (
                <text key={j} x={x + 100} y={j === 0 ? 92 : 122} fill={n.c} fontSize={24} fontWeight={700} textAnchor="middle">
                  {l}
                </text>
              ))}
              {i === 2 && <text x={x + 100} y={150} fill={COLORS.muted} fontSize={18} textAnchor="middle">UART 上报</text>}
            </g>
          );
        })}
        <defs>
          <marker id="arr" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="none" stroke="#8899aa" strokeWidth={2} />
          </marker>
        </defs>
      </svg>
      <div style={{ ...fadeSlideUp(frame, 120), position: "absolute", top: 560, left: 110, right: 110, padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 8 }}>看点</div>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.6 }}>
          一个插座，<b style={{ color: COLORS.accent }}>串口、继电器、WiFi、云平台全占了</b> —— 计量芯片负责测量，单片机负责调度
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 150), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #1：主控 ESP32 · 通信 WiFi/MQTT · 难度 ★★★☆☆</Note>
      </div>
    </Frame>
  );
};
