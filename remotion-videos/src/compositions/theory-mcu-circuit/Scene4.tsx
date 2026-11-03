import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 去耦电容为什么重要
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  // 电流脉冲 + 电源毛刺示意
  const bars = 36;
  const glitch = (i: number) =>
    i % 6 === 0 ? -14 : 0; // 毛刺
  return (
    <Frame label="去耦电容的作用">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 细节"
          title="为什么电容必须贴着电源脚"
          sub="电流是脉冲式的，导线电感会制造毛刺"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ width: 720 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 14 }}>
                芯片工作电流（脉冲式）
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 90 }}>
                {Array.from({ length: bars }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 20 + ((i * 37) % 60),
                      background: COLORS.accent,
                      borderRadius: 3,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 18, marginBottom: 14 }}>
                没有去耦电容时电源脚电压
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "center", height: 80 }}>
                {Array.from({ length: bars }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 20,
                      background: COLORS.red,
                      borderRadius: 3,
                      transform: `translateY(${glitch(i)}px)`,
                      opacity: glitch(i) ? 1 : 0.45,
                    }}
                  />
                ))}
              </div>
              <div style={{ color: COLORS.red, fontSize: 21, marginTop: 10 }}>
                ↓ 毛刺：轻则复位异常，重则死机
              </div>
            </div>
          </div>

          {/* 原理链 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { t: "电流突变", d: "芯片内部开关动作，电流一会儿大一会儿小", c: COLORS.accent },
              { t: "导线电感作怪", d: "电流突变时导线电感把电压拉出毛刺", c: COLORS.orange },
              { t: "电容就地储能", d: "0.1µF 电容在旁边补电流、吸毛刺", c: COLORS.green },
              { t: "距离决定效果", d: "离得越远，导线电感越大，电容越没用", c: COLORS.red },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 18),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "14px 20px",
                }}
              >
                <div style={{ color: r.c, fontSize: 25, fontWeight: 700 }}>{r.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 4, lineHeight: 1.45 }}>
                  {r.d}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 128), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={128}>
            布线口诀：<span style={{ fontWeight: 700 }}>每个电源脚旁边放一颗 0.1µF</span>，能多近就多近
          </Note>
        </div>
      </div>
    </Frame>
  );
};
