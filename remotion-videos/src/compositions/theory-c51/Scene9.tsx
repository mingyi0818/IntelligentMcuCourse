import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s9 三个坑
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const pits = [
    { n: "①", t: "data 空间爆了", d: "低 128 字节放不下大数组", fix: "大表一律加 code 存 Flash" },
    { n: "②", t: "中断号写错", d: "程序看似正常，中断就是不触发", fix: "背熟 0/1/2/3/4" },
    { n: "③", t: "中断里调共享函数", d: "和主循环用同一个延时函数 → 时序错乱", fix: "中断里能不调函数就不调" },
  ];
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="三个最常见的坑" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1620, display: "flex", gap: 22, fontFamily: FONT }}>
        {pits.map((p, i) => (
          <div key={i} style={{ flex: 1, padding: 26, borderRadius: 16, background: COLORS.card, border: "2px solid #c06060", borderTop: "8px solid #c06060" }}>
            <div style={{ color: "#e87070", fontSize: 38, fontWeight: 800 }}>{p.n}</div>
            <div style={{ color: COLORS.text, fontSize: 28, fontWeight: 800, marginTop: 8 }}>{p.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 10, lineHeight: 1.5 }}>{p.d}</div>
            <div style={{ color: COLORS.green, fontSize: 23, marginTop: 12, fontFamily: MONO }}>✓ {p.fix}</div>
          </div>
        ))}
      </div>

      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>排查口诀：RAM 报错查 code · 中断不响查号码 · 时序诡异查中断里的函数调用</Note>
      </div>
    </Frame>
  );
};
