import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s3 地址地图（表格版）：常用寄存器 + 可位寻址规律
const REGS: { n: string; a: string; grp: string; bit: boolean }[] = [
  { n: "P0", a: "0x80", grp: "IO口", bit: true },
  { n: "TCON", a: "0x88", grp: "定时器", bit: true },
  { n: "TMOD", a: "0x89", grp: "定时器", bit: false },
  { n: "P1", a: "0x90", grp: "IO口", bit: true },
  { n: "SCON", a: "0x98", grp: "串口", bit: true },
  { n: "SBUF", a: "0x99", grp: "串口", bit: false },
  { n: "P2", a: "0xA0", grp: "IO口", bit: true },
  { n: "IE", a: "0xA8", grp: "中断", bit: true },
  { n: "P3", a: "0xB0", grp: "IO口", bit: true },
  { n: "IP", a: "0xB8", grp: "中断", bit: true },
  { n: "PSW", a: "0xD0", grp: "状态", bit: true },
  { n: "ACC", a: "0xE0", grp: "运算", bit: true },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="SFR 地址地图 —— 0x80 到 0xFF" />
      {/* 表格 */}
      <div style={{ ...staggerList(frame, 0, 5), position: "absolute", top: 180, left: 100, width: 1080, fontFamily: FONT }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {REGS.map((r, i) => (
            <div
              key={r.n}
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                background: r.bit ? "#16351f" : "#232c38",
                border: `2px solid ${r.bit ? COLORS.green : "#55606e"}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                paddingRight: 8,
              }}
            >
              <div style={{ color: r.bit ? COLORS.green : "#aabbcc", fontSize: 26, fontWeight: 800, fontFamily: MONO, width: 92 }}>{r.n}</div>
              <div style={{ color: COLORS.muted, fontSize: 21, fontFamily: MONO, width: 82 }}>{r.a}</div>
              <div style={{ color: COLORS.muted, fontSize: 20 }}>{r.grp}</div>
              <div style={{ marginLeft: "auto", fontSize: 22, color: r.bit ? COLORS.green : "#55606e" }}>{r.bit ? "位✓" : "—"}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, display: "flex", gap: 26, color: COLORS.muted, fontSize: 21 }}>
          <span><span style={{ color: COLORS.green }}>绿底「位✓」</span> = 地址能被 8 整除 → 可位寻址</span>
          <span>共 21 个常用 SFR，此处列出最核心的 12 个</span>
        </div>
      </div>

      {/* 右侧两条规律 */}
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 200, right: 110, width: 560, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: "#2a2410", border: "2px solid #c0a040" }}>
          <div style={{ color: "#e0c060", fontSize: 26, fontWeight: 800 }}>规律① 地址不连续</div>
          <div style={{ color: COLORS.text, fontSize: 23, marginTop: 10, lineHeight: 1.5 }}>空地址读之无意义</div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: "#16351f", border: `2px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 26, fontWeight: 800 }}>规律② 可位寻址</div>
          <div style={{ color: COLORS.text, fontSize: 23, marginTop: 10, lineHeight: 1.5 }}>
            地址 ÷8 整除 → 每一位可单独控制
            <br />
            例：P1 = 0x90 ✓ → P1 的 8 个引脚独立开关
          </div>
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>查法：想控制某硬件 → 先在地图里找到它的寄存器和地址 → 再决定用 sfr 还是 sbit</Note>
      </div>
    </Frame>
  );
};
