import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s2 两条纪律
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="两条纪律">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="01 / 先立规矩"
          title="本课程对 STM32 的两条硬要求"
          sub="不满足这两条，代码不算合格"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 46, marginTop: 56 }}>
          {[
            {
              n: "纪律一",
              t: "全程使用 HAL 库",
              c: COLORS.accent,
              items: [
                "不要用标准外设库（STD 库，已停止维护）",
                "不要直接操作寄存器",
                "除非有充分理由并在注释中说明",
              ],
            },
            {
              n: "纪律二",
              t: "外设配置全部交给 CubeMX",
              c: COLORS.orange,
              items: [
                "不要手工编写初始化代码",
                "不要随意改动生成文件",
                "用户代码只写在指定的注释块内",
              ],
            },
          ].map((s, i) => (
            <div
              key={s.n}
              style={{
                ...fadeSlideUp(frame, 28 + i * 22),
                flex: 1,
                background: COLORS.card,
                border: `1px solid ${s.c}`,
                borderRadius: 16,
                padding: "28px 32px",
              }}
            >
              <div style={{ color: s.c, fontSize: 24, fontWeight: 800, letterSpacing: 2 }}>{s.n}</div>
              <div style={{ color: COLORS.text, fontSize: 36, fontWeight: 800, marginTop: 10, marginBottom: 22 }}>
                {s.t}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {s.items.map((x) => (
                  <div key={x} style={{ display: "flex", gap: 12, color: COLORS.muted, fontSize: 25, lineHeight: 1.45 }}>
                    <span style={{ color: s.c }}>·</span>
                    {x}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 42 }}>
          <Note color={COLORS.yellow} frame={frame} start={110}>
            为什么要这么严？因为工程规范不是限制，<span style={{ fontWeight: 700 }}>是让你三年后还能看懂自己代码的保障</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
