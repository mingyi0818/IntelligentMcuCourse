import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s9 两块板的四要素对照
export const Scene9: React.FC = () => {
  const frame = useCurrentFrame();
  const ROWS: { k: string; stc: string; stm: string }[] = [
    { k: "电源", stc: "5V（USB 供电）", stm: "3.3V（稳压器降压）" },
    { k: "去耦电容", stc: "0.1µF 贴电源脚", stm: "每脚一颗 + VCAP 电容" },
    { k: "时钟", stc: "11.0592 MHz 晶振", stm: "8 MHz HSE + 32.768 kHz" },
    { k: "复位", stc: "RC 电路 + 按键", stm: "NRST 专用脚 + 按键" },
    { k: "下载口", stc: "CH340 串口 ISP", stm: "SWD（SWDIO/SWCLK）" },
  ];
  return (
    <Frame label="两板对照">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="08 / 实例"
          title="四要素放到两块板上看"
          sub="打开你的开发板，挨个把元件认出来"
          startFrame={frame}
        />

        <div style={{ marginTop: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 1fr", gap: 14, marginBottom: 12 }}>
            <div />
            <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.orange, fontSize: 27, fontWeight: 800, textAlign: "center" }}>
              STC89C52RC 板
            </div>
            <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.accent, fontSize: 27, fontWeight: 800, textAlign: "center" }}>
              STM32F407 板
            </div>
          </div>

          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 30 + i * 15),
                display: "grid",
                gridTemplateColumns: "220px 1fr 1fr",
                gap: 14,
                alignItems: "center",
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "16px 22px",
                marginBottom: 11,
              }}
            >
              <div style={{ color: COLORS.text, fontSize: 26, fontWeight: 700 }}>{r.k}</div>
              <div style={{ color: COLORS.muted, fontSize: 24, textAlign: "center", fontFamily: MONO }}>
                {r.stc}
              </div>
              <div style={{ color: COLORS.muted, fontSize: 24, textAlign: "center", fontFamily: MONO }}>
                {r.stm}
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 118), marginTop: 26 }}>
          <Note color={COLORS.accent} frame={frame} start={118}>
            认出这些元件，开发板在你眼里就不再是绿油油的一整块，<span style={{ fontWeight: 700 }}>而是分工明确的电路</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
