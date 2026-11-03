import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 占空比渐变，形成呼吸
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  // 4 秒一次的呼吸：0→100→0
  const t = (frame / 30) % 4;
  const duty = t < 2 ? Math.round((t / 2) * 100) : Math.round(((4 - t) / 2) * 100);

  return (
    <Frame label="呼吸节拍">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 让它呼吸"
          title="让占空比慢慢变"
          sub="每 20ms 调整一档，约 4 秒完成一个呼吸周期"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 52, marginTop: 52, alignItems: "center" }}>
          {/* 呼吸曲线 */}
          <div style={{ flexShrink: 0 }}>
            <svg width={820} height={330} viewBox="0 0 820 330">
              {/* 坐标 */}
              <line x1={50} y1={270} x2={790} y2={270} stroke={COLORS.cardLine} strokeWidth={2} />
              <line x1={50} y1={40} x2={50} y2={270} stroke={COLORS.cardLine} strokeWidth={2} />
              <text x={16} y={52} fill={COLORS.muted} fontSize={20}>100</text>
              <text x={26} y={278} fill={COLORS.muted} fontSize={20}>0</text>
              <text x={52} y={306} fill={COLORS.muted} fontSize={20}>0s</text>
              <text x={242} y={306} fill={COLORS.muted} fontSize={20}>2s</text>
              <text x={442} y={306} fill={COLORS.muted} fontSize={20}>4s</text>
              <text x={642} y={306} fill={COLORS.muted} fontSize={20}>6s</text>
              {/* 三角波 */}
              <path d="M 50 270 L 250 40 L 450 270 L 650 40 L 790 216" fill="none" stroke={COLORS.orange} strokeWidth={4} />
              {/* 当前点 */}
              <circle
                cx={50 + (frame / 30 / 8) * 740}
                cy={270 - (duty / 100) * 230}
                r={11}
                fill={COLORS.yellow}
              />
              {/* 标注 */}
              <text x={80} y={70} fill={COLORS.muted} fontSize={20}>变亮（duty++）</text>
              <text x={282} y={70} fill={COLORS.muted} fontSize={20}>变暗（duty--）</text>
            </svg>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            {/* 实时亮度 */}
            <div
              style={{
                ...fadeSlideUp(frame, 40),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "26px 30px",
                display: "flex",
                alignItems: "center",
                gap: 30,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: "50%",
                  background: COLORS.orange,
                  opacity: 0.14 + (duty / 100) * 0.82,
                  boxShadow: `0 0 ${14 + (duty / 100) * 60}px rgba(249,115,22,${0.2 + (duty / 100) * 0.6})`,
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ color: COLORS.muted, fontSize: 22 }}>当前占空比</div>
                <div style={{ color: COLORS.orange, fontSize: 54, fontWeight: 800, fontFamily: "monospace" }}>
                  {duty}%
                </div>
              </div>
            </div>

            {[
              "每 200 次中断（20ms）调整一次 duty",
              "到 100 就反向递减，到 0 再反向递增",
              "变化越平缓，呼吸越自然；太快会像闪烁",
            ].map((x, i) => (
              <div key={x} style={{ ...fadeSlideUp(frame, 72 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.orange}`,
                    borderRadius: 12,
                    padding: "15px 20px",
                    color: COLORS.text,
                    fontSize: 25,
                  }}
                >
                  {x}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.orange} frame={frame} start={140}>
            呼吸周期的长短由 20ms 这个步进间隔决定，<span style={{ fontWeight: 700 }}>想快想慢就改它</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
