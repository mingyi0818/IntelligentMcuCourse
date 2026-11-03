import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const STEPS = [
  "硬件连线（LED+电阻 → P3.5/6/7）",
  "STC-ISP 导出工程 + 生成延时函数",
  "Keil 修改程序，编译生成 HEX",
  "装 CH340 驱动，连接开发板",
  "先点下载，再按复位键烧录",
];
const EXT = [
  ["流水灯", "错开三灯翻转相位，做成跑马灯"],
  ["调延时", "改 Delayms 参数，改变闪烁快慢"],
  ["加按键", "用按键切换闪烁模式，为中断打基础"],
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="结尾与拓展">
      <AbsoluteFill style={{ flexDirection: "row", padding: "40px 70px", gap: 50 }}>
        {/* 左：流程回顾 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
          <div style={{ ...headO, fontFamily, fontSize: 42, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
            五步点亮 LED
          </div>
          {STEPS.map((t, i) => (
            <div
              key={i}
              style={{
                ...staggerList(frame, i, 10, 6),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 10,
                padding: "13px 20px",
                fontFamily,
                fontSize: 24,
                color: COLORS.text,
                display: "flex",
                gap: 14,
              }}
            >
              <span style={{ color: COLORS.primary, fontWeight: 800 }}>{i + 1}</span>
              <span>{t}</span>
            </div>
          ))}
        </div>

        {/* 右：拓展 */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
          <div style={{ ...headO, fontFamily, fontSize: 42, fontWeight: 800, color: COLORS.accent }}>
            还能怎么玩？
          </div>
          {EXT.map(([k, v], i) => (
            <div
              key={k}
              style={{
                ...staggerList(frame, i, 10, 8),
                background: COLORS.panel,
                borderLeft: `5px solid ${COLORS.orange}`,
                borderRadius: 10,
                padding: "15px 22px",
              }}
            >
              <div style={{ fontFamily, fontSize: 25, fontWeight: 700, color: COLORS.orange }}>{k}</div>
              <div style={{ fontFamily, fontSize: 21, color: COLORS.text, lineHeight: 1.4 }}>{v}</div>
            </div>
          ))}
          <div style={{ ...fadeSlideUp(frame, 30), fontFamily, fontSize: 21, color: COLORS.muted, marginTop: 6 }}>
            下期预告：用定时器替代软件延时，闪烁更精准
          </div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
