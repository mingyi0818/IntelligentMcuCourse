import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 案例二：云平台智能农业大棚
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 2 智慧农业">
      <SceneTitle title="案例二 · 云平台智能农业大棚" />
      <div style={{ ...staggerList(frame, 0, 14), position: "absolute", top: 195, left: 100, width: 1620, fontFamily: FONT }}>
        {[
          { t: "本地控制（保留）", d: "STM32/ESP32 + 传感器 + 执行器，断网也能跑", c: COLORS.green },
          { t: "数据上云（新增）", d: "温湿度曲线实时上云，手机远程查看与控制", c: COLORS.accent },
          { t: "图像识别（进阶）", d: "摄像头判断作物长势，属于加分项而非必需", c: COLORS.orange },
        ].map((x, i) => (
          <div key={i} style={{ display: "flex", gap: 24, alignItems: "center", padding: "24px 30px", borderRadius: 16, background: COLORS.card, border: `2px solid ${x.c}` }}>
            <div style={{ width: 380, color: x.c, fontSize: 29, fontWeight: 800 }}>{x.t}</div>
            <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.5, flex: 1 }}>{x.d}</div>
          </div>
        ))}
      </div>
      <div style={{ ...fadeSlideUp(frame, 60), position: "absolute", top: 560, left: 100, width: 1620, padding: 24, borderRadius: 14, background: "#2a2410", border: "2px solid #c0a040", fontFamily: FONT }}>
        <div style={{ color: "#e0c060", fontSize: 27, fontWeight: 800 }}>
          ⚠ 要记住：本地逻辑必须保留 —— 断网时，大棚不能停摆
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #17 / #18：云平台大棚与物联网蔬菜大棚，难度 ★★★☆☆–★★★★☆</Note>
      </div>
    </Frame>
  );
};
