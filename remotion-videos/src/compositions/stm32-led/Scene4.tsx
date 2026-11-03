import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 开发板参数
const SPECS = [
  { k: "内核", v: "ARM Cortex-M4", c: COLORS.accent },
  { k: "主频", v: "最高 168 MHz", c: COLORS.accent },
  { k: "引脚数", v: "144 pins（ZGT6）", c: COLORS.text },
  { k: "Flash", v: "1 MB", c: COLORS.text },
  { k: "SRAM", v: "192 KB", c: COLORS.text },
  { k: "板载 LED", v: "PC13（低电平点亮）", c: COLORS.orange },
  { k: "用户按键", v: "PA15", c: COLORS.orange },
];

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="开发板概况">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 硬件平台"
          title="STM32F407ZGT6 开发板"
          sub="和 STC89C52RC 完全不是一个量级"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 52, marginTop: 44 }}>
          <div style={{ flexShrink: 0, width: 720, display: "flex", flexDirection: "column", gap: 14 }}>
            {SPECS.map((s, i) => (
              <div
                key={s.k}
                style={{
                  ...fadeSlideUp(frame, 24 + i * 12),
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "14px 24px",
                }}
              >
                <div style={{ minWidth: 130, color: COLORS.muted, fontSize: 24 }}>{s.k}</div>
                <div style={{ color: s.c, fontSize: 27, fontWeight: 700, fontFamily: "monospace" }}>{s.v}</div>
              </div>
            ))}
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 6 }}>
            {/* 对比条 */}
            <div
              style={{
                ...fadeSlideUp(frame, 110),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "24px 28px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 22, marginBottom: 18 }}>与 STC89C52RC 的对比</div>
              {[
                { t: "主频", s: "11.0592 MHz", f: "168 MHz", w: 6 },
                { t: "Flash", s: "4 KB", f: "1 MB", w: 100 },
                { t: "RAM", s: "512 B", f: "192 KB", w: 100 },
              ].map((x) => (
                <div key={x.t} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: COLORS.muted, fontSize: 21, marginBottom: 6 }}>
                    <span>{x.t}</span>
                    <span>
                      <span style={{ color: COLORS.yellow }}>{x.s}</span> → <span style={{ color: COLORS.accent }}>{x.f}</span>
                    </span>
                  </div>
                  <div style={{ height: 14, background: COLORS.panel, borderRadius: 6 }}>
                    <div style={{ width: `${x.w}%`, height: "100%", background: COLORS.accent, borderRadius: 6 }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ ...fadeSlideUp(frame, 150) }}>
              <Note color={COLORS.orange} frame={frame} start={150}>
                PC13 低电平点亮——和 STC 板子一样，<span style={{ fontWeight: 700 }}>共阳接法</span>
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
