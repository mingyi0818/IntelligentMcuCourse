import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 串口基础：三根线
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="串口是什么">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 概念"
          title="USART：只用三根线就能对话"
          sub="通用同步异步收发器，单片机的标准配置"
          startFrame={frame}
        />

        {/* 两机对话图 */}
        <div
          style={{
            ...fadeSlideUp(frame, 24),
            marginTop: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {["STM32", "USB 转 TTL 模块", "电脑"].map((t, i) => (
            <React.Fragment key={t}>
              <div
                style={{
                  width: 330,
                  padding: "30px 0",
                  textAlign: "center",
                  borderRadius: 18,
                  background: COLORS.card,
                  border: `2px solid ${i === 0 ? COLORS.accent : COLORS.cardLine}`,
                }}
              >
                <div style={{ color: i === 0 ? COLORS.accent : COLORS.text, fontSize: 32, fontWeight: 800 }}>
                  {t}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 8 }}>
                  {i === 0 ? "发送方" : i === 1 ? "电平转换" : "串口助手"}
                </div>
              </div>
              {i < 2 && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, margin: "0 4px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {["TX →", "← RX", "GND"].map((w, j) => (
                      <div
                        key={w}
                        style={{
                          width: 150,
                          textAlign: "center",
                          color: j === 2 ? COLORS.yellow : COLORS.green,
                          fontSize: 22,
                          fontFamily: MONO,
                        }}
                      >
                        {w}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "10px solid transparent",
                      borderBottom: "10px solid transparent",
                      borderLeft: `16px solid ${COLORS.cardLine}`,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: "flex", gap: 26, marginTop: 46 }}>
          {[
            { t: "TX", d: "发送线，我说话的嘴", c: COLORS.green },
            { t: "RX", d: "接收线，听别人说话的耳朵", c: COLORS.green },
            { t: "GND", d: "共地线，电平的参考点", c: COLORS.yellow },
          ].map((r, i) => (
            <div
              key={r.t}
              style={{
                ...fadeSlideUp(frame, 50 + i * 18),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${r.c}`,
                borderRadius: 12,
                padding: "18px 24px",
              }}
            >
              <div style={{ color: r.c, fontSize: 30, fontWeight: 800, fontFamily: MONO }}>
                {r.t}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 8 }}>{r.d}</div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 108), marginTop: 30 }}>
          <Note color={COLORS.accent} frame={frame} start={108}>
            异步通信没有时钟线，<span style={{ fontWeight: 700 }}>两边按约定速度各自计时</span>，所以波特率必须一致
          </Note>
        </div>
      </div>
    </Frame>
  );
};
