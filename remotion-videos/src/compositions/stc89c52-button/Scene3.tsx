import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 按键是什么：轻触按键剖面示意 + 两态
const KeyDiagram: React.FC<{ pressed: boolean; scale?: number }> = ({
  pressed,
  scale = 1,
}) => {
  const drop = pressed ? 26 : 0;
  const gap = pressed ? 0 : 14;
  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
      {/* 外壳 */}
      <div
        style={{
          width: 300,
          height: 190,
          border: `2px solid ${COLORS.cardLine}`,
          borderRadius: 14,
          background: "rgba(22,35,63,0.5)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* 按钮帽 */}
        <div
          style={{
            position: "absolute",
            top: 22 + drop,
            left: 105,
            width: 90,
            height: 44,
            borderRadius: 8,
            background: pressed ? COLORS.orange : COLORS.primary,
            boxShadow: `0 0 26px ${pressed ? "rgba(249,115,22,0.55)" : "rgba(59,130,246,0.35)"}`,
          }}
        />
        {/* 弹片（穹顶） */}
        <div
          style={{
            position: "absolute",
            top: 92 + drop * 0.55,
            left: 78,
            width: 144,
            height: 54 - drop * 0.5,
            border: `3px solid ${pressed ? COLORS.orange : COLORS.muted}`,
            borderTopLeftRadius: 76,
            borderTopRightRadius: 76,
            borderBottom: "none",
            opacity: 0.95,
          }}
        />
        {/* 触点 A / B */}
        <div
          style={{
            position: "absolute",
            top: 146,
            left: 92,
            width: 44,
            height: 10,
            borderRadius: 4,
            background: pressed ? COLORS.orange : COLORS.muted,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 146,
            left: 164,
            width: 44,
            height: 10,
            borderRadius: 4,
            background: pressed ? COLORS.orange : COLORS.muted,
          }}
        />
        {/* 间隙标注 */}
        {!pressed && (
          <div
            style={{
              position: "absolute",
              top: 126,
              left: 140,
              width: 20,
              height: gap + 12,
              borderLeft: `1px dashed ${COLORS.red}`,
              borderRight: `1px dashed ${COLORS.red}`,
            }}
          />
        )}
        {/* 引脚 */}
        {[96, 180].map((x) => (
          <div
            key={x}
            style={{
              position: "absolute",
              bottom: 0,
              left: x,
              width: 12,
              height: 30,
              background: COLORS.muted,
            }}
          />
        ))}
      </div>
      {/* 状态标签 */}
      <div
        style={{
          marginTop: 14,
          display: "inline-block",
          padding: "8px 22px",
          borderRadius: 999,
          fontSize: 26,
          fontWeight: 800,
          color: pressed ? COLORS.orange : COLORS.muted,
          border: `2px solid ${pressed ? COLORS.orange : COLORS.cardLine}`,
          background: pressed ? "rgba(249,115,22,0.14)" : "transparent",
        }}
      >
        {pressed ? "触点闭合 · 导通" : "触点弹开 · 断开"}
      </div>
    </div>
  );
};

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  // 演示节奏：前 8 秒未按，之后交替演示按下/松手
  const cycle = Math.floor(frame / 150);
  const pressed = cycle % 2 === 1;

  return (
    <Frame label="元件认知">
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
          index="02 / 输入设备的原型"
          title="轻触按键是什么"
          sub="一个弹性触点，只有两种状态"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 60, marginTop: 60, flex: 1, alignItems: "center" }}>
          <div style={{ ...fadeSlideUp(frame, 22), flexShrink: 0, transform: "scale(1.28)", transformOrigin: "center" }}>
            <KeyDiagram pressed={pressed} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 34, flex: 1 }}>
            {[
              "内部是一组弹性金属触点，按下闭合、松手弹开",
              "它只有两个状态：通 和 断",
              "所以单片机读到的，就是一个电平",
              "所有输入设备——键盘、遥控器、限位开关——本质都是它",
            ].map((t, i) => (
              <div key={t} style={{ ...fadeSlideUp(frame, 34 + i * 16) }}>
                <Bullet text={t} color={COLORS.orange} size={30} />
              </div>
            ))}

            <div
              style={{
                ...fadeSlideUp(frame, 110),
                marginTop: 8,
                display: "flex",
                alignItems: "center",
                gap: 18,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                background: COLORS.card,
                padding: "16px 24px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 24 }}>当前引脚电平</div>
              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  color: pressed ? COLORS.red : COLORS.green,
                }}
              >
                {pressed ? "0（低）" : "1（高）"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
