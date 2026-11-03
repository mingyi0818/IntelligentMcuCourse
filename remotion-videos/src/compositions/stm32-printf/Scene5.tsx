import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 波特率与 8-N-1
const PARAMS: { k: string; v: string; d: string }[] = [
  { k: "波特率", v: "115200", d: "每秒 115200 个位" },
  { k: "数据位", v: "8", d: "一个字节分 8 位发送" },
  { k: "校验位", v: "None", d: "不做奇偶校验" },
  { k: "停止位", v: "1", d: "每帧结尾 1 位高电平" },
];

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="波特率与帧格式">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 参数"
          title="115200，8-N-1"
          sub="两边参数必须一字不差，差一位就是乱码"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ width: 600 }}>
            {PARAMS.map((p, i) => (
              <div
                key={p.k}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 16),
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  marginBottom: 14,
                }}
              >
                <div style={{ width: 140, color: COLORS.muted, fontSize: 25 }}>{p.k}</div>
                <div style={{ width: 170, color: COLORS.accent, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>
                  {p.v}
                </div>
                <div style={{ flex: 1, color: COLORS.muted, fontSize: 22 }}>{p.d}</div>
              </div>
            ))}
            <div
              style={{
                ...fadeSlideUp(frame, 92),
                marginTop: 8,
                fontFamily: MONO,
                fontSize: 26,
                color: COLORS.text,
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "16px 24px",
              }}
            >
              <span style={{ color: COLORS.muted }}>习惯写法：</span>
              <span style={{ color: COLORS.accent, fontWeight: 800 }}>115200-8-N-1</span>
            </div>
          </div>

          {/* 帧结构示意 */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 44),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 23, marginBottom: 16 }}>
                一个字节的 travels：起始位 + 8 数据位 + 停止位
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {[
                  { l: "起", v: 0 },
                  { l: "1", v: 1 },
                  { l: "0", v: 0 },
                  { l: "1", v: 1 },
                  { l: "0", v: 0 },
                  { l: "1", v: 1 },
                  { l: "0", v: 0 },
                  { l: "1", v: 1 },
                  { l: "0", v: 0 },
                  { l: "止", v: 1 },
                ].map((b, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 8,
                        background: b.v ? `${COLORS.accent}44` : COLORS.card,
                        border: `1px solid ${COLORS.accent}`,
                        color: COLORS.text,
                        fontSize: 20,
                        fontFamily: MONO,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {b.v}
                    </div>
                    <div style={{ color: COLORS.muted, fontSize: 18, marginTop: 6 }}>{b.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 104), marginTop: 24 }}>
              <Note color={COLORS.yellow} frame={frame} start={104}>
                收到乱码先看波特率：<span style={{ fontWeight: 700 }}>单片机 115200、助手 9600</span> 是最经典的组合错误
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
