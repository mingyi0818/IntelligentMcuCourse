import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s5 STM32CubeIDE
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="STM32CubeIDE">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="04 / 工具三"
          title="STM32CubeIDE：ST 官方免费全家桶"
          sub="基于 Eclipse，最大特点是内置 CubeMX"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ flex: 1 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "20px 26px",
                fontFamily: "monospace",
                fontSize: 24,
                lineHeight: 1.9,
              }}
            >
              <span style={{ color: COLORS.muted }}>一个软件里完成：</span>
              <br />
              <span style={{ color: COLORS.accent }}>配置外设</span> → CubeMX 视图
              <br />
              <span style={{ color: COLORS.accent }}>生成代码</span> → 自动初始化
              <br />
              <span style={{ color: COLORS.accent }}>编译</span> → GCC 工具链
              <br />
              <span style={{ color: COLORS.accent }}>调试</span> → SWD 在线调试
            </div>

            <div style={{ ...fadeSlideUp(frame, 100), marginTop: 24 }}>
              <Note color={COLORS.accent} frame={frame} start={100}>
                对教学完全<span style={{ fontWeight: 700 }}>免费且无代码量限制</span>，实验室批量安装很省事
              </Note>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ ...fadeSlideUp(frame, 40), color: COLORS.green, fontSize: 26, fontWeight: 800 }}>
              强项
            </div>
            <Bullet text="从配置到调试一条龙，切换零成本" color={COLORS.green} />
            <Bullet text="官方免费，授权无忧" color={COLORS.green} />
            <Bullet text="新项目上手快，适合快速原型" color={COLORS.green} />
            <div style={{ ...fadeSlideUp(frame, 74), color: COLORS.red, fontSize: 26, fontWeight: 800, marginTop: 10, marginBottom: 4 }}>
              短板
            </div>
            <Bullet text="Eclipse 界面偏重，启动慢" color={COLORS.red} />
            <Bullet text="与传统教材界面差异大" color={COLORS.red} />
          </div>
        </div>
      </div>
    </Frame>
  );
};
