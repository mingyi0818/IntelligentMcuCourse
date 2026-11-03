import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s3 案例一：循迹避障小车
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="案例一 · 循迹避障小车（所有人的第一辆车）" />
      <div style={{ ...staggerList(frame, 0, 12), position: "absolute", top: 195, left: 100, width: 900, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { m: "红外对管 ×2", r: "贴地检测黑线", c: COLORS.green },
          { m: "超声波模块", r: "测前方距离", c: COLORS.accent },
          { m: "STM32 PWM ×2", r: "驱动两路电机", c: COLORS.orange },
          { m: "差速转向", r: "左右轮速不同 → 转弯", c: "#c586f0" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 27, fontWeight: 700, width: 330 }}>{x.m}</div>
            <div style={{ color: COLORS.accent, fontSize: 26 }}>→</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>{x.r}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 250, right: 110, width: 660, padding: 28, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.orange}`, fontFamily: FONT }}>
        <div style={{ color: "#e0c060", fontSize: 24, marginBottom: 14 }}>技术核心</div>
        <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.7 }}>
          PWM 调速 ——
          <br />
          <b style={{ color: COLORS.orange }}>呼吸灯实验的放大版</b>
        </div>
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 14, lineHeight: 1.6 }}>
          同一个定时器输出，
          <br />
          从调光亮度变成车轮转速
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>循迹 = 比较左右探头状态；避障 = 距离低于阈值刹车 —— 两段 if 搞定</Note>
      </div>
    </Frame>
  );
};
