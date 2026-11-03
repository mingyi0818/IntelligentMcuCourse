import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 EXTI 是什么 + 中断响应流程
const FLOW = [
  { no: 1, title: "引脚出现指定边沿", desc: "EXTI 检测到触发条件，置起中断标志", color: COLORS.accent },
  { no: 2, title: "EXTI 向 NVIC 发出请求", desc: "NVIC 判断该中断是否被使能、优先级如何", color: COLORS.primary },
  { no: 3, title: "内核暂停当前代码", desc: "自动保存现场，跳到中断服务函数入口", color: COLORS.orange },
  { no: 4, title: "执行完返回原处", desc: "恢复现场，主循环从断点继续跑", color: COLORS.green },
];

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="EXTI 是什么">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 概念"
          title="EXTI：外部中断与事件控制器"
          sub="Extended Interrupt and Event Controller，共 23 条中断线"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ width: 620 }}>
            {[
              { k: "23 条线", v: "EXTI 管理 23 个中断/事件通道" },
              { k: "前 16 条", v: "专门接 GPIO 引脚，线号 = 引脚号" },
              { k: "其余 7 条", v: "接内部外设，如 PVD、RTC 闹钟" },
            ].map((r, i) => (
              <div
                key={r.k}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 16),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderLeft: `5px solid ${COLORS.accent}`,
                  borderRadius: 12,
                  padding: "18px 24px",
                  marginBottom: 16,
                }}
              >
                <div style={{ color: COLORS.accent, fontSize: 28, fontWeight: 700 }}>{r.k}</div>
                <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>{r.v}</div>
              </div>
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 80),
                background: `${COLORS.green}14`,
                border: `1px solid ${COLORS.green}55`,
                borderRadius: 12,
                padding: "16px 22px",
                color: COLORS.text,
                fontSize: 25,
                lineHeight: 1.5,
              }}
            >
              对我们最有用的就是前 16 条：任何 GPIO 引脚都能申请中断
            </div>
          </div>

          {/* 中断响应流程 */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            {FLOW.map((f, i) => (
              <StepRow
                key={f.no}
                no={f.no}
                title={f.title}
                desc={f.desc}
                color={f.color}
                frame={frame}
                start={32 + i * 20}
              />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
};
