import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 MDK 三个设置 + 编译下载
export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="编译下载">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <SceneTitle
          index="11 / 下载运行"
          title="MDK 里要做的三个设置"
          sub="设置一次，以后都省事"
          startFrame={frame}
        />

        <div style={{ marginTop: 42, display: "flex", flexDirection: "column", gap: 20 }}>
          {[
            { n: "①", t: "Options → Debug 页", d: "选择 ST-Link Debugger 或 CMSIS-DAP Debugger", c: COLORS.accent },
            { n: "②", t: "Options → Utilities 页", d: "勾选 Reset and Run，下载后自动运行", c: COLORS.accent },
            { n: "③", t: "Options → Output 页", d: "勾选 Create HEX File，方便用其他工具烧写", c: COLORS.orange },
          ].map((s, i) => (
            <div
              key={s.n}
              style={{
                ...fadeSlideUp(frame, 24 + i * 18),
                display: "flex",
                alignItems: "center",
                gap: 24,
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${s.c}`,
                borderRadius: 12,
                padding: "18px 26px",
              }}
            >
              <div style={{ color: s.c, fontSize: 30, fontWeight: 800, minWidth: 36 }}>{s.n}</div>
              <div style={{ minWidth: 340, color: COLORS.text, fontSize: 27, fontWeight: 700 }}>{s.t}</div>
              <div style={{ color: COLORS.muted, fontSize: 24 }}>{s.d}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 36, display: "flex", gap: 40 }}>
          <div
            style={{
              ...fadeSlideUp(frame, 90),
              flex: 1,
              background: COLORS.codeBg,
              border: "1px solid #1e2d4d",
              borderRadius: 14,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              gap: 30,
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 40, fontWeight: 800, fontFamily: "monospace" }}>F7</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>编译工程（Build）</div>
            <div style={{ width: 1, height: 40, background: COLORS.cardLine, margin: "0 10px" }} />
            <div style={{ color: COLORS.orange, fontSize: 40, fontWeight: 800, fontFamily: "monospace" }}>F8</div>
            <div style={{ color: COLORS.text, fontSize: 26 }}>下载程序（Download）</div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <Note color={COLORS.green} frame={frame} start={130}>
            下载成功后 LED 开始以 <span style={{ fontWeight: 700 }}>1Hz</span> 闪烁——500ms 亮、500ms 灭
          </Note>
        </div>
      </div>
    </Frame>
  );
};
