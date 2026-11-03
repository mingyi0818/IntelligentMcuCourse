import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Card, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 三个寄存器：CNT / ARR / CCR
const ARR = 999;
const CCR = 400;
const W = 1240;
const xOf = (v: number) => (v / ARR) * W;

const REGS: { name: string; full: string; desc: string; color: string }[] = [
  { name: "CNT", full: "Counter", desc: "当前计数值，随时钟不断加一", color: COLORS.accent },
  { name: "ARR", full: "Auto-Reload", desc: "计数上限，加到它就归零，决定周期", color: COLORS.orange },
  { name: "CCR", full: "Capture/Compare", desc: "比较阈值，决定何时翻转，控制亮度", color: COLORS.green },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  // 计数动画：每 2 帧走 10 个计数，约 200 帧走完一轮
  const cnt = (frame * 5) % (ARR + 1);
  const high = cnt < CCR;

  return (
    <Frame label="三个寄存器">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 原理"
          title="硬件 PWM 靠三个寄存器"
          sub="CNT 一直在跑，ARR 定周期，CCR 定亮度"
          startFrame={frame}
        />

        {/* 计数条 */}
        <div style={{ ...fadeSlideUp(frame, 20), marginTop: 34, position: "relative" }}>
          <div
            style={{
              position: "relative",
              width: W,
              height: 74,
              borderRadius: 12,
              background: COLORS.codeBg,
              border: `1px solid ${COLORS.cardLine}`,
              overflow: "hidden",
            }}
          >
            {/* 已计数部分 */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: xOf(cnt),
                background: `${COLORS.accent}33`,
              }}
            />
            {/* CCR 分界：左侧 = 高电平区 */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: xOf(CCR),
                background: `${COLORS.green}22`,
                borderRight: `3px dashed ${COLORS.green}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: xOf(CCR) - 46,
                top: 8,
                color: COLORS.green,
                fontSize: 20,
                fontFamily: "monospace",
              }}
            >
              CCR={CCR}
            </div>
            <div
              style={{
                position: "absolute",
                right: 6,
                top: 8,
                color: COLORS.orange,
                fontSize: 20,
                fontFamily: "monospace",
              }}
            >
              ARR={ARR}
            </div>
            {/* CNT 游标 */}
            <div
              style={{
                position: "absolute",
                left: xOf(cnt) - 2,
                top: 0,
                bottom: 0,
                width: 4,
                background: COLORS.accent,
                boxShadow: `0 0 14px ${COLORS.accent}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 16,
                bottom: 8,
                color: COLORS.text,
                fontSize: 22,
                fontFamily: "monospace",
              }}
            >
              CNT = {cnt}
            </div>
          </div>

          {/* 输出电平 */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 14 }}>
            <div style={{ color: COLORS.muted, fontSize: 23, width: 200 }}>PA6 输出</div>
            <div
              style={{
                width: 130,
                height: 40,
                borderRadius: 8,
                background: high ? COLORS.green : COLORS.cardLine,
                color: high ? "#06210f" : COLORS.muted,
                fontWeight: 800,
                fontSize: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {high ? "高电平" : "低电平"}
            </div>
            <div style={{ color: COLORS.muted, fontSize: 22 }}>
              {high ? "CNT 小于 CCR，灯亮" : "CNT 达到 CCR，灯灭"}
            </div>
          </div>
        </div>

        {/* 三个寄存器卡片 */}
        <div style={{ display: "flex", gap: 26, marginTop: 34 }}>
          {REGS.map((r, i) => (
            <Card key={r.name} frame={frame} index={i} start={44} accent={r.color} style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span style={{ color: r.color, fontSize: 40, fontWeight: 800, fontFamily: "monospace" }}>
                  {r.name}
                </span>
                <span style={{ color: COLORS.muted, fontSize: 21 }}>{r.full}</span>
              </div>
              <div style={{ color: COLORS.text, fontSize: 25, marginTop: 12, lineHeight: 1.45 }}>
                {r.desc}
              </div>
            </Card>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={96}>
            记住这个顺序：先定 <span style={{ fontFamily: "monospace" }}>ARR</span> 得到周期，再改{" "}
            <span style={{ fontFamily: "monospace" }}>CCR</span> 改变亮度
          </Note>
        </div>
      </div>
    </Frame>
  );
};
