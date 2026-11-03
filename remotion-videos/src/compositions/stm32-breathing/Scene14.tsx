import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s14 四个常见问题
const ISSUES: { sym: string; title: string; cause: string; fix: string; color: string }[] = [
  {
    sym: "灯不亮",
    title: "完全没有亮度",
    cause: "漏了 HAL_TIM_PWM_Start，或 LED 方向接反",
    fix: "补上启动函数，检查 LED 正负极",
    color: COLORS.red,
  },
  {
    sym: "一直最亮",
    title: "亮度不变",
    cause: "CCR 没有被真正修改，写到了错误的通道",
    fix: "确认通道号是 TIM_CHANNEL_1",
    color: COLORS.orange,
  },
  {
    sym: "看到闪烁",
    title: "不是呼吸是闪",
    cause: "PWM 频率太低，低于一百赫兹",
    fix: "检查 PSC 与 ARR，回到 83 / 999",
    color: COLORS.yellow,
  },
  {
    sym: "不够顺滑",
    title: "亮度台阶感明显",
    cause: "步长偏大，延时偏长",
    fix: "步长改小，延时改到一到两毫秒",
    color: COLORS.accent,
  },
];

export const Scene14: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="常见问题">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="13 / 排错"
          title="做不出来，先查这四种情况"
          sub="现象 → 原因 → 处理，按顺序排查"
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
            排查顺序建议：<span style={{ fontWeight: 700 }}>先看有没有波形，再看频率对不对，最后看 CCR 有没有在动</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
