import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO, AVATAR } from "./design";
import { SceneTitle, Bullet, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s4 CMake 工具链
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="CMake 工具链">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="03 / 工具二"
          title="CMake 工具链：命令行的力量"
          sub="VS Code + CMake + 交叉编译器，三件套"
          startFrame={frame}
        />

        <div style={{ display: "flex", gap: 44, marginTop: 34 }}>
          <div style={{ width: 700 }}>
            <div
              style={{
                ...fadeSlideUp(frame, 24),
                background: COLORS.codeBg,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 14,
                padding: "22px 26px",
                fontFamily: MONO,
                fontSize: 25,
                lineHeight: 1.9,
              }}
            >
              <span style={{ color: COLORS.muted }}># 一条命令完成编译</span>
              <br />
              <span style={{ color: COLORS.green }}>$ cmake -B build</span>
              <br />
              <span style={{ color: COLORS.green }}>$ cmake --build build</span>
              <br />
              <br />
              <span style={{ color: COLORS.muted }}># 生成物</span>
              <br />
              <span style={{ color: COLORS.accent }}>firmware.elf / firmware.hex</span>
            </div>

            <div style={{ ...fadeSlideUp(frame, 100), marginTop: 24 }}>
              <Note color={COLORS.accent} frame={frame} start={100}>
                工程里那个 <span style={{ fontFamily: MONO }}>CMakeLists.txt</span> 就是构建说明书，团队里谁的电脑都能一键复现
              </Note>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ ...fadeSlideUp(frame, 40), color: COLORS.green, fontSize: 26, fontWeight: 800 }}>
              强项
            </div>
            <Bullet text="跨平台：Windows、Linux、macOS 都能跑" color={COLORS.green} />
            <Bullet text="可自动化，方便接入持续集成" color={COLORS.green} />
            <Bullet text="贴近企业真实项目流程" color={COLORS.green} />
            <div style={{ ...fadeSlideUp(frame, 74), color: COLORS.red, fontSize: 26, fontWeight: 800, marginTop: 10, marginBottom: 4 }}>
              短板
            </div>
            <Bullet text="要手动装好几样工具，配置有门槛" color={COLORS.red} />
            <Bullet text="图形化调试依赖插件，不如 MDK 直观" color={COLORS.red} />
          </div>
        </div>
      </div>
    </Frame>
  );
};
