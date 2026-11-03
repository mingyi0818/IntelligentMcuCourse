import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 为什么要重装初值：对比时间线
const Bar: React.FC<{ label: string; from: string; to: string; width: number; color: string; note: string }> = ({
  label,
  from,
  to,
  width,
  color,
  note,
}) => (
  <div style={{ marginBottom: 26 }}>
    <div style={{ color: COLORS.text, fontSize: 27, fontWeight: 700, marginBottom: 10 }}>{label}</div>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ minWidth: 130, color: COLORS.muted, fontSize: 24, fontFamily: "monospace" }}>{from}</div>
      <div style={{ flex: 1, maxWidth: 640, height: 30, background: COLORS.panel, borderRadius: 6, overflow: "hidden", position: "relative" }}>
        <div style={{ width: `${width}%`, height: "100%", background: color, borderRadius: 6 }} />
      </div>
      <div style={{ minWidth: 240, color, fontSize: 24 }}>{note}</div>
    </div>
  </div>
);

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="为何要重装">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 关键细节"
          title="为什么每次都要重装初值"
          sub="方式 1 不是自动重装，不补就变成最长定时"
          startFrame={frame}
        />

        <div style={{ ...fadeSlideUp(frame, 26), marginTop: 56 }}>
          <Bar
            label="正确做法：每次进中断立即重装 0x4BFD"
            from="0x4BFD"
            to="0xFFFF"
            width={30}
            color={COLORS.green}
            note="定时 = 50ms ✔"
          />
          <Bar
            label="忘记重装：计数器从 0 开始数"
            from="0x0000"
            to="0xFFFF"
            width={100}
            color={COLORS.red}
            note="定时 ≈ 71ms ✘"
          />
        </div>

        <div style={{ ...fadeSlideUp(frame, 96), marginTop: 30, maxWidth: 1200 }}>
          <Note color={COLORS.yellow} frame={frame} start={96}>
            50ms 变成约 71ms，误差 42%；<span style={{ fontWeight: 700 }}>跑一个电子钟，一天能差十几分钟</span>
          </Note>
        </div>

        <div style={{ ...fadeSlideUp(frame, 130), marginTop: 24, color: COLORS.muted, fontSize: 26, maxWidth: 1200 }}>
          方式 2（8 位自动重装）没有这个问题，所以做波特率发生器时大家都用方式 2
        </div>
      </div>
    </Frame>
  );
};
