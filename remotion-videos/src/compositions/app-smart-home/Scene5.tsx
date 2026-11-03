import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 案例三：智能门锁安防
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { m: "指纹 / RFID 模块", r: "身份识别", c: COLORS.accent },
    { m: "舵机 / 电磁锁", r: "执行开锁", c: COLORS.orange },
    { m: "门磁传感器", r: "门状态检测", c: COLORS.green },
    { m: "蜂鸣器 + 推送", r: "异常报警", c: "#e07070" },
  ];
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="案例三 · 智能门锁安防系统" />
      <div style={{ ...staggerList(frame, 0, 12), position: "absolute", top: 190, left: 100, width: 860, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {rows.map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 27, fontWeight: 700, fontFamily: MONO, width: 340 }}>{x.m}</div>
            <div style={{ color: COLORS.accent, fontSize: 26 }}>→</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>{x.r}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 230, right: 110, width: 680, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.orange}`, fontFamily: FONT }}>
        <div style={{ color: "#e0c060", fontSize: 24, marginBottom: 14 }}>技术核心两条</div>
        <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.7 }}>
          ① 多传感器输入的<b style={{ color: COLORS.orange }}>判断逻辑</b>
          <br />
          ② 一条可靠的<b style={{ color: COLORS.orange }}>开锁执行链</b>
        </div>
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 16, lineHeight: 1.6 }}>
          中断、按键消抖、防误触发 ——
          <br />
          按键实验的技能在这里全部要用
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #3 / #4：门控安防与模块化门锁，难度 ★★☆☆☆–★★★☆☆</Note>
      </div>
    </Frame>
  );
};
