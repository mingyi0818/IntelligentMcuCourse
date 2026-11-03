import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s8 选题建议
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 3 智能小车">
      <SceneTitle title="选题建议三条" />
      <div style={{ ...staggerList(frame, 0, 16), position: "absolute", top: 210, left: 100, width: 1620, display: "flex", flexDirection: "column", gap: 22, fontFamily: FONT }}>
        {[
          { n: "1", t: "底盘买现成的", d: "自己焊车架费时且跑不直 —— 把精力留给控制和感知", c: COLORS.green },
          { n: "2", t: "供电认真设计", d: "电机启动电流大，单片机独立稳压供电，否则动不动复位", c: COLORS.accent },
          { n: "3", t: "加状态指示", d: "几个 LED 标明循迹/避障状态 —— 调试效率翻倍", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "24px 30px", borderRadius: 16, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: x.c, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, flexShrink: 0 }}>{x.n}</div>
            <div style={{ width: 340, color: x.c, fontSize: 30, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.5, flex: 1 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 75), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>小车项目最大的时间黑洞是机械和供电 —— 这两条建议能帮你省下一半时间</Note>
      </div>
    </Frame>
  );
};
