import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 抖动是怎么产生的：理想波形 vs 实际波形
const X0 = 90;
const X1 = 780;
const T_MAX = 32; // ms
const Y_HIGH = 90;
const Y_LOW = 210;

const xOf = (t: number) => X0 + (t / T_MAX) * (X1 - X0);

// 生成方波折线（含抖动区的多次翻转）
const buildPath = (toggles: number[], startHigh: boolean) => {
  let y = startHigh ? Y_HIGH : Y_LOW;
  let x = X0;
  const pts: string[] = [`M ${X0} ${y}`];
  toggles.forEach((t) => {
    const nx = xOf(t);
    pts.push(`L ${nx} ${y}`);
    y = y === Y_HIGH ? Y_LOW : Y_HIGH;
    pts.push(`L ${nx} ${y}`);
    x = nx;
  });
  pts.push(`L ${X1} ${y}`);
  return pts.join(" ");
};

const IDEAL_TOGGLES = [4, 20];
const REAL_TOGGLES = [
  4, 5.6, 6.7, 7.9, 8.8, 10.0, 10.6, 11.8, 12.4, // 按下抖动
  20, 21.6, 22.5, 23.8, 24.4, 25.6, 26.0, // 松手抖动
];

const Wave: React.FC<{
  toggles: number[];
  color: string;
  label: string;
  band?: boolean;
}> = ({ toggles, color, label, band }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{ color, fontSize: 25, fontWeight: 700, marginBottom: 6 }}>{label}</div>
    <svg width={880} height={250} viewBox="0 0 880 250">
      {/* 坐标 */}
      <line x1={X0} y1={Y_HIGH} x2={X1} y2={Y_HIGH} stroke="#1e2d4d" strokeWidth={2} strokeDasharray="6 6" />
      <line x1={X0} y1={Y_LOW} x2={X1} y2={Y_LOW} stroke="#1e2d4d" strokeWidth={2} strokeDasharray="6 6" />
      <text x={20} y={Y_HIGH + 8} fill={COLORS.green} fontSize={22}>1</text>
      <text x={20} y={Y_LOW + 8} fill={COLORS.red} fontSize={22}>0</text>
      {/* 抖动区 */}
      {band && (
        <>
          <rect x={xOf(4)} y={48} width={xOf(12.4) - xOf(4)} height={208} fill="rgba(248,113,113,0.12)" />
          <text x={xOf(6.4)} y={40} fill={COLORS.red} fontSize={20}>抖动区 约 10ms</text>
          <rect x={xOf(20)} y={48} width={xOf(26) - xOf(20)} height={208} fill="rgba(248,113,113,0.12)" />
        </>
      )}
      {/* 波形 */}
      <path d={buildPath(toggles, true)} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />
      {/* 时间轴 */}
      <line x1={X0} y1={244} x2={X1} y2={244} stroke={COLORS.cardLine} strokeWidth={2} />
      {[0, 8, 16, 24, 32].map((t) => (
        <text key={t} x={xOf(t) - 10} y={240} fill={COLORS.muted} fontSize={18}>
          {t}ms
        </text>
      ))}
    </svg>
  </div>
);

export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Frame label="为什么抖">
      <div
        style={{
          padding: `44px ${AVATAR.safeRight}px 30px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="06 / 抖动的来源"
          title="机械触点会弹跳"
          sub="几毫秒内反复通断，而单片机读得太快了"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 40, marginTop: 40, flex: 1 }}>
          <div style={{ flexShrink: 0 }}>
            <Wave toggles={IDEAL_TOGGLES} color={COLORS.muted} label="理想波形（你想的）" />
            <div style={{ opacity: reveal }}>
              <Wave toggles={REAL_TOGGLES} color={COLORS.accent} label="实际波形（示波器看到的）" band />
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            {[
              "触点闭合瞬间金属片会回弹，反复通断多次",
              "抖动通常持续 5~15 毫秒",
              "单片机执行一条指令只要微秒级",
              "于是程序以为你按了很多下",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 78 + i * 16) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.accent}`,
                    borderRadius: 12,
                    padding: "14px 20px",
                    color: COLORS.text,
                    fontSize: 26,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 150),
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                overflow: "hidden",
                marginTop: 4,
              }}
            >
              <div style={{ background: COLORS.panel, padding: "12px 20px", color: COLORS.muted, fontSize: 22 }}>
                两种解决办法
              </div>
              <div style={{ padding: "14px 20px", color: COLORS.muted, fontSize: 25 }}>
                硬件：按键两端并联 0.1µF 电容
              </div>
              <div
                style={{
                  padding: "14px 20px",
                  color: COLORS.orange,
                  fontSize: 25,
                  fontWeight: 700,
                  borderTop: `1px solid ${COLORS.cardLine}`,
                  background: "rgba(249,115,22,0.10)",
                }}
              >
                软件：延时 20ms 再确认 ← 本课程采用
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 176) }}>
              <Note frame={frame} start={176}>
                软件消抖不增加硬件成本，是工程上最常用的做法
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
