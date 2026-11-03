import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList, popIn } from "../_shared/anim";

// s4 P0-P3 端口寄存器
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const bit = Math.floor(frame / 20) % 2 === 0;
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="四大端口 P0–P3 —— 写 1 出高，写 0 出低" />
      <div style={{ position: "absolute", top: 180, left: 100, width: 820, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { n: "P0", a: "0x80", d: "开漏输出 · 需外接上拉电阻" },
          { n: "P1", a: "0x90", d: "通用 IO · 最省心" },
          { n: "P2", a: "0xA0", d: "通用 IO · 常用于地址总线" },
          { n: "P3", a: "0xB0", d: "双功能口 · 串口/定时器/中断复用" },
        ].map((p, i) => (
          <div
            key={p.n}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "18px 26px",
              borderRadius: 14,
              background: COLORS.card,
              border: `2px solid ${COLORS.primary}`,
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 34, fontWeight: 800, fontFamily: MONO, width: 90 }}>{p.n}</div>
            <div style={{ color: COLORS.muted, fontSize: 26, fontFamily: MONO, width: 110 }}>{p.a}</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>{p.d}</div>
          </div>
        ))}
      </div>

      {/* 右侧：读写行为演示 */}
      <div style={{ ...fadeSlideUp(frame, 40), position: "absolute", top: 190, right: 110, width: 760, padding: 26, borderRadius: 16, background: COLORS.card, border: "2px solid #3a4a60", fontFamily: FONT }}>
        <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 18 }}>写 P1 → 引脚电平（实时演示）</div>
        <div style={{ display: "flex", gap: 20, alignItems: "center", fontFamily: MONO }}>
          <div style={{ color: "#e8e8e8", fontSize: 30 }}>
            P1 = 0b<b style={{ color: bit ? COLORS.green : COLORS.orange }}>{bit ? "1" : "0"}</b>0000000
          </div>
        </div>
        <div style={{ marginTop: 18, display: "flex", gap: 18 }}>
          {["P1.7", "P1.6", "P1.5", "P1.4", "P1.3", "P1.2", "P1.1", "P1.0"].map((lbl, i) => (
            <div key={lbl} style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 10,
                  background: i === 7 ? (bit ? "#1f5c2e" : "#5c1f1f") : "#2a3340",
                  border: `2px solid ${i === 7 ? (bit ? COLORS.green : COLORS.orange) : "#44556a"}`,
                  boxShadow: i === 7 && bit ? "0 0 18px rgba(60,220,120,0.6)" : "none",
                }}
              />
              <div style={{ color: COLORS.muted, fontSize: 18, marginTop: 6, fontFamily: MONO }}>{lbl}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, color: COLORS.text, fontSize: 26 }}>
          {bit ? "P1.0 = 1 → 引脚输出高电平（绿灯亮）" : "P1.0 = 0 → 引脚输出低电平（红灯灭）"}
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>
          实验板映射：三个 LED → P3.5 / P3.6 / P3.7，按键 → P3.4，其实都在读写 0xB0（P3）这一个寄存器
        </Note>
      </div>
    </Frame>
  );
};
