import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s4 案例二：智能语音台灯（STM32 + 串口指令 + PWM 调光）
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用案例 1 智能家居">
      <SceneTitle title="案例二 · 智能语音台灯（STM32）" />
      <div style={{ ...staggerList(frame, 0, 0), position: "absolute", top: 185, left: 100, width: 900 }}>
        <CodeBlock
          lang="HAL C"
          title="语音指令 → PWM 调光（骨架）"
          code={"// 语音模块经 USART2 发来指令\nif (rx_buf[0] == 0x01)        // \"调亮一点\"\n  duty = (duty >= 999) ? 999 : duty + 100;\nelse if (rx_buf[0] == 0x02)   // \"调暗一点\"\n  duty = (duty <= 100) ? 0 : duty - 100;\n\n__HAL_TIM_SET_COMPARE(&htim3,\n    TIM_CHANNEL_1, duty);"}
          fontSize={23}
          lineHeight={1.45}
        />
      </div>
      <div style={{ ...staggerList(frame, 40, 14), position: "absolute", top: 200, right: 110, width: 700, display: "flex", flexDirection: "column", gap: 18, fontFamily: FONT }}>
        <div style={{ padding: 24, borderRadius: 14, background: COLORS.card, border: "2px solid #556677" }}>
          <div style={{ color: "#9fc6ee", fontSize: 26, fontWeight: 800 }}>串口实验 → 收语音指令</div>
          <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 8 }}>stm32-printf 一讲的 USART 框架直接沿用</div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: COLORS.card, border: "2px solid #556677" }}>
          <div style={{ color: "#9fc6ee", fontSize: 26, fontWeight: 800 }}>呼吸灯实验 → PWM 无级调光</div>
          <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 8 }}>同一个 TIM3 + CCR，从自动呼吸变成语音可控</div>
        </div>
        <div style={{ padding: 24, borderRadius: 14, background: "#152a44", border: `3px solid ${COLORS.green}` }}>
          <div style={{ color: COLORS.green, fontSize: 27, fontWeight: 800 }}>两个实验拼起来，这个项目就成了</div>
        </div>
      </div>
      <div style={{ ...fadeSlideUp(frame, 95), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>ideas.html 案例 #5：STM32 + 语音识别模块，难度 ★★★☆☆ —— 课程实验复用率最高的案例之一</Note>
      </div>
    </Frame>
  );
};
