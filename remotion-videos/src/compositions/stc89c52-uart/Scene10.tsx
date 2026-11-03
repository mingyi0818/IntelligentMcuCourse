import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s10 串口助手联调
export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = ["发送: 41        [HEX]", "接收: 41", "发送: A         [文本]", "接收: A"];
  return (
    <Frame label="实验 串口通信与 CH340">
      <SceneTitle title="串口助手联调 —— 见到回显即成功" />
      <div style={{ ...staggerList(frame, 0, 12), position: "absolute", top: 200, left: 100, width: 820, display: "flex", flexDirection: "column", gap: 14, fontFamily: FONT }}>
        {[
          { k: "COM 口", v: "设备管理器里那个号" },
          { k: "波特率", v: "9600（与代码一致！）" },
          { k: "数据位 / 校验 / 停止位", v: "8 / 无 / 1" },
          { k: "打开串口 → 发送", v: "看接收区回显" },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 24px", borderRadius: 12, background: COLORS.card, border: `2px solid ${COLORS.primary}` }}>
            <div style={{ color: COLORS.accent, fontSize: 25, fontWeight: 800, width: 320 }}>{x.k}</div>
            <div style={{ color: COLORS.text, fontSize: 25 }}>{x.v}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 55), position: "absolute", top: 240, right: 110, width: 660, padding: 26, borderRadius: 14, background: "#0d1117", border: "2px solid #33445c", fontFamily: MONO }}>
        <div style={{ color: "#667788", fontSize: 20, marginBottom: 12 }}>串口助手 · 会话窗口</div>
        {rows.map((r, i) => (
          <div key={i} style={{ fontSize: 24, lineHeight: 2, color: i % 2 === 0 ? "#7ec699" : "#e0c060" }}>
            {r}
          </div>
        ))}
        <div style={{ fontSize: 22, color: "#8899aa", marginTop: 10 }}>▮</div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>收不到先查两处：COM 口对不对、波特率是否和代码一致 —— 九成问题在这两个</Note>
      </div>
    </Frame>
  );
};
