import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s13 四个常见问题
const ISSUES: { sym: string; title: string; cause: string; fix: string; color: string }[] = [
  {
    sym: "没反应",
    title: "按下什么都不发生",
    cause: "NVIC 里 EXTI15_10 没勾选，或触发沿选错",
    fix: "回 CubeMX 检查 NVIC 与 Falling edge",
    color: COLORS.red,
  },
  {
    sym: "翻多次",
    title: "按一次翻转好几次",
    cause: "抖动没有处理，几次抖动都触发了中断",
    fix: "加 0.1µF 电容或时间戳消抖",
    color: COLORS.orange,
  },
  {
    sym: "狂触发",
    title: "不停地进中断",
    cause: "上下拉配反了，引脚悬空电平乱跳",
    fix: "接 GND 的按键配 Pull-up",
    color: COLORS.yellow,
  },
  {
    sym: "卡死",
    title: "一按键系统就停",
    cause: "在中断里调用了 HAL_Delay",
    fix: "回调里只置标志，延时搬回主循环",
    color: COLORS.accent,
  },
];

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="常见问题">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="12 / 排错"
          title="四个现象，对应四个原因"
          sub="中断排错基本都在这几处打转"
          startFrame={frame}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginTop: 34,
          }}
        >
          {ISSUES.map((it, i) => (
            <div
              key={it.sym}
              style={{
                ...fadeSlideUp(frame, 26 + i * 18),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${it.color}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    background: `${it.color}22`,
                    border: `1px solid ${it.color}`,
                    borderRadius: 8,
                    padding: "5px 14px",
                    color: it.color,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {it.sym}
                </div>
                <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700 }}>{it.title}</div>
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 14, lineHeight: 1.5 }}>
                原因：{it.cause}
              </div>
              <div style={{ color: it.color, fontSize: 24, marginTop: 8, lineHeight: 1.5 }}>
                处理：{it.fix}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 112), marginTop: 28 }}>
          <Note color={COLORS.accent} frame={frame} start={112}>
            快速定位法：<span style={{ fontWeight: 700 }}>在回调第一行翻转一个引脚</span>，用万用表看有没有动作，就能判断中断到底进没进
          </Note>
        </div>
      </div>
    </Frame>
  );
};
