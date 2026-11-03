import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 中断开销与编程纪律
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="代价与纪律">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 别忘了代价"
          title="软件 PWM 的开销"
          sub="CPU 的相当一部分时间花在响应中断上"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 52, marginTop: 54 }}>
          {/* 时间占用示意 */}
          <div style={{ flexShrink: 0, width: 800 }}>
            <div style={{ ...fadeSlideUp(frame, 24), background: COLORS.card, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, padding: "28px 30px" }}>
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 18 }}>
                每 100µs 的时间轴（示意）
              </div>
              <div style={{ display: "flex", height: 46, borderRadius: 8, overflow: "hidden", border: `1px solid ${COLORS.cardLine}` }}>
                <div
                  style={{
                    width: "28%",
                    background: COLORS.orange,
                    color: "#fff",
                    fontSize: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  中断服务
                </div>
                <div
                  style={{
                    flex: 1,
                    background: COLORS.panel,
                    color: COLORS.muted,
                    fontSize: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  留给主程序
                </div>
              </div>
              <div style={{ color: COLORS.muted, fontSize: 21, marginTop: 16 }}>
                中断函数越长，留给主程序的时间片越短；负载再高就会丢中断
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            {[
              "中断函数只做必要的判断与赋值",
              "不要在中断里做浮点运算、字符串处理",
              "不要在中段里调用 DelayMs 这类长延时",
              "全局变量在中断与主循环共享时，读取要先关中断",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 54 + i * 18) }}>
                <div
                  style={{
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    borderLeft: `5px solid ${COLORS.yellow}`,
                    borderRadius: 12,
                    padding: "16px 22px",
                    color: COLORS.text,
                    fontSize: 25,
                    lineHeight: 1.5,
                  }}
                >
                  {t}
                </div>
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 132), marginTop: 4 }}>
              <Note color={COLORS.yellow} frame={frame} start={132}>
                这些纪律在所有单片机项目里都适用，STM32 也一样
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
