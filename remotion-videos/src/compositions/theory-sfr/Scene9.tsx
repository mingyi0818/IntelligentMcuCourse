import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 IE / IP 中断系统
const IE_BITS = [
  { n: "EA", d: "总开关", c: COLORS.orange },
  { n: "—", d: "保留", c: "#556" },
  { n: "ET2", d: "定时器2（52 才有）", c: "#667" },
  { n: "ES", d: "串口", c: COLORS.accent },
  { n: "ET1", d: "定时器1", c: COLORS.orange },
  { n: "EX1", d: "外部中断1", c: COLORS.green },
  { n: "ET0", d: "定时器0", c: COLORS.orange },
  { n: "EX0", d: "外部中断0", c: COLORS.green },
];

export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="IE 与 IP —— 中断的总闸与优先级" />
      {/* IE 8位表 */}
      <div style={{ ...staggerList(frame, 0, 6), position: "absolute", top: 180, left: 100, width: 1200, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 26, marginBottom: 12 }}>
          IE @ 0xA8 —— 中断允许寄存器（<b style={{ fontFamily: MONO, color: COLORS.orange }}>EA</b> 在最高位）
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {IE_BITS.map((b, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                padding: "16px 8px",
                borderRadius: 10,
                background: COLORS.card,
                border: `2px solid ${b.c}`,
                textAlign: "center",
              }}
            >
              <div style={{ color: b.c, fontSize: 26, fontWeight: 800, fontFamily: MONO }}>{b.n}</div>
              <div style={{ color: COLORS.muted, fontSize: 18, marginTop: 8 }}>{b.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 规则卡片 */}
      <div style={{ ...staggerList(frame, 40, 14), position: "absolute", top: 420, left: 100, width: 1200, display: "flex", gap: 20, fontFamily: FONT }}>
        <div style={{ flex: 1, padding: 22, borderRadius: 14, background: "#2a2410", border: "2px solid #c0a040" }}>
          <div style={{ color: "#e0c060", fontSize: 26, fontWeight: 800 }}>IP @ 0xB8 —— 中断优先级</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 10, lineHeight: 1.5 }}>
            某一位置 1 → 该中断升为高优先级，可打断低优先级中断
          </div>
        </div>
        <div style={{ flex: 1, padding: 22, borderRadius: 14, background: "#2a1d1d", border: "2px solid #c06060" }}>
          <div style={{ color: "#e8a0a0", fontSize: 26, fontWeight: 800 }}>复位后 IE = 全 0</div>
          <div style={{ color: COLORS.text, fontSize: 24, marginTop: 10, lineHeight: 1.5 }}>
            所有中断默认关闭 —— 想用哪个，总闸 EA 和分闸都要自己打开
          </div>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>五个分开关：EX0 / ET0 / EX1 / ET1 / ES —— 对应按键、定时器、串口等五路中断源</Note>
      </div>
    </Frame>
  );
};
