import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const GOALS = [
  ["01", "导出工程", "用 STC-ISP 选型并从范例程序导出 Keil 工程"],
  ["02", "编辑编译", "在 Keil C51 里修改程序，编译生成 HEX 文件"],
  ["03", "烧录运行", "通过 CH340 串口把程序下载到单片机运行"],
  ["04", "记录报告", "观察效果，记录过程与结果，整理实验报告"],
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="实验内容与目的">
      <AbsoluteFill style={{ flexDirection: "column", padding: "36px 70px", gap: 26 }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          实验内容与目的
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, flex: 1, alignContent: "center" }}>
          {GOALS.map(([n, k, v], i) => (
            <div
              key={n}
              style={{
                ...staggerList(frame, i, 12, 8),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "26px 30px",
                display: "flex",
                gap: 24,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "JetBrains Mono",
                  fontSize: 44,
                  fontWeight: 800,
                  color: COLORS.accent,
                }}
              >
                {n}
              </div>
              <div>
                <div style={{ fontFamily, fontSize: 30, fontWeight: 800, color: COLORS.text, marginBottom: 6 }}>
                  {k}
                </div>
                <div style={{ fontFamily, fontSize: 23, color: COLORS.muted, lineHeight: 1.45 }}>
                  {v}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 34),
            background: COLORS.panel,
            borderLeft: `5px solid ${COLORS.accent}`,
            borderRadius: 10,
            padding: "16px 24px",
            fontFamily,
            fontSize: 23,
            color: COLORS.text,
          }}
        >
          这是单片机课程的<b style={{ color: COLORS.accent }}>基础实验</b>——后面定时器、串口等实验，都沿用这套「导出工程 → Keil 编译 → ISP 下载」流程。
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
