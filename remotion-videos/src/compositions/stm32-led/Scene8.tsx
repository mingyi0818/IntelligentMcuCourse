import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s8 调试接口 + 生成代码
export const Scene8: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="生成代码">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="07 / 最后两步"
          title="调试接口 + 生成工程"
          sub="Serial Wire 这一项千万别漏"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 48, marginTop: 48 }}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 26),
                background: "rgba(248,113,113,0.10)",
                border: `1px solid ${COLORS.red}`,
                borderRadius: 16,
                padding: "26px 30px",
              }}
            >
              <div style={{ color: COLORS.red, fontSize: 26, fontWeight: 800, marginBottom: 14 }}>
                ⚠ 必做：配置调试接口
              </div>
              <div style={{ color: COLORS.text, fontSize: 26, lineHeight: 1.55 }}>
                在 <span style={{ fontFamily: "monospace", color: COLORS.accent }}>SYS</span> 分组里，
                把 <span style={{ fontFamily: "monospace", color: COLORS.accent }}>Debug</span> 改成{" "}
                <span style={{ fontFamily: "monospace", color: COLORS.orange }}>Serial Wire</span>
              </div>
              <div style={{ color: COLORS.muted, fontSize: 23, marginTop: 14, lineHeight: 1.5 }}>
                不配的话，下载一次程序后芯片会被锁死，要用 BOOT0 拉高才能救回来
              </div>
            </div>

            <div
              style={{
                ...fadeSlideUp(frame, 62),
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderLeft: `5px solid ${COLORS.accent}`,
                borderRadius: 14,
                padding: "22px 28px",
              }}
            >
              <div style={{ color: COLORS.accent, fontSize: 25, fontWeight: 800, marginBottom: 14 }}>
                工程选项设置
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, color: COLORS.text, fontSize: 24 }}>
                <div>· Project Name：填 LedBlink</div>
                <div>· Toolchain：选 MDK-ARM，版本 V5</div>
                <div>· Code Generator：勾选只生成必要文件</div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 4 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 96),
                background: COLORS.codeBg,
                border: "1px solid #1e2d4d",
                borderRadius: 14,
                padding: "24px 28px",
              }}
            >
              <div style={{ color: COLORS.muted, fontSize: 21, marginBottom: 16 }}>生成的工程结构</div>
              <div style={{ fontFamily: "monospace", fontSize: 21, color: "#cfe3ff", lineHeight: 1.9 }}>
                LedBlink/
                <br />
                ├─ Core/Src/main.c　← 你写代码的地方
                <br />
                ├─ Core/Inc/
                <br />
                ├─ Drivers/STM32F4xx_HAL_Driver/
                <br />
                ├─ Drivers/CMSIS/
                <br />
                └─ LedBlink.ioc　← 工程配置，可再打开
              </div>
            </div>

            <div style={{ ...fadeSlideUp(frame, 140) }}>
              <Note color={COLORS.orange} frame={frame} start={140}>
                点右上角 <span style={{ fontWeight: 700 }}>GENERATE CODE</span>，完成后会提示打开工程
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
