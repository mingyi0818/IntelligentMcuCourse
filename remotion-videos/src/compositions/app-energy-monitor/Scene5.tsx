import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s5 案例三：光伏板监测节点
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="案例三 · 光伏板监测节点（新能源方向）" />
      <div style={{ ...staggerList(frame, 0, 12), position: "absolute", top: 200, left: 100, width: 860, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        {[
          { m: "电压采样", r: "电阻分压", c: COLORS.green },
          { m: "电流采样", r: "分流电阻 / 霍尔传感器", c: COLORS.accent },
          { m: "STM32 ADC", r: "定时采样 · 算功率与发电量", c: COLORS.orange },
          { m: "光照传感器", r: "评估发电效率", c: "#c586f0" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ color: x.c, fontSize: 26, fontWeight: 700, width: 300 }}>{x.m}</div>
            <div style={{ color: COLORS.accent, fontSize: 26 }}>→</div>
            <div style={{ color: COLORS.text, fontSize: 25 }}>{x.r}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 260, right: 110, width: 660, padding: 30, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.green}`, fontFamily: FONT }}>
        <div style={{ color: "#9fc6ee", fontSize: 24, marginBottom: 14 }}>定位</div>
        <div style={{ color: COLORS.text, fontSize: 28, lineHeight: 1.65 }}>
          <b style={{ color: COLORS.green }}>ADC 采样 + 数据统计</b>
          <br />
          的完整练习
        </div>
        <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 14, lineHeight: 1.6 }}>
          数据上云做长期记录 ——
          <br />
          一张发电量曲线胜过千言万语
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>想更进阶：加 PWM 做 MPPT 最大功率点跟踪 —— 毕设级别的加分项</Note>
      </div>
    </Frame>
  );
};
