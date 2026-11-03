import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 发送一个字节
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="发送 —— 写 SBUF，等 TI，清 TI" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 190, left: 100, width: 960 }}>
        <CodeBlock
          lang="C51"
          title="sendByte() —— 发送一个字节"
          code={"void sendByte(unsigned char dat)\n{\n  SBUF = dat;        // 写进发送缓冲 → 硬件自动逐位发出\n  while (!TI);       // 等【发完】标志\n  TI = 0;            // 软件清零，准备下一字节\n}"}
          fontSize={26}
          lineHeight={1.65}
        />
      </div>
      <div style={{ ...fadeSlideUp(frame, 50), position: "absolute", top: 250, right: 110, width: 660, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 14 }}>SBUF 一址两用（SFR 一讲讲过）</div>
        <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.8 }}>
          写 SBUF → 启动发送<br />
          读 SBUF → 取走接收<br />
          <span style={{ color: COLORS.accent }}>靠读/写方向区分</span>
        </div>
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 16 }}>
          TI 是发送完标志：硬件置 1，软件清 0
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>以后所有"打印输出"，底层都是这个几行的小函数</Note>
      </div>
    </Frame>
  );
};
