import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const REPORT = [
  ["实验目的", "掌握 ISP 导出工程与程序下载全流程"],
  ["实验原理", "灌电流点亮 LED；8051 I/O 口输出控制"],
  ["实验器材", "STC89C52RC 最小系统、LED、电阻、USB 线"],
  ["操作步骤", "导出 → 修改 → 编译 → 下载 → 观察"],
  ["源程序", "main.c（附完整代码与注释）"],
  ["现象记录", "三灯同步闪烁，周期 1s（拍照/录屏留档）"],
  ["问题与解决", "如：灯不亮 → 查极性；下载失败 → 查 COM 口"],
  ["实验结论", "达到预期，流程可复现"],
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="实验记录与报告">
      <AbsoluteFill style={{ flexDirection: "column", padding: "36px 70px", gap: 24 }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          达到预期？记录过程，整理实验报告
        </div>

        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, alignContent: "center" }}>
          {REPORT.map(([k, v], i) => (
            <div
              key={k}
              style={{
                ...staggerList(frame, i, 8, 8),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "14px 20px",
                display: "flex",
                gap: 16,
                alignItems: "center",
              }}
            >
              <div style={{ fontFamily, fontSize: 22, fontWeight: 800, color: COLORS.accent, minWidth: 120 }}>
                {k}
              </div>
              <div style={{ fontFamily, fontSize: 20, color: COLORS.text, lineHeight: 1.4 }}>{v}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 32),
            background: COLORS.panel,
            borderLeft: `5px solid ${COLORS.green}`,
            borderRadius: 10,
            padding: "14px 24px",
            fontFamily,
            fontSize: 22,
            color: COLORS.text,
          }}
        >
          现象可拍照或录屏留档；把每一步写清楚，别人才能照着复现——这也是科研记录的基本功。
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
