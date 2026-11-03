import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 开中断 + 回显主循环
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="开闸 + 回显 —— EA、ES 与主循环" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 190, left: 100, width: 960 }}>
        <CodeBlock
          lang="C51"
          title="main() —— 开双闸 + 回显循环"
          code={"void main(void)\n{\n  UART_Init();\n  EA = 1;            // 总闸：全楼通电\n  ES = 1;            // 分闸：串口这层通电\n\n  while (1)\n  {\n    if (rx_flag)     // 有新数据？\n    {\n      rx_flag = 0;\n      sendByte(rx_data);   // 原样发回 = 回显\n    }\n  }\n}"}
          fontSize={24}
          lineHeight={1.5}
        />
      </div>
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 280, right: 110, width: 660, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.orange}`, fontFamily: FONT }}>
        <div style={{ color: "#e0c060", fontSize: 24, marginBottom: 14 }}>SFR 一讲的口诀在此兑现</div>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.7 }}>
          EA = 全楼总闸<br />
          ES = 串口电闸<br />
          <b style={{ color: COLORS.orange }}>两个都合上，串口中断才通</b>
        </div>
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 14 }}>
          忘写 EA = 1 是中断类实验第一大坑
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>回显（echo）是调试串口的万能手段：电脑发什么就回什么，通了就说明整条链路没问题</Note>
      </div>
    </Frame>
  );
};
