import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 三个寄存器配置
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="串口初始化 —— 四行配置" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 190, left: 100, width: 960 }}>
        <CodeBlock
          lang="C51"
          title="UART_Init() —— 串口初始化"
          code={"TMOD = 0x20;   // 定时器1 · 模式2（8位自动重装）\nTH1 = 0xFA;    // 装初值 → 9600 bps\nTL1 = 0xFA;\nSCON = 0x50;   // 串口方式1 · 8位异步 · 允许接收\nTR1 = 1;       // 启动定时器1，串口跑起来"}
          fontSize={26}
          lineHeight={1.7}
        />
      </div>
      <div style={{ ...staggerList(frame, 40, 12), position: "absolute", top: 210, right: 110, width: 660, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { r: "TMOD = 0x20", d: "选定时器 1 模式 2", c: COLORS.orange },
          { r: "TH1/TL1 = 0xFA", d: "波特率初值", c: COLORS.green },
          { r: "SCON = 0x50", d: "方式 1 + 允许接收 REN=1", c: COLORS.accent },
          { r: "TR1 = 1", d: "启动开关合上", c: "#c586f0" },
        ].map((x, i) => (
          <div key={i} style={{ padding: "16px 24px", borderRadius: 12, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 26, fontWeight: 800, fontFamily: MONO }}>{x.r}</div>
            <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>对照 SFR 一讲：TMOD/TH1 属定时器家族，SCON 属串口家族 —— 四行就把两家人都请齐了</Note>
      </div>
    </Frame>
  );
};
