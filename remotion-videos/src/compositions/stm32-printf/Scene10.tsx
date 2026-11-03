import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 电脑端串口助手设置
const STEPS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "装 CH340 驱动", desc: "设备管理器出现「USB-SERIAL CH340 (COMx)」即成功" },
  { no: 2, title: "打开串口助手", desc: "PuTTY、MobaXterm 或 SSCOM 都可以" },
  { no: 3, title: "选对 COM 口", desc: "对应设备管理器里显示的端口号" },
  { no: 4, title: "参数 115200-8-N-1", desc: "与单片机一字不差" },
  { no: 5, title: "点「打开串口」", desc: "红灯亮起表示开始接收" },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="电脑端设置">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 电脑端"
          title="串口助手五步接通"
          sub="参数必须与单片机完全一致"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 32 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
            {STEPS.map((s, i) => (
              <StepRow
                key={s.no}
                no={s.no}
                title={s.title}
                desc={s.desc}
                frame={frame}
                start={24 + i * 16}
                color={COLORS.accent}
              />
            ))}
          </div>

          <div style={{ width: 560 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 30),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
                fontFamily: "monospace",
                fontSize: 24,
                lineHeight: 1.8,
              }}
            >
              <div style={{ color: COLORS.muted }}>设备管理器 → 端口</div>
              <div style={{ color: COLORS.text }}>USB-SERIAL CH340 (COM3)</div>
              <br />
              <div style={{ color: COLORS.muted }}>串口助手设置</div>
              <div style={{ color: COLORS.accent }}>COM3 · 115200 · 8-N-1</div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 112), marginTop: 24 }}>
              <Note color={COLORS.yellow} frame={frame} start={112}>
                打开失败多半是<span style={{ fontWeight: 700 }}>端口号选错</span>或<span style={{ fontWeight: 700 }}>被别的软件占用</span>，关掉其他串口工具再试
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
