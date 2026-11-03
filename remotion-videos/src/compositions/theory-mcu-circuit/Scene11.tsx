import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s11 最小系统与外设的关系：骨架与肌肉
export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="骨架与肌肉">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="10 / 关系"
          title="最小系统是骨架，外设是肌肉"
          sub="先骨架画对，再一个一个往上挂"
          startFrame={frame}
        />

        <div
          style={{
            ...fadeSlideUp(frame, 26),
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
          }}
        >
          {/* 核心：最小系统 */}
          <div
            style={{
              width: 420,
              padding: "34px 0",
              textAlign: "center",
              borderRadius: 18,
              background: `${COLORS.accent}14`,
              border: `3px solid ${COLORS.accent}`,
            }}
          >
            <div style={{ color: COLORS.accent, fontSize: 34, fontWeight: 800 }}>最小系统</div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 10 }}>电源 · 时钟 · 复位 · 下载口</div>
            <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 6 }}>—— 骨架 ——</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "0 8px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 70,
                  height: 3,
                  background: COLORS.cardLine,
                  transform: `translateX(${i * 6}px)`,
                }}
              />
            ))}
          </div>

          {/* 外设 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 210px)", gap: 16 }}>
            {["LED / 数码管", "按键 / 矩阵键盘", "串口 / 传感器", "电机 / 风扇", "OLED 显示", "无线模块"].map(
              (t, i) => (
                <div
                  key={t}
                  style={{
                    ...fadeSlideUp(frame, 44 + i * 10),
                    padding: "16px 0",
                    textAlign: "center",
                    borderRadius: 12,
                    background: COLORS.card,
                    border: `1px solid ${COLORS.cardLine}`,
                    color: COLORS.text,
                    fontSize: 23,
                  }}
                >
                  {t}
                </div>
              ),
            )}
          </div>
        </div>

        <div style={{ ...fadeSlideUp(frame, 110), marginTop: 40 }}>
          <Note color={COLORS.accent} frame={frame} start={110}>
            学会画最小系统，<span style={{ fontWeight: 700 }}>你就具备了看懂任何开发板、设计自己板子的能力</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
