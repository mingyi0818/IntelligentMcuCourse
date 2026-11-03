import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s13 小结 + 下一讲
export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  const points = [
    "SFR 住在 0x80 – 0xFF，配置寄存器 = 配置硬件",
    "sfr 声明整字节 · sbit 声明单一位 · 地址被 8 整除才可位寻址",
    "P 口管 IO · TMOD+TCON 管定时器 · SBUF+SCON 管串口 · IE+IP 管中断",
    "控制的一次配好 · 数据的循环读写 · 状态的硬件置位软件清零",
  ];
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="小结" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1060, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        {points.map((p, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 18,
              alignItems: "center",
              padding: "20px 26px",
              borderRadius: 14,
              background: COLORS.card,
              border: `2px solid ${COLORS.primary}`,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: "50%",
                background: COLORS.accent,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 800,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.45 }}>{p}</div>
          </div>
        ))}
      </div>

      {/* 下一讲 */}
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 220, right: 110, width: 560, padding: 28, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800, letterSpacing: 3, marginBottom: 14 }}>下一讲预告</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>
          C51 编程语言
        </div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          把这些寄存器真正用起来：
          <br />
          数据类型、运算符、函数与中断写法
        </div>
      </div>

      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：打开 reg51.h，把 21 个 sfr 声明逐个对照地址地图认一遍</Note>
      </div>
    </Frame>
  );
};
