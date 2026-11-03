import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s3 案例一：宿舍智能电表
const CHAIN = [
  { t: "市电进线", c: "#c06060" },
  { t: "PZEM-004T\n计量模块", c: COLORS.green },
  { t: "单片机\n读数 · 显示", c: COLORS.accent },
  { t: "超功率\n自动断电", c: COLORS.orange },
  { t: "WiFi 上传\n管理平台", c: "#c586f0" },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="案例一 · 宿舍智能电表" />
      <svg width="1660" height="280" style={{ position: "absolute", top: 210, left: 110 }} fontFamily={FONT}>
        {CHAIN.map((n, i) => {
          const x = 30 + i * 330;
          const shown = Math.min(1, Math.max(0, (frame - 20 - i * 14) / 14));
          const lines = n.t.split("\n");
          return (
            <g key={i} opacity={shown}>
              {i > 0 && <line x1={x - 100} y1={100} x2={x + 6} y2={100} stroke="#8899aa" strokeWidth={3} />}
              <rect x={x} y={40} width={290} height={120} rx={14} fill="#1a2634" stroke={n.c} strokeWidth={3} />
              {lines.map((l, j) => (
                <text key={j} x={x + 145} y={j === 0 ? 92 : 122} fill={n.c} fontSize={25} fontWeight={700} textAnchor="middle">{l}</text>
              ))}
            </g>
          );
        })}
      </svg>
      <div style={{ ...fadeSlideUp(frame, 110), position: "absolute", top: 540, left: 110, right: 110, padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.6 }}>
          PZEM 模块串口上报 <b style={{ color: COLORS.green }}>电压 / 电流 / 功率 / 累计电量</b> ——
          一个模块解决测量问题，单片机只管读取、显示、判断、上传
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 140), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>超功率断电 = 阈值判断 + 继电器，智能家居一讲讲过的执行端知识直接搬来</Note>
      </div>
    </Frame>
  );
};
