import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 串口家族 SBUF / SCON + EA/ES 双闸
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const on = frame % 50 < 30;
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="串口家族 —— SBUF 收发、SCON 配置" />
      <div style={{ position: "absolute", top: 180, left: 100, width: 860, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT }}>
        {/* SBUF 一址两用 */}
        <div style={{ ...staggerList(frame, 0, 0), padding: 24, borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.accent}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>SBUF @ 0x99</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>收发缓冲区 · 一址两用</div>
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 16 }}>
            <div style={{ flex: 1, padding: "14px 18px", borderRadius: 10, background: "#1d2a1d", border: "2px solid #4a8a55", color: COLORS.green, fontSize: 25, fontFamily: MONO }}>
              写 SBUF → 启动发送
            </div>
            <div style={{ flex: 1, padding: "14px 18px", borderRadius: 10, background: "#2a1d2a", border: "2px solid #8a55a0", color: "#c586f0", fontSize: 25, fontFamily: MONO }}>
              读 SBUF → 取走接收
            </div>
          </div>
          <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 12 }}>两个物理独立的寄存器，共用同一个地址 —— 靠读/写方向区分</div>
        </div>

        <div style={{ ...staggerList(frame, 30, 0), padding: 24, borderRadius: 14, background: COLORS.card, border: "2px solid #3a4a60" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ color: COLORS.orange, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>SCON @ 0x98</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>串口控制寄存器</div>
          </div>
          <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 10 }}>配置工作方式（方式1 最常用）· 允许接收位 REN · 收完标志 RI · 发完标志 TI</div>
        </div>
      </div>

      {/* 右侧：双闸开关 */}
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 210, right: 110, width: 640, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 18 }}>串口中断要过两道闸（IE 寄存器）</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 46, height: 46, borderRadius: 8, background: on ? COLORS.green : "#33404f", display: "flex", alignItems: "center", justifyContent: "center", color: on ? "#fff" : "#778", fontSize: 24, fontWeight: 800 }}>
              {on ? "1" : "0"}
            </div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>
              <b style={{ fontFamily: MONO, color: COLORS.green }}>EA</b> 总闸 · 全楼总电源
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 46, height: 46, borderRadius: 8, background: on ? COLORS.green : "#33404f", display: "flex", alignItems: "center", justifyContent: "center", color: on ? "#fff" : "#778", fontSize: 24, fontWeight: 800 }}>
              {on ? "1" : "0"}
            </div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>
              <b style={{ fontFamily: MONO, color: COLORS.green }}>ES</b> 分闸 · 串口这一层的电闸
            </div>
          </div>
        </div>
        <div style={{ color: COLORS.accent, fontSize: 25, marginTop: 18, fontWeight: 700 }}>
          两个都合上，串口中断才通
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>printf 重定向实验里，最终就是往 SBUF 里塞字符 —— 一切串口数据的必经之路</Note>
      </div>
    </Frame>
  );
};
