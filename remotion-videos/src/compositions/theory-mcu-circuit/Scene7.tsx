import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s7 复位电路
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  // 上电充电曲线
  const t = (frame % 180) / 180;
  const level = Math.min(1, t * 2.2);
  return (
    <Frame label="要素三：复位">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="06 / 复位"
          title="RC 复位：先清零，再出发"
          sub="上电瞬间给芯片一段「清空时间」"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ width: 700 }}>
            <svg width={700} height={290} style={{ display: "block" }}>
              {/* VCC */}
              <text x={60} y={40} fill={COLORS.orange} fontSize={22} fontFamily="monospace">
                VCC
              </text>
              <line x1={60} y1={52} x2={60} y2={90} stroke={COLORS.orange} strokeWidth={2.5} />
              {/* 电阻 R */}
              <rect x={44} y={90} width={32} height={80} rx={6} fill={COLORS.card} stroke={COLORS.muted} strokeWidth={2} />
              <text x={90} y={135} fill={COLORS.muted} fontSize={20} fontFamily="monospace">
                R 10k
              </text>
              {/* 节点到 RST */}
              <line x1={60} y1={170} x2={60} y2={210} stroke={COLORS.orange} strokeWidth={2.5} />
              <circle cx={60} cy={190} r={5} fill={COLORS.yellow} />
              <line x1={60} y1={190} x2={250} y2={190} stroke={COLORS.yellow} strokeWidth={2.5} />
              <rect x={250} y={165} width={110} height={50} rx={8} fill={COLORS.card} stroke={COLORS.accent} strokeWidth={2} />
              <text x={305} y={196} textAnchor="middle" fill={COLORS.accent} fontSize={22} fontFamily="monospace">
                RST
              </text>
              <text x={380} y={196} fill={COLORS.muted} fontSize={20}>
                → 进芯片复位脚
              </text>
              {/* 电容 C 到地 */}
              <line x1={60} y1={210} x2={60} y2={230} stroke={COLORS.yellow} strokeWidth={2.5} />
              <rect x={46} y={230} width={28} height={44} rx={6} fill={COLORS.card} stroke={COLORS.yellow} strokeWidth={2} />
              <text x={82} y={246} textAnchor="start" fill={COLORS.yellow} fontSize={18} fontFamily="monospace">
                C 10µF
              </text>
              <line x1={60} y1={274} x2={60} y2={288} stroke={COLORS.muted} strokeWidth={2.5} />
              {/* 复位按键（并联在 C 上） */}
              <line x1={60} y1={210} x2={240} y2={210} stroke={COLORS.green} strokeWidth={2.5} />
              <line x1={240} y1={210} x2={240} y2={288} stroke={COLORS.green} strokeWidth={2.5} />
              <rect x={220} y={236} width={40} height={30} rx={6} fill={COLORS.card} stroke={COLORS.green} strokeWidth={2} />
              <text x={276} y={256} fill={COLORS.green} fontSize={19}>
                复位键
              </text>
            </svg>

            {/* 充电曲线 */}
            <div style={{ ...fadeSlideUp(frame, 60), marginTop: 10 }}>
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 8 }}>
                上电后 RST 脚电平：先有效，后释放
              </div>
              <div
                style={{
                  height: 14,
                  borderRadius: 7,
                  background: COLORS.codeBg,
                  border: `1px solid ${COLORS.cardLine}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${level * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${COLORS.red}, ${COLORS.green})`,
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                <span style={{ color: COLORS.red, fontSize: 20 }}>复位有效（清零中）</span>
                <span style={{ color: COLORS.green, fontSize: 20 }}>释放，开始跑程序</span>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { t: "上电复位", d: "电容充电的几十毫秒里，寄存器全部回到默认值", c: COLORS.red },
              { t: "按键复位", d: "按下让电容放电，芯片重新从头跑程序", c: COLORS.green },
              { t: "下载失败怎么办", d: "点下载后再按复位，是 STC 烧录的标准操作", c: COLORS.accent },
            ].map((r, i) => (
              <div
                key={r.t}
                style={{
                  ...fadeSlideUp(frame, 40 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${r.c}`,
                  borderRadius: 12,
                  padding: "16px 22px",
                }}
              >
                <div style={{ color: r.c, fontSize: 25, fontWeight: 700 }}>{r.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 4, lineHeight: 1.5 }}>
                  {r.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
};
