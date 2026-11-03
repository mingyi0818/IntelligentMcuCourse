import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s9 完整数据流
const FLOW = [
  { t: "电脑发 'A'", c: "#e0c060" },
  { t: "CH340 翻译", c: COLORS.orange },
  { t: "RXD 收到", c: COLORS.accent },
  { t: "RI=1 · 进中断", c: COLORS.accent },
  { t: "读 SBUF 存变量", c: COLORS.green },
  { t: "主循环回显", c: COLORS.green },
  { t: "电脑收到 'A'", c: "#e0c060" },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.floor((frame - 30) / 25);
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="完整数据流 —— 一个字母 A 的旅程" />
      <svg width="1720" height="220" style={{ position: "absolute", top: 260, left: 100 }} fontFamily={FONT}>
        {FLOW.map((n, i) => {
          const x = 20 + i * 240;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 12) / 12));
          const lit = active >= i;
          return (
            <g key={i} opacity={shown}>
              {i > 0 && <line x1={x - 70} y1={80} x2={x + 4} y2={80} stroke="#8899aa" strokeWidth={3} />}
              <rect x={x} y={30} width={210} height={100} rx={12} fill={lit ? "#152a44" : "#1a2634"} stroke={n.c} strokeWidth={lit ? 4 : 2} />
              <text x={x + 105} y={88} fill={n.c} fontSize={23} fontWeight={700} textAnchor="middle">{n.t}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ ...fadeSlideUp(frame, 120), position: "absolute", top: 560, left: 100, right: 110, padding: 26, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.6 }}>
          上电 → 初始化 → 主循环待命 → 电脑发 A → 中断收 → 主循环发回 → 电脑见 A
          <br />
          <b style={{ color: COLORS.accent }}>整条链路任何一环断了，回显都会沉默</b>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 150), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>逐环排查法：先看 CH340 有没有反应，再查 RI 有没有置位，最后查主循环</Note>
      </div>
    </Frame>
  );
};
