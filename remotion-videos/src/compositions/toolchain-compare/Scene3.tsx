import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s3 MDK-ARM
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="MDK-ARM">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="02 / 工具一"
          title="MDK-ARM：ARM 官方全家桶"
          sub="就是 Keil，编辑编译下载调试一个界面全包"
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
              <span style={{ color: COLORS.muted }}>μVision 界面里：</span>
              <br />
              <span style={{ color: COLORS.accent }}>编辑</span> → 代码编辑器
              <br />
              <span style={{ color: COLORS.accent }}>编译</span> → ARM 编译器
              <br />
              <span style={{ color: COLORS.accent }}>下载</span> → ST-Link / J-Link
              <br />
              <span style={{ color: COLORS.accent }}>调试</span> → 断点 · 变量 · 寄存器
            </div>

            <div style={{ ...fadeSlideUp(frame, 100), marginTop: 24 }}>
              <Note color={COLORS.accent} frame={frame} start={100}>
                国内教材、实验指导书、网课几乎都基于它，<span style={{ fontWeight: 700 }}>资料最多是它最大的优势</span>
              </Note>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 40),
                color: COLORS.green,
                fontSize: 26,
                fontWeight: 800,
                marginBottom: 4,
              }}
            >
              强项
            </div>
            <Bullet text="调试体验直观：断点、观察窗口一目了然" color={COLORS.green} />
            <Bullet text="安装即用，不需要配环境" color={COLORS.green} />
            <Bullet text="学习资料和例程最丰富" color={COLORS.green} />
            <div style={{ ...fadeSlideUp(frame, 76), color: COLORS.red, fontSize: 26, fontWeight: 800, marginTop: 10, marginBottom: 4 }}>
              短板
            </div>
            <Bullet text="Windows 专用，跨平台支持弱" color={COLORS.red} />
            <Bullet text="命令行与自动化能力一般" color={COLORS.red} />
          </div>
        </div>
      </div>
    </Frame>
  );
};
