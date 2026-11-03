import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 为什么改变占空比就能调亮度
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  // 三种占空比对应的视觉亮度
  const duty = [22, 55, 92];
  return (
    <Frame label="调光原理">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 为什么能调光"
          title="人眼看到的是平均亮度"
          sub="一秒钟里亮一半、灭一半，看到的就是半亮"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 54 }}>
          {duty.map((d, i) => {
            const b = d / 100;
            const pulse = 0.85 + 0.15 * Math.sin((frame + i * 20) / 8);
            return (
              <div
                key={d}
                style={{
                  ...fadeSlideUp(frame, 26 + i * 20),
                  flex: 1,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 16,
                  padding: "30px 28px",
                  textAlign: "center",
                }}
              >
                <div style={{ color: COLORS.muted, fontSize: 24, marginBottom: 22 }}>
                  占空比 {d}%
                </div>
                {/* LED 灯珠 */}
                <div
                  style={{
                    width: 130,
                    height: 130,
                    margin: "0 auto",
                    borderRadius: "50%",
                    background: COLORS.orange,
                    opacity: 0.14 + b * 0.8 * pulse,
                    boxShadow: `0 0 ${18 + b * 70}px rgba(249,115,22,${0.2 + b * 0.6})`,
                  }}
                />
                {/* 波形缩略 */}
                <svg width={220} height={70} viewBox="0 0 220 70" style={{ marginTop: 26 }}>
                  <path
                    d={`M 0 56 L 0 16 L ${d * 2.2} 16 L ${d * 2.2} 56 L 220 56`}
                    fill="none"
                    stroke={COLORS.orange}
                    strokeWidth={3}
                    transform="translate(0,0)"
                  />
                  <path
                    d={`M 0 56 L 0 16 L ${d * 2.2} 16 L ${d * 2.2} 56 L 220 56`}
                    fill="none"
                    stroke={COLORS.orange}
                    strokeWidth={3}
                  />
                </svg>
                <div
                  style={{
                    marginTop: 18,
                    fontSize: 25,
                    fontWeight: 800,
                    color: i === 0 ? COLORS.muted : i === 1 ? COLORS.yellow : COLORS.orange,
                  }}
                >
                  {i === 0 ? "微亮" : i === 1 ? "半亮" : "很亮"}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 42 }}>
          <Note color={COLORS.orange} frame={frame} start={110}>
            前提是开关频率要足够快：<span style={{ fontWeight: 700 }}>超过约 100Hz</span>，人眼就分辨不出闪烁，只感到亮度变化
          </Note>
        </div>
      </div>
    </Frame>
  );
};
