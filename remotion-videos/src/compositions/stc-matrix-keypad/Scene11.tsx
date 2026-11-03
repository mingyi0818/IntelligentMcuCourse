import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note, StepRow } from "../_shared/ui";

// s11 综合练习：串口打印 + LED 控制
const STEPS = [
  { no: 1, title: "先用串口打印键号", desc: "printf 把 KeyScan 的返回值发到电脑，肉眼确认键值对不对" },
  { no: 2, title: "再接 LED 显示", desc: "键 1~8 控制八种 LED 效果，验证业务逻辑" },
  { no: 3, title: "最后加组合键", desc: "两个键同时按（注意鬼键限制）触发特殊功能" },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const active = Math.min(2, Math.floor((frame - 24) / 64));
  return (
    <Frame label="综合练习">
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
          index="10 / 动手练"
          title="做一个十六键控制器"
          sub="分三步推进，每步都可验证"
          startFrame={frame}
        />

        <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              color={COLORS.accent}
              frame={frame}
              start={24 + i * 16}
              active={i <= active}
            />
          ))}
        </div>

        <div style={{ marginTop: 26 }}>
          <Note color={COLORS.green} frame={frame} start={110}>
            调试顺序很重要：<span style={{ fontWeight: 700 }}>先确认数据对，再确认逻辑对</span>，最后才做界面
          </Note>
        </div>
      </div>
    </Frame>
  );
};
