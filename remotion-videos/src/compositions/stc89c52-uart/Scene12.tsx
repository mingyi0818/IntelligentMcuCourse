import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s12 小结 + 下一讲
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  const points = [
    "硬件：CH340 负责 USB ↔ 串口互译，驱动装好认 COM 号",
    "配置：TMOD+TH1 定波特率 · SCON 选方式 · TR1 启动",
    "发送写 SBUF 等 TI · 接收进中断清 RI · EA/ES 双闸全开",
    "联调：串口助手参数与代码一致，见到回显即成功",
  ];
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="小结" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 200, left: 100, width: 1060, display: "flex", flexDirection: "column", gap: 20, fontFamily: FONT }}>
        {points.map((p, i) => (
          <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", padding: "20px 26px", borderRadius: 14, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: COLORS.accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
            <div style={{ color: COLORS.text, fontSize: 27, lineHeight: 1.45 }}>{p}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 70), position: "absolute", top: 240, right: 110, width: 560, padding: 28, borderRadius: 18, background: "#152a44", border: `3px solid ${COLORS.orange}` }}>
        <div style={{ color: COLORS.orange, fontSize: 24, fontWeight: 800, letterSpacing: 3, marginBottom: 14 }}>下一讲预告</div>
        <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 800, lineHeight: 1.4 }}>STM32 点灯</div>
        <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.6 }}>
          CubeMX → MDK-ARM 全流程
          <br />
          换一块板子，换一套工具
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 100), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>课后任务：把回显程序改成"收到 A 亮 P3.5 灯、收到 B 灭灯"，串口就能遥控实验板了</Note>
      </div>
    </Frame>
  );
};
