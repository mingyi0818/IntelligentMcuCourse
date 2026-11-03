import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s10 板子不跑的排查顺序
const STEPS: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "查电源", desc: "万用表量电源脚，有没有额定电压" },
  { no: 2, title: "查复位", desc: "复位脚电平是否已释放（不在复位状态）" },
  { no: 3, title: "查时钟", desc: "有示波器就看晶振有没有起振" },
  { no: 4, title: "查下载口与程序", desc: "确认程序真的烧进去了、启动配置正确" },
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="排查顺序">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="09 / 排错"
          title="板子不跑，按这个顺序查"
          sub="从最便宜的检查开始，别一上来就怪芯片"
          startFrame={frame}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 36 }}>
          {STEPS.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              frame={frame}
              start={24 + i * 18}
              color={COLORS.accent}
            />
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 100), marginTop: 30 }}>
          <Note color={COLORS.yellow} frame={frame} start={100}>
            经验值：九成「板子坏了」最后都是<span style={{ fontWeight: 700 }}>电源没接好、复位没释放、程序没烧进去</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
