import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s12 常见坑（4个）
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const pits = [
    { n: "①", t: "忘了 EA = 1", d: "中断永远不进来，查半天其实总闸没开", fix: "开中断必写 EA=1 + 分开关" },
    { n: "②", t: "位寻址判断错", d: "地址不能被 8 整除的寄存器用了 sbit", fix: "TMOD 0x89 就不可位寻址" },
    { n: "③", t: "P0 没接上拉", d: "P0 是开漏输出，写 1 也没有高电平", fix: "外部接 10k 上拉电阻" },
    { n: "④", t: "读输入前没写 1", d: "准双向口读外部输入前要先写 1", fix: "读按键前先给该位写 1" },
  ];
  return (
    <Frame label="第3讲 特殊功能寄存器">
      <SceneTitle title="四个最常见的坑" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 190, left: 100, width: 1620, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, fontFamily: FONT }}>
        {pits.map((p, i) => (
          <div
            key={i}
            style={{
              padding: "22px 26px",
              borderRadius: 14,
              background: COLORS.card,
              border: "2px solid #c06060",
              display: "flex",
              gap: 20,
              alignItems: "flex-start",
            }}
          >
            <div style={{ color: "#e87070", fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{p.n}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: COLORS.text, fontSize: 28, fontWeight: 800 }}>{p.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 8, lineHeight: 1.45 }}>{p.d}</div>
              <div style={{ color: COLORS.green, fontSize: 22, marginTop: 8, fontFamily: MONO }}>✓ {p.fix}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 80), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>调试口诀：中断不进来 → 先查 EA；引脚不出高 → 先查 P0 上拉；位操作报错 → 先查地址能否被 8 整除</Note>
      </div>
    </Frame>
  );
};
