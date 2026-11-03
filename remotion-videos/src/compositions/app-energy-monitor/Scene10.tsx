import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 总结（四类全部收尾）
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const cats = [
    { t: "智能家居", d: "13 项 · 五层骨架", c: COLORS.accent },
    { t: "智慧农业", d: "20 项 · 环境标定", c: COLORS.green },
    { t: "智能小车", d: "20+ 项 · 四层骨架", c: COLORS.orange },
    { t: "能耗监测", d: "数据采集教科书", c: "#c586f0" },
  ];
  return (
    <Frame label="应用案例 4 能耗监测">
      <SceneTitle title="小结 —— 四类案例全部讲完" />
      <div style={{ ...staggerList(frame, 0, 12), position: "absolute", top: 195, left: 100, width: 1620, display: "flex", gap: 18, fontFamily: FONT }}>
        {cats.map((c, i) => (
          <div key={i} style={{ flex: 1, padding: 24, borderRadius: 16, background: COLORS.card, border: `3px solid ${c.c}` }}>
            <div style={{ color: c.c, fontSize: 28, fontWeight: 800 }}>{c.t}</div>
            <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 8 }}>{c.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...staggerList(frame, 50, 14), position: "absolute", top: 400, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 16, fontFamily: FONT }}>
        <div style={{ padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
          <div style={{ color: COLORS.text, fontSize: 26 }}>能耗监测骨架：计量 → 采集 → 处理 → 传输 → 展示，数据层最强</div>
        </div>
        <div style={{ padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
          <div style={{ color: COLORS.text, fontSize: 26 }}>课程 ADC / 串口 / 定时器实验全部复用 —— 缺的只是把它们拼起来</div>
        </div>
        <div style={{ padding: "20px 26px", borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 28, fontWeight: 800 }}>
            131 个案例都在网站上 —— 选一个方向，做出你的作品。课程视频全部结束，实验室见！
          </div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 110), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>结课任务：从四类中任选一类，完成"五层/四层骨架图 + 模块清单 + 最小闭环方案"</Note>
      </div>
    </Frame>
  );
};
