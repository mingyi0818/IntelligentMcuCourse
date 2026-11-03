import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 NVIC：中断使能与优先级
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="NVIC 中断控制器">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 使能"
          title="还有一道开关：NVIC"
          sub="EXTI 发出请求，能不能到内核由 NVIC 决定"
          startFrame={frame}
        />

        {/* 通路示意 */}
        <div
          style={{
            ...fadeSlideUp(frame, 24),
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {[
            { t: "PA15 引脚", s: "电平跳变", c: COLORS.muted },
            { t: "EXTI15", s: "边沿检测 + 标志", c: COLORS.accent },
            { t: "NVIC", s: "使能 + 优先级仲裁", c: COLORS.orange },
            { t: "Cortex-M4 内核", s: "执行中断服务函数", c: COLORS.green },
          ].map((b, i) => (
            <React.Fragment key={b.t}>
              <div
                style={{
                  width: 300,
                  padding: "24px 0",
                  textAlign: "center",
                  borderRadius: 16,
                  background: COLORS.card,
                  border: `2px solid ${b.c}`,
                  boxShadow: `0 0 24px ${b.c}33`,
                }}
              >
                <div style={{ color: b.c, fontSize: 30, fontWeight: 800 }}>{b.t}</div>
                <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 8 }}>{b.s}</div>
              </div>
              {i < 3 && (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      width: 66,
                      height: 3,
                      background: COLORS.cardLine,
                      position: "relative",
                    }}
                  />
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderTop: "9px solid transparent",
                      borderBottom: "9px solid transparent",
                      borderLeft: `14px solid ${COLORS.cardLine}`,
                      marginLeft: -1,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div style={{ display: "flex", gap: 26, marginTop: 44 }}>
          <div
            style={{
              ...fadeSlideUp(frame, 60),
              flex: 1,
              background: `${COLORS.red}12`,
              border: `1px solid ${COLORS.red}55`,
              borderRadius: 14,
              padding: "22px 26px",
            }}
          >
            <div style={{ color: COLORS.red, fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
              忘记勾选会怎样
            </div>
            <div style={{ color: COLORS.text, fontSize: 25, lineHeight: 1.55 }}>
              EXTI 标志照样置起，但请求到不了内核——现象就是「配置全对，中断一次都不进」
            </div>
          </div>
          <div
            style={{
              ...fadeSlideUp(frame, 80),
              flex: 1,
              background: COLORS.card,
              border: `1px solid ${COLORS.cardLine}`,
              borderRadius: 14,
              padding: "22px 26px",
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
              优先级简单说
            </div>
            <div style={{ color: COLORS.text, fontSize: 25, lineHeight: 1.55 }}>
              抢占优先级高的可以打断低的；子优先级只在抢占级相同时排先后。只有一个中断时默认即可
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 108), marginTop: 30 }}>
          <Note color={COLORS.yellow} frame={frame} start={108}>
            配置中断记住三件事：<span style={{ fontWeight: 700 }}>选触发沿、勾 NVIC 使能、写回调函数</span>，缺一个都不工作
          </Note>
        </div>
      </div>
    </Frame>
  );
};
