import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp } from "../_shared/anim";

// s1 片头：四要素
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第2讲 单片机最小系统">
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
        <div
          style={{
            ...fadeSlideUp(frame, 0),
            color: COLORS.accent,
            fontSize: 34,
            letterSpacing: 6,
            marginBottom: 24,
          }}
        >
          单片机原理及应用 · 第一部分
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 10),
            color: COLORS.text,
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.16,
          }}
        >
          最小系统四要素
          <br />
          让芯片跑起来的最少电路
        </div>
        <div style={{ ...fadeSlideUp(frame, 20), color: COLORS.muted, fontSize: 38, marginTop: 26 }}>
          电源 · 时钟 · 复位 · 下载口
        </div>

        {/* 四要素卡片 */}
        <div
          style={{
            ...fadeSlideUp(frame, 30),
            position: "absolute",
            right: 110,
            bottom: 180,
            display: "grid",
            gridTemplateColumns: "repeat(2, 220px)",
            gap: 18,
          }}
        >
          {[
            { t: "电源", c: COLORS.orange, i: "⚡" },
            { t: "时钟", c: COLORS.accent, i: "~" },
            { t: "复位", c: COLORS.green, i: "↺" },
            { t: "下载口", c: COLORS.primary, i: "⇅" },
          ].map((x, i) => (
            <div
              key={x.t}
              style={{
                padding: "22px 0",
                textAlign: "center",
                borderRadius: 14,
                background: COLORS.card,
                border: `2px solid ${x.c}`,
                color: x.c,
                fontSize: 28,
                fontWeight: 800,
                opacity: 0.25 + 0.75 * Math.min(1, Math.max(0, (frame - 30 - i * 12) / 16)),
              }}
            >
              <div style={{ fontSize: 34 }}>{x.i}</div>
              <div style={{ marginTop: 6 }}>{x.t}</div>
            </div>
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
