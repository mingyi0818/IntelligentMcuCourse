import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s3 CH340 驱动安装
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="第一步：安装 CH340 驱动" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 210, left: 100, width: 900, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT }}>
        {[
          "官网下载 CH341SER 驱动并安装",
          "Type-C 线连接实验板与电脑",
          "打开设备管理器 → 端口（COM 和 LPT）",
          "记住多出来的 COM 号（如 COM3）",
        ].map((s, i) => (
          <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", padding: "18px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 27 }}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", top: 260, right: 110, width: 640, padding: 28, borderRadius: 16, background: COLORS.card, border: "2px solid #c06060", fontFamily: FONT }}>
        <div style={{ color: "#e8a0a0", fontSize: 26, fontWeight: 800 }}>没出现 COM 口？</div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 12, lineHeight: 1.6 }}>
          大概率是数据线的锅：很多 Type-C 线只有充电功能，不能传数据 —— 换一根线再试
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>这个 COM 号记下来 —— 串口助手和 STC-ISP 烧录都要用它</Note>
      </div>
    </Frame>
  );
};
