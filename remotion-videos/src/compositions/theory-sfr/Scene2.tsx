import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 定义：RAM 两半 + 寄存器对应硬件
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const half = Math.min(1, Math.max(0, (frame - 40) / 30));
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="什么是 SFR？—— RAM 的上半层" />
      <div style={{ position: "absolute", top: 180, left: 100, width: 760, fontFamily: FONT }}>
        {/* RAM 分层图 */}
        <div style={{ ...fadeSlideUp(frame, 0), position: "relative" }}>
          <div
            style={{
              height: 150,
              borderRadius: 14,
              background: COLORS.card,
              border: "2px solid #3a4a60",
              display: "flex",
              alignItems: "center",
              padding: "0 30px",
              justifyContent: "space-between",
            }}
          >
            <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700 }}>普通内存区</div>
            <div style={{ color: COLORS.muted, fontSize: 26, fontFamily: MONO }}>0x00 – 0x7F</div>
            <div style={{ color: COLORS.muted, fontSize: 24 }}>低 128 字节 · 放变量</div>
          </div>
          <div
            style={{
              marginTop: 14,
              height: 210,
              borderRadius: 14,
              background: "#152a44",
              border: `3px solid ${COLORS.accent}`,
              display: "flex",
              alignItems: "center",
              padding: "0 30px",
              justifyContent: "space-between",
              boxShadow: `0 0 ${28 * half}px rgba(80,170,255,0.5)`,
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 34, fontWeight: 800 }}>SFR 区</div>
            <div style={{ color: "#9fc6ee", fontSize: 30, fontFamily: MONO }}>0x80 – 0xFF</div>
            <div style={{ color: "#9fc6ee", fontSize: 24 }}>高 128 字节 · 硬件寄存器</div>
          </div>
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), marginTop: 24, color: COLORS.text, fontSize: 30, lineHeight: 1.55 }}>
          每个 SFR 都对应一个具体的硬件部件：
          <br />
          <span style={{ color: COLORS.accent, fontWeight: 700 }}>配置寄存器 = 直接操控硬件</span>
        </div>
      </div>

      {/* 右侧：寄存器↔硬件 映射 */}
      <div
        style={{
          ...staggerList(frame, 30, 10),
          position: "absolute",
          top: 190,
          right: 110,
          width: 800,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {[
          { r: "P0 · P1 · P2 · P3", h: "四个 IO 端口", c: COLORS.green },
          { r: "TMOD · TCON", h: "两个定时器", c: COLORS.orange },
          { r: "SCON · SBUF", h: "串口收发", c: COLORS.accent },
          { r: "IE · IP", h: "中断系统", c: "#c586f0" },
        ].map((x, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "20px 26px",
              borderRadius: 14,
              background: COLORS.card,
              border: `2px solid ${x.c}`,
            }}
          >
            <div style={{ color: x.c, fontSize: 30, fontFamily: MONO, fontWeight: 700, width: 330 }}>{x.r}</div>
            <div style={{ color: COLORS.accent, fontSize: 28 }}>→</div>
            <div style={{ color: COLORS.text, fontSize: 28, fontWeight: 600 }}>{x.h}</div>
          </div>
        ))}
      </div>
    </Frame>
  );
};
