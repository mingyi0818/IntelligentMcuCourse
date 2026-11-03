import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(Math.sin(frame / 11), [-1, 1], [0, 1]);
  return (
    <Frame label="第9讲 PlatformIO 工作流">
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 100px",
          fontFamily: FONT,
        }}
      >
        <div style={{ ...fadeSlideUp(frame, 0), color: COLORS.accent, fontSize: 34, letterSpacing: 6, marginBottom: 24 }}>
          STC89C52RC · 工具链
        </div>
        <div style={{ ...fadeSlideUp(frame, 10), color: COLORS.text, fontSize: 78, fontWeight: 800, lineHeight: 1.16 }}>
          用 VS Code + PlatformIO
          <br />
          开发同一块板子
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 36, marginTop: 26 }}>
          不装 Keil，也能把程序烧进 STC89C52RC
        </div>

        <div style={{ position: "absolute", right: 130, bottom: 168, display: "flex", alignItems: "center", gap: 22 }}>
          {["VS Code", "PlatformIO", "STC-ISP"].map((t, i) => (
            <React.Fragment key={t}>
              <div
                style={{
                  padding: "16px 20px",
                  border: `3px solid ${i === 1 ? COLORS.accent : COLORS.cardLine}`,
                  borderRadius: 14,
                  background: i === 1 ? "rgba(34,211,238,0.14)" : "rgba(22,35,63,0.6)",
                  color: i === 1 ? COLORS.accent : COLORS.muted,
                  fontSize: 24,
                  fontWeight: 700,
                  opacity: 0.75 + pulse * 0.25,
                }}
              >
                {t}
              </div>
              {i < 2 && <div style={{ color: COLORS.muted, fontSize: 28 }}>→</div>}
            </React.Fragment>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 32),
            position: "absolute",
            bottom: 90,
            left: 100,
            borderLeft: `4px solid ${COLORS.accent}`,
            paddingLeft: 20,
            display: "flex",
            gap: 20,
            alignItems: "center",
          }}
        >
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>主讲：曾镜源</div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>嘉应学院计算机学院</div>
        </div>
      </div>
    </Frame>
  );
};
