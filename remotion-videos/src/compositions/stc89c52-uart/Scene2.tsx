import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s2 硬件：TXD/RXD + CH340 翻译
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const nodes = [
    { t: "电脑 USB 口", c: "#e0c060" },
    { t: "CH340\n翻译官", c: COLORS.orange },
    { t: "单片机\nP3.1 TXD / P3.0 RXD", c: COLORS.accent },
  ];
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="硬件认识 —— 两根线 + 一个翻译官" />
      <svg width="1500" height="300" style={{ position: "absolute", top: 230, left: 140 }} fontFamily={FONT}>
        {nodes.map((n, i) => {
          const x = 40 + i * 500;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 14) / 14));
          const lines = n.t.split("\n");
          return (
            <g key={i} opacity={shown}>
              {i > 0 && <line x1={x - 160} y1={110} x2={x + 10} y2={110} stroke="#8899aa" strokeWidth={3} markerEnd="url(#ar2)" />}
              <rect x={x} y={40} width={340} height={140} rx={14} fill="#1a2634" stroke={n.c} strokeWidth={3} />
              {lines.map((l, j) => (
                <text key={j} x={x + 170} y={j === 0 ? 100 : 128} fill={n.c} fontSize={26} fontWeight={700} textAnchor="middle">{l}</text>
              ))}
            </g>
          );
        })}
        <defs>
          <marker id="ar2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
            <path d="M0,0 L8,3 L0,6" fill="none" stroke="#8899aa" strokeWidth={2} />
          </marker>
        </defs>
      </svg>
      <div style={{ ...fadeSlideUp(frame, 80), position: "absolute", top: 590, left: 140, right: 140, padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.orange}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.6 }}>
          电脑 USB 口不会说"串口话" —— <b style={{ color: COLORS.orange }}>CH340 芯片</b>负责双向翻译，
          实验板已焊好，一根 Type-C 线直连电脑
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 110), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>TXD = Transmit 发送（P3.1），RXD = Receive 接收（P3.0）</Note>
      </div>
    </Frame>
  );
};
