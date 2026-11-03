import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s13 与 STC 对比：HAL + CubeMX 的价值
const ROWS = [
  { k: "工程文件数", a: "1 个 .uvproj + 1 个 .c", b: "数百个文件（驱动 + 中间件）" },
  { k: "初始化代码", a: "自己写（几十行）", b: "CubeMX 自动生成（上千行）" },
  { k: "你需要写的", a: "几乎全部", b: "只有业务逻辑那几行" },
  { k: "换芯片成本", a: "基本重写", b: "改 .ioc 重新生成即可" },
  { k: "学习曲线", a: "浅（寄存器少）", b: "陡（先学规则）" },
];

export const Scene13: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="范式对比">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="12 / 换个视角看"
          title="HAL + CubeMX 换来了什么"
          sub="把复杂配置自动化，让你专注业务逻辑"
          startFrame={frame}
        />

        <div style={{ marginTop: 40, border: `1px solid ${COLORS.cardLine}`, borderRadius: 16, overflow: "hidden" }}>
          <div style={{ display: "flex", background: COLORS.panel }}>
            {["对比点", "STM32 标准写法（不用）", "HAL + CubeMX（本课程）"].map((h, i) => (
              <div
                key={h}
                style={{
                  flex: i === 0 ? 1 : 1.7,
                  padding: "17px 24px",
                  color: i === 2 ? COLORS.accent : COLORS.text,
                  fontSize: 26,
                  fontWeight: 700,
                  borderRight: i < 2 ? `1px solid ${COLORS.cardLine}` : undefined,
                }}
              >
                {h}
              </div>
            ))}
          </div>
          {ROWS.map((r, i) => (
            <div
              key={r.k}
              style={{
                ...fadeSlideUp(frame, 20 + i * 12),
                display: "flex",
                background: i % 2 ? COLORS.card : "transparent",
                borderTop: `1px solid ${COLORS.cardLine}`,
              }}
            >
              <div style={{ flex: 1, padding: "15px 24px", color: COLORS.muted, fontSize: 24, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.k}
              </div>
              <div style={{ flex: 1.7, padding: "15px 24px", color: COLORS.text, fontSize: 24, borderRight: `1px solid ${COLORS.cardLine}` }}>
                {r.a}
              </div>
              <div style={{ flex: 1.7, padding: "15px 24px", color: COLORS.accent, fontSize: 24 }}>
                {r.b}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 30 }}>
          <Note color={COLORS.accent} frame={frame} start={100}>
            代价是你必须理解这套生成规则——<span style={{ fontWeight: 700 }}>所以这一讲花了大量篇幅讲配置流程</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
