import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s6 五层骨架
const LAYERS = [
  { t: "感知层", d: "传感器收数据", ex: "温湿度 · 门磁 · 人体红外", c: COLORS.green },
  { t: "控制层", d: "单片机做判断", ex: "阈值判断 · 联动规则", c: COLORS.accent },
  { t: "执行层", d: "动手干活", ex: "继电器 · 舵机 · PWM 调光", c: COLORS.orange },
  { t: "交互层", d: "人对设备", ex: "按键 · 屏幕 · 语音", c: "#c586f0" },
  { t: "通信层", d: "设备对手机", ex: "WiFi · 蓝牙 · 云平台", c: "#e0c060" },
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="共同骨架 —— 任何智能家居都往这五层里填模块" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 190, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 14, fontFamily: FONT }}>
        {LAYERS.map((l, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, padding: "16px 28px", borderRadius: 14, background: COLORS.card, border: `2px solid ${l.c}` }}>
            <div style={{ width: 150, color: l.c, fontSize: 29, fontWeight: 800 }}>{l.t}</div>
            <div style={{ width: 300, color: COLORS.text, fontSize: 25 }}>{l.d}</div>
            <div style={{ color: COLORS.muted, fontSize: 24, fontFamily: "Consolas, monospace" }}>{l.ex}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 85), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>选题方法：想好每一层放什么模块，五层填满，方案就成形了</Note>
      </div>
    </Frame>
  );
};
