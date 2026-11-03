import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 位寻址演示：P3=0xDF 对比 LED1=0
const BITS = [1, 1, 0, 1, 1, 1, 1, 1]; // 0xDF = 1101 1111，第5位(bit5)为0

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="位寻址为什么香？—— 两种写法对比" />
      {/* 写法一 */}
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 180, left: 100, width: 830, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: "#2a1d1d", border: "2px solid #a05050" }}>
          <div style={{ color: "#e8a0a0", fontSize: 26, fontWeight: 700, marginBottom: 14 }}>写法①：整字节赋值 P3 = 0xDF</div>
          <div style={{ display: "flex", gap: 14, alignItems: "center", fontFamily: MONO }}>
            <span style={{ color: "#e8e8e8", fontSize: 26 }}>0xDF =</span>
            {BITS.map((b, i) => (
              <div
                key={i}
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 800,
                  background: b ? "#33404f" : "#5c2a2a",
                  border: `2px solid ${b ? "#556677" : "#c06060"}`,
                  color: b ? "#aabbcc" : "#ff9090",
                }}
              >
                {b}
              </div>
            ))}
          </div>
          <div style={{ color: "#e8a0a0", fontSize: 24, marginTop: 14, lineHeight: 1.5 }}>
            只想让 P3.5 灯灭，却把其他 7 位都算进去了 —— 改错一位就出事故
          </div>
        </div>

        {/* 写法二 */}
        <div style={{ ...staggerList(frame, 30, 0), marginTop: 20, padding: 24, borderRadius: 14, background: "#1d2a1d", border: `2px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 26, fontWeight: 700, marginBottom: 12 }}>写法②：位操作 LED1 = 0</div>
          <div style={{ fontFamily: MONO, fontSize: 28, color: "#e8e8e8" }}>
            <span style={{ color: "#c586f0" }}>LED1</span> = 0; <span style={{ color: COLORS.muted }}>// 只动 P3.5 这一位</span>
          </div>
          <div style={{ color: COLORS.green, fontSize: 24, marginTop: 12 }}>其他引脚纹丝不动 ✓</div>
        </div>
      </div>

      {/* 右侧口诀 */}
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 220, right: 110, width: 700, padding: 30, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}` }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 18, letterSpacing: 2 }}>口诀</div>
        <div style={{ color: COLORS.text, fontSize: 34, fontWeight: 800, lineHeight: 1.7 }}>
          整体写字节 → 用 <span style={{ color: COLORS.orange }}>sfr</span>
          <br />
          单独控一位 → 用 <span style={{ color: COLORS.green }}>sbit</span>
        </div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 18 }}>
          这就是课程代码里到处是 sbit 的原因
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>0xDF 里"第 5 位"从 0 数起：bit0 是最低位，P3^5 对应从右往左第 6 格</Note>
      </div>
    </Frame>
  );
};
