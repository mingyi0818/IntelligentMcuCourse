import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const STEPS = [
  ["① 认识芯片", "开发板上的 USB 转串口芯片是 CH340，负责 USB ↔ 串口转换"],
  ["② 安装驱动", "第一次使用必须先安装 CH340 驱动，否则电脑识别不到串口"],
  ["③ USB 连接", "用 USB 线连接电脑与开发板（同时给板子供电）"],
  ["④ 确认端口", "设备管理器 → 端口 → USB-SERIAL CH340 (COM3)"],
];

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="CH340 驱动与连接">
      <AbsoluteFill style={{ flexDirection: "column", padding: "36px 70px", gap: 26 }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          第三步：安装 CH340 驱动并连接开发板
        </div>

        <div style={{ flex: 1, display: "flex", gap: 40, alignItems: "center" }}>
          {/* 左：四步 */}
          <div style={{ flex: 1.3, display: "flex", flexDirection: "column", gap: 16 }}>
            {STEPS.map(([k, v], i) => (
              <div
                key={k}
                style={{
                  ...staggerList(frame, i, 10, 8),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                }}
              >
                <div style={{ fontFamily, fontSize: 25, fontWeight: 800, color: COLORS.accent, minWidth: 150 }}>
                  {k}
                </div>
                <div style={{ fontFamily, fontSize: 22, color: COLORS.text, lineHeight: 1.45 }}>{v}</div>
              </div>
            ))}
          </div>

          {/* 右：设备管理器模拟 */}
          <div style={{ flex: 1, ...fadeSlideUp(frame, 20) }}>
            <div
              style={{
                background: "#0e1a30",
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
              }}
            >
              <div style={{ background: COLORS.panel, padding: "10px 16px", color: COLORS.muted, fontSize: 18, borderBottom: `1px solid ${COLORS.cardLine}` }}>
                设备管理器 — 端口(COM 和 LPT)
              </div>
              <div style={{ padding: "18px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  ["USB-SERIAL CH340 (COM3)", true],
                  ["Intel(R) Serial IO (COM1)", false],
                  ["通信端口 (COM2)", false],
                ].map(([name, hot]) => (
                  <div
                    key={name as string}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 14px",
                      borderRadius: 8,
                      background: hot ? "rgba(52,211,153,0.12)" : "transparent",
                      border: hot ? `1px solid ${COLORS.green}` : "1px solid transparent",
                    }}
                  >
                    <span style={{ color: hot ? COLORS.green : COLORS.muted, fontSize: 18 }}>▸</span>
                    <span
                      style={{
                        fontFamily: "JetBrains Mono",
                        fontSize: 20,
                        color: hot ? COLORS.green : COLORS.muted,
                      }}
                    >
                      {name}
                    </span>
                  </div>
                ))}
                <div style={{ fontFamily, fontSize: 19, color: COLORS.muted, marginTop: 4 }}>
                  端口号可能变化，每次下载前确认最稳妥
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
