import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 五层骨架
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = [
    { t: "计量", d: "互感器 · 计量芯片 · 分压电阻", c: COLORS.green },
    { t: "采集", d: "ADC 定时采样 + 数字滤波", c: COLORS.accent },
    { t: "处理", d: "累加电量 · 阈值判断", c: COLORS.orange },
    { t: "传输", d: "RS485 / WiFi 上云", c: "#c586f0" },
    { t: "展示", d: "本地屏 + 云端报表", c: "#e0c060" },
  ];
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="通用骨架 —— 功夫都在测准和存好上" />
      <div style={{ ...staggerList(frame, 0, 13), position: "absolute", top: 195, left: 100, width: 1620, display: "flex", gap: 16, fontFamily: FONT }}>
        {layers.map((l, i) => (
          <React.Fragment key={i}>
            <div style={{ flex: 1, padding: 24, borderRadius: 16, background: COLORS.card, border: `3px solid ${l.c}`, borderTop: `10px solid ${l.c}` }}>
              <div style={{ color: l.c, fontSize: 30, fontWeight: 800 }}>{l.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 12, lineHeight: 1.5 }}>{l.d}</div>
            </div>
            {i < layers.length - 1 && <div style={{ alignSelf: "center", color: "#8899aa", fontSize: 30 }}>→</div>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", top: 520, left: 100, width: 1620, padding: 26, borderRadius: 16, background: "#152a44", border: `3px solid ${COLORS.accent}`, fontFamily: FONT }}>
        <div style={{ color: COLORS.text, fontSize: 28, lineHeight: 1.6 }}>
          与前几类相比：执行层最弱、<b style={{ color: COLORS.accent }}>数据层最强</b> ——
          这是它区别于家居 / 农业 / 小车的本质特征
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>数字滤波从滑动平均开始：一行代码，采样值立刻稳很多</Note>
      </div>
    </Frame>
  );
};
