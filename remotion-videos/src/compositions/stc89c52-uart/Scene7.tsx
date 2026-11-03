import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s7 接收中断
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="接收 —— 中断号 4，读 SBUF，清 RI" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 190, left: 100, width: 960 }}>
        <CodeBlock
          lang="C51"
          title="串口中断服务函数"
          code={"unsigned char rx_data = 0;\nbit rx_flag = 0;\n\nvoid UART_ISR(void) interrupt 4\n{\n  if (RI)\n  {\n    rx_data = SBUF;   // 读走数据\n    RI = 0;           // 必须软件清零！\n    rx_flag = 1;      // 通知主循环\n  }\n}"}
          fontSize={25}
          lineHeight={1.55}
        />
      </div>
      <div style={{ ...staggerList(frame, 45, 12), position: "absolute", top: 220, right: 110, width: 660, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { t: "① 收完一字节", d: "硬件自动置 RI = 1，触发中断", c: COLORS.accent },
          { t: "② 中断里读走", d: "rx_data = SBUF", c: COLORS.orange },
          { t: "③ 清 RI", d: "不清就收不到下一个字节！", c: "#e87070" },
          { t: "④ 立个牌子", d: "rx_flag 告诉主循环有新数据", c: COLORS.green },
        ].map((x, i) => (
          <div key={i} style={{ padding: "16px 24px", borderRadius: 12, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 25, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 6 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>interrupt 4 —— C51 一讲背的中断号在这里用上了：外部中断偶数、定时器奇数、串口排最后</Note>
      </div>
    </Frame>
  );
};
