import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s2 身边的单片机：生活实例网格
const ITEMS = [
  { icon: "🍚", name: "电饭煲", desc: "控温与定时" },
  { icon: "🧊", name: "空调遥控", desc: "红外编码收发" },
  { icon: "🚗", name: "汽车电子", desc: "发动机与安全气囊" },
  { icon: "🧸", name: "智能玩具", desc: "声光动作控制" },
  { icon: "⌚", name: "电子手表", desc: "低功耗计时" },
  { icon: "🔒", name: "共享单车锁", desc: "通信与解锁" },
];

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="应用场景">
      <div
        style={{
          padding: `54px ${AVATAR.safeRight}px 40px 60px`,
          fontFamily: FONT,
        }}
      >
        <div
          style={{
            ...fadeSlideUp(frame, 0),
            color: COLORS.accent,
            fontSize: 30,
            marginBottom: 8,
          }}
        >
          01 / 它藏在哪里
        </div>
        <div
          style={{
            ...fadeSlideUp(frame, 6),
            color: COLORS.text,
            fontSize: 54,
            fontWeight: 800,
            marginBottom: 36,
          }}
        >
          单片机就在你身边
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 22,
          }}
        >
          {ITEMS.map((it, i) => (
            <div
              key={it.name}
              style={{
                ...staggerList(frame, i, 8, 14),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 16,
                padding: "26px 28px",
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div style={{ fontSize: 46 }}>{it.icon}</div>
              <div>
                <div
                  style={{
                    color: COLORS.text,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  {it.name}
                </div>
                <div style={{ color: COLORS.muted, fontSize: 22, marginTop: 4 }}>
                  {it.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            ...fadeSlideUp(frame, 70),
            marginTop: 34,
            background: "rgba(34,211,238,0.12)",
            borderLeft: `4px solid ${COLORS.accent}`,
            borderRadius: 10,
            padding: "18px 26px",
            color: COLORS.text,
            fontSize: 28,
          }}
        >
          凡是需要自动控制的电器，几乎都有一颗单片机在干活
        </div>
      </div>
    </Frame>
  );
};
