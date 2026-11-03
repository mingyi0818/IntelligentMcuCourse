import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 呼吸周期计算：1000 步 × 2ms × 2 = 4 秒
const W = 1180;
const H = 150;

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  // 4 秒一周期 = 240 帧
  const phase = frame % 240;
  const t = phase / 240;
  const level = phase < 120 ? phase / 120 : 1 - (phase - 120) / 120;

  // 呼吸曲线
  const pts: string[] = [];
  for (let i = 0; i <= 240; i++) {
    const x = (i / 240) * W;
    const lv = i < 120 ? i / 120 : 1 - (i - 120) / 120;
    pts.push(`${x},${H - 20 - lv * (H - 50)}`);
  }
  const cx = t * W;
  const cy = H - 20 - level * (H - 50);

  return (
    <Frame label="呼吸周期">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 节奏"
          title="算一算：一个呼吸要多久"
          sub="步长和延时共同决定快慢"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 40, marginTop: 30 }}>
          {/* 计算过程 */}
          <div style={{ width: 700 }}>
            {[
              { k: "单次行程", v: "0 → 999 共 1000 步", c: COLORS.accent },
              { k: "每步耗时", v: "2 毫秒", c: COLORS.green },
              { k: "渐亮耗时", v: "1000 × 2ms = 2 秒", c: COLORS.orange },
              { k: "渐暗耗时", v: "同样 2 秒", c: COLORS.orange },
            ].map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "16px 24px",
                  marginBottom: 14,
                }}
              >
                <span style={{ color: COLORS.muted, fontSize: 25 }}>{r.k}</span>
                <span style={{ color: r.c, fontSize: 27, fontWeight: 700, fontFamily: MONO }}>
                  {r.v}
                </span>
              </div>
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 92),
                background: `${COLORS.accent}18`,
                border: `1px solid ${COLORS.accent}`,
                borderRadius: 14,
                padding: "18px 24px",
                textAlign: "center",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 24 }}>完整呼吸周期</div>
              <div style={{ color: COLORS.accent, fontSize: 56, fontWeight: 800, fontFamily: MONO, marginTop: 4 }}>
                约 4 秒
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 112), marginTop: 20 }}>
              <Note color={COLORS.yellow} frame={frame} start={112}>
                想快一点：把步长改成 5，或把延时改成 1 毫秒，周期就减半
              </Note>
            </div>
          </div>

          {/* 呼吸曲线 */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 34),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 10 }}>
                亮度随时间变化曲线
              </div>
              <svg width={W} height={H + 40} style={{ display: "block" }}>
                <polyline
                  points={pts.map((p) => p.replace(",", " ")).join(" ")}
                  fill="none"
                  stroke={COLORS.accent}
                  strokeWidth={3}
                />
                <circle cx={cx} cy={cy} r={9} fill={COLORS.orange} />
                <text x={cx + 16} y={cy - 12} fill={COLORS.orange} fontSize={22} fontFamily={MONO}>
                  {Math.round(level * 100)}%
                </text>
                <text x={10} y={H + 32} fill={COLORS.muted} fontSize={20}>
                  0s
                </text>
                <text x={W / 2 - 20} y={H + 32} fill={COLORS.muted} fontSize={20}>
                  2s 最亮
                </text>
                <text x={W - 50} y={H + 32} fill={COLORS.muted} fontSize={20}>
                  4s
                </text>
              </svg>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 22 }}>
              <div
                style={{
                  ...fadeSlideUp(frame, 66),
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: COLORS.orange,
                  opacity: 0.12 + 0.85 * level,
                  boxShadow: `0 0 ${16 + 70 * level}px rgba(249,115,22,${0.2 + 0.6 * level})`,
                }}
              />
              <div style={{ ...fadeSlideUp(frame, 78) }}>
                <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700 }}>实际观感</div>
                <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
                  约 4 秒完成一轮 暗 → 最亮 → 暗
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
