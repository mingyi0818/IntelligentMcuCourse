import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { loadFont } from "@remotion/google-fonts/Inter";
import { fadeSlideUp, staggerList } from "../_shared/anim";

const { fontFamily } = loadFont();

const ISP_FIELDS = [
  ["芯片型号", "STC89C52RC"],
  ["串口", "COM3  (CH340)"],
  ["程序文件", "main.hex  (Keil 的 Objects 目录)"],
];

export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  const headO = fadeSlideUp(frame, 0);

  return (
    <Frame label="ISP 下载程序">
      <AbsoluteFill style={{ flexDirection: "column", padding: "36px 70px", gap: 24 }}>
        <div style={{ ...headO, fontFamily, fontSize: 46, fontWeight: 800, color: COLORS.text, paddingRight: AVATAR.safeRight }}>
          第四步：把程序下载到单片机
        </div>

        <div style={{ flex: 1, display: "flex", gap: 40, alignItems: "center" }}>
          {/* 左：ISP 设置面板 */}
          <div style={{ flex: 1, ...fadeSlideUp(frame, 8) }}>
            <div
              style={{
                background: "#0e1a30",
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
              }}
            >
              <div style={{ background: COLORS.primary, color: "#fff", padding: "12px 18px", fontSize: 21, fontWeight: 700 }}>
                STC-ISP 下载设置
              </div>
              <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
                {ISP_FIELDS.map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
                    <span style={{ color: COLORS.muted, fontSize: 21 }}>{k}</span>
                    <span style={{ color: COLORS.text, fontSize: 21, fontFamily: "JetBrains Mono" }}>{v}</span>
                  </div>
                ))}
                <div style={{ background: COLORS.orange, color: "#1a1206", textAlign: "center", padding: "14px", borderRadius: 8, fontWeight: 800, fontSize: 24 }}>
                  下载 / 编程
                </div>
              </div>
            </div>
          </div>

          {/* 右：下载顺序（重点） */}
          <div style={{ flex: 1.1, display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              ["1", "先点「下载 / 编程」", "让 ISP 进入等待状态", COLORS.accent],
              ["2", "再按板上复位键", "单片机冷启动后才开始下载", COLORS.orange],
              ["3", "等待进度完成", "提示「下载成功」即完成", COLORS.green],
            ].map(([n, k, v, c], i) => (
              <div
                key={n as string}
                style={{
                  ...staggerList(frame, i, 12, 10),
                  background: COLORS.card,
                  border: `1px solid ${c}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: c as string,
                    color: "#0B1120",
                    fontWeight: 800,
                    fontSize: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {n}
                </div>
                <div>
                  <div style={{ fontFamily, fontSize: 25, fontWeight: 800, color: COLORS.text }}>{k}</div>
                  <div style={{ fontFamily, fontSize: 20, color: COLORS.muted, marginTop: 2 }}>{v}</div>
                </div>
              </div>
            ))}
            <div style={{ ...fadeSlideUp(frame, 34), fontFamily, fontSize: 20, color: COLORS.muted, paddingLeft: 8 }}>
              下载失败？先检查串口是否选对、驱动是否装好。
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Frame>
  );
};
