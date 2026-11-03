import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT } from "./design";
import { fadeSlideUp, popIn } from "../_shared/anim";

// s1 片头：标题 + 副标题 + 署名
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="第1讲 课程导论">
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
          单片机原理及应用
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 10),
            color: COLORS.text,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          单片机是什么
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 20),
            color: COLORS.muted,
            fontSize: 38,
            marginTop: 28,
          }}
        >
          从身边的电器到物联网世界
        </div>

        {/* 装饰：芯片引脚 */}
        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: 130,
            display: "flex",
            gap: 10,
            alignItems: "flex-end",
          }}
        >
          {[40, 62, 34, 78, 46, 58, 30, 68].map((h, i) => (
            <div
              key={i}
              style={{
                ...popIn(frame, 24 + i * 4, 30),
                width: 10,
                height: h,
                background: COLORS.accent,
                opacity: 0.55,
                borderRadius: 2,
              }}
            />
          ))}
        </div>

        {/* 署名条 */}
        <div
          style={{
            ...fadeSlideUp(frame, 34),
            position: "absolute",
            bottom: 90,
            left: 100,
            display: "flex",
            alignItems: "center",
            gap: 20,
            borderLeft: `4px solid ${COLORS.accent}`,
            paddingLeft: 20,
          }}
        >
          <div style={{ color: COLORS.text, fontSize: 32, fontWeight: 700 }}>
            主讲：曾镜源
          </div>
          <div style={{ color: COLORS.muted, fontSize: 26 }}>
            嘉应学院计算机学院
          </div>
        </div>
      </div>
    </Frame>
  );
};
