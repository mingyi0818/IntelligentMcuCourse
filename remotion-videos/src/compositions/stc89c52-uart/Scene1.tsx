import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实验 串口通信与 CH340">
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 100px", fontFamily: FONT }}>
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          单片机原理及应用 · STC 实验
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 82, fontWeight: 800, lineHeight: 1.16 }}>
          串口通信与 CH340 实战
          <br />
          让单片机和电脑对话
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          波特率计算 · SCON 配置 · 中断接收回显 · 串口助手联调
        </div>
        <div style={{ ...fadeSlideUp(frame, 30), position: "absolute", bottom: 90, left: 100, borderLeft: `4px solid ${COLORS.accent}`, paddingLeft: 20, display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>主讲：曾镜源</div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>嘉应学院计算机学院</div>
        </div>
      </div>
    </Frame>
  );
};
