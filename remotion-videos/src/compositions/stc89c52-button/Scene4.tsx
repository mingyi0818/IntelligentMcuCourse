import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 电路接法：P3.4 + 上拉电阻 + 按键到地，低电平有效
const Schematic: React.FC<{ pressed: boolean }> = ({ pressed }) => {
  const hot = pressed ? COLORS.red : COLORS.green; // 节点电平颜色
  return (
    <svg width={620} height={430} viewBox="0 0 620 430">
      {/* VCC */}
      <text x={90} y={44} fill={COLORS.orange} fontSize={26} fontWeight={700}>
        VCC 5V
      </text>
      <line x1={110} y1={52} x2={110} y2={150} stroke={COLORS.orange} strokeWidth={4} />
      {/* 上拉电阻 */}
      <rect
        x={96}
        y={150}
        width={28}
        height={72}
        fill={COLORS.card}
        stroke={COLORS.muted}
        strokeWidth={3}
        rx={4}
      />
      <text x={136} y={190} fill={COLORS.muted} fontSize={22}>
        上拉电阻 10kΩ
      </text>
      <line x1={110} y1={222} x2={110} y2={252} stroke={COLORS.orange} strokeWidth={4} />

      {/* 节点横线 */}
      <line x1={110} y1={252} x2={470} y2={252} stroke={hot} strokeWidth={5} />
      <circle cx={300} cy={252} r={9} fill={hot} />
      <text x={286} y={232} fill={hot} fontSize={26} fontWeight={800}>
        P3.4
      </text>

      {/* MCU 引脚 */}
      <rect
        x={470}
        y={210}
        width={120}
        height={84}
        rx={10}
        fill={COLORS.card}
        stroke={COLORS.accent}
        strokeWidth={3}
      />
      <text x={496} y={248} fill={COLORS.accent} fontSize={24} fontWeight={700}>
        MCU
      </text>
      <text x={488} y={278} fill={COLORS.muted} fontSize={20}>
        读引脚电平
      </text>

      {/* 按键支路 */}
      <line x1={300} y1={252} x2={300} y2={300} stroke={COLORS.muted} strokeWidth={4} />
      <circle cx={300} cy={300} r={6} fill={COLORS.muted} />
      <circle cx={300} cy={352} r={6} fill={COLORS.muted} />
      <line
        x1={302}
        y1={302}
        x2={pressed ? 300 : 366}
        y2={pressed ? 350 : 334}
        stroke={pressed ? COLORS.orange : COLORS.muted}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <text x={330} y={330} fill={pressed ? COLORS.orange : COLORS.muted} fontSize={22}>
        轻触按键
      </text>
      <line x1={300} y1={352} x2={300} y2={386} stroke={COLORS.muted} strokeWidth={4} />

      {/* GND */}
      <line x1={266} y1={386} x2={334} y2={386} stroke={COLORS.muted} strokeWidth={4} />
      <line x1={278} y1={396} x2={322} y2={396} stroke={COLORS.muted} strokeWidth={4} />
      <line x1={288} y1={406} x2={312} y2={406} stroke={COLORS.muted} strokeWidth={4} />
      <text x={340} y={400} fill={COLORS.muted} fontSize={22}>
        GND
      </text>
    </svg>
  );
};

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const cycle = Math.floor(frame / 145);
  const pressed = cycle % 2 === 1;

  return (
    <Frame label="硬件连接">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <SceneTitle
          index="03 / 低电平有效"
          title="按键电路怎么接"
          sub="P3.4 接按键，另一端接地，靠上拉电阻回到高电平"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 56, marginTop: 34 }}>
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0 }}>
            <Schematic pressed={pressed} />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            {/* 真值表 */}
            <div
              style={{
                ...fadeSlideUp(frame, 34),
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              <div style={{ display: "flex", background: COLORS.panel }}>
                {["按键状态", "电流通路", "读到电平"].map((h, i) => (
                  <div
                    key={h}
                    style={{
                      flex: 1,
                      padding: "16px 20px",
                      color: COLORS.text,
                      fontSize: 26,
                      fontWeight: 700,
                      borderRight: i < 2 ? `1px solid ${COLORS.cardLine}` : undefined,
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", background: COLORS.card }}>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.text, fontSize: 25 }}>
                  未按（弹开）
                </div>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.muted, fontSize: 25 }}>
                  上拉 → 引脚
                </div>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.green, fontSize: 27, fontWeight: 800 }}>
                  1 高电平
                </div>
              </div>
              <div style={{ display: "flex", borderTop: `1px solid ${COLORS.cardLine}` }}>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.text, fontSize: 25 }}>
                  按下（闭合）
                </div>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.muted, fontSize: 25 }}>
                  引脚 → 地
                </div>
                <div style={{ flex: 1, padding: "16px 20px", color: COLORS.red, fontSize: 27, fontWeight: 800 }}>
                  0 低电平
                </div>
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 60) }}>
              <Note color={COLORS.orange} frame={frame} start={60}>
                结论：按键是<span style={{ fontWeight: 800 }}>低电平有效</span>
                ，程序里判断 <span style={{ color: COLORS.accent }}>KEY == 0</span> 就是"按下了"
              </Note>
            </div>

            <div style={{ ...fadeSlideUp(frame, 84), marginTop: 6 }}>
              <Note frame={frame} start={84}>
                如果不接上拉电阻，按键松开时引脚悬空，电平<span style={{ color: COLORS.red, fontWeight: 700 }}>不确定</span>，读数会乱跳
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
