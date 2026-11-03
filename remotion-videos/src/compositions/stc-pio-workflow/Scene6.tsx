import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";
import { CodeBlock } from "../_shared/CodeBlock";

// s6 实用选项：监视器/下载速率/优化/HEX
const INI = `[env:stc89c52rc]
platform  = intel_mcs51
board     = stc89c52rc
framework = mcs51

; 串口监视器波特率，与程序里保持一致
monitor_speed = 9600

; 下载速率，STC 的 ISP 建议 9600
upload_speed  = 9600

; 优化级别：less 平衡体积与可读性
build_flags   = -O less`;

const TIPS = [
  "monitor_speed 必须和串口初始化里的波特率一致，否则显示乱码",
  "upload_speed 别贪快，STC 冷启动握手对速率敏感",
  "配置写在文件里，换电脑复制 ini 就能复现环境",
];

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="实用选项">
      <div style={{ padding: `54px ${AVATAR.safeRight}px 40px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 常用选项"
          title="再配几行，少踩几个坑"
          sub="串口速率、下载速率、优化级别"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 50, marginTop: 40 }}>
          <div style={{ ...fadeSlideUp(frame, 20), width: 880 }}>
            <CodeBlock code={INI} title="platformio.ini（完整）" lang="INI" />
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22, paddingTop: 6 }}>
            {TIPS.map((t, i) => (
              <div
                key={t}
                style={{
                  ...fadeSlideUp(frame, 46 + i * 20),
                  background: COLORS.card,
                  border: `1px solid ${COLORS.cardLine}`,
                  borderRadius: 12,
                  padding: "18px 22px",
                  color: COLORS.text,
                  fontSize: 26,
                  lineHeight: 1.45,
                }}
              >
                {t}
              </div>
            ))}

            <div style={{ ...fadeSlideUp(frame, 130), marginTop: 8 }}>
              <Note color={COLORS.orange} frame={frame} start={130}>
                PlatformIO 默认<span style={{ fontWeight: 700 }}>只生成 elf/hex 到 .pio 目录</span>
                ；用 STC-ISP 下载时直接指向 .pio/build/stc89c52rc/firmware.hex
              </Note>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
