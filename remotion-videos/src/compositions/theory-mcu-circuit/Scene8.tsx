import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s8 下载口：串口 ISP vs SWD
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="要素四：下载口">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 下载"
          title="下载口：程序进芯片的大门"
          sub="STC 走串口 ISP，STM32 走 SWD"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 30, marginTop: 36 }}>
          {/* 串口 ISP */}
          <div
            style={{
              ...fadeSlideUp(frame, 24),
              flex: 1,
              background: COLORS.card,
              border: `1px solid ${COLORS.orange}`,
              borderRadius: 16,
              padding: "26px 30px",
            }}
          >
            <div style={{ color: COLORS.orange, fontSize: 30, fontWeight: 800 }}>STC89C52RC</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6, marginBottom: 20 }}>
              串口 ISP 下载
            </div>
            <div
              style={{
                fontFamily: MONO,
                fontSize: 24,
                lineHeight: 1.9,
                color: COLORS.text,
                background: COLORS.codeBg,
                borderRadius: 12,
                padding: "16px 20px",
              }}
            >
              PC USB
              <br />↓ CH340 芯片
              <br />↓ 板上串口 RX/TX
              <br />↓ <span style={{ color: COLORS.orange }}>STC-ISP 烧录</span>
            </div>
            <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 16, lineHeight: 1.5 }}>
              配合「先点下载、再按复位」使用
            </div>
          </div>

          {/* SWD */}
          <div
            style={{
              ...fadeSlideUp(frame, 48),
              flex: 1,
              background: COLORS.card,
              border: `1px solid ${COLORS.accent}`,
              borderRadius: 16,
              padding: "26px 30px",
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 30, fontWeight: 800 }}>STM32F407ZGT6</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6, marginBottom: 20 }}>
              SWD 两线调试下载
            </div>
            <div
              style={{
                fontFamily: MONO,
                fontSize: 24,
                lineHeight: 1.9,
                color: COLORS.text,
                background: COLORS.codeBg,
                borderRadius: 12,
                padding: "16px 20px",
              }}
            >
              ST-Link
              <br />↓ <span style={{ color: COLORS.accent }}>SWDIO（数据）</span>
              <br />↓ <span style={{ color: COLORS.accent }}>SWCLK（时钟）</span>
              <br />↓ 3.3V 与 GND
            </div>
            <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 16, lineHeight: 1.5 }}>
              既能下载，也能打断点在线调试
            </div>
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 30 }}>
          <Note color={COLORS.yellow} frame={frame} start={96}>
            SWD 只占四个引脚，<span style={{ fontWeight: 700 }}>画板时一定要留出来</span>；产品没有下载口，固件就更新不了
          </Note>
        </div>
      </div>
    </Frame>
  );
};
