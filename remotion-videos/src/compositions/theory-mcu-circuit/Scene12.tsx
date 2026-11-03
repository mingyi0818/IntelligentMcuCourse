import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, StepRow, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s12 小结与下一讲
const SUMMARY: { no: number; title: string; desc: string }[] = [
  { no: 1, title: "电源要稳", desc: "电压正确，去耦电容贴着电源脚" },
  { no: 2, title: "时钟要准", desc: "11.0592 的选择是为串口波特率服务" },
  { no: 3, title: "复位要可靠", desc: "RC 电路负责上电清零，按键负责手动重启" },
  { no: 4, title: "下载口要畅通", desc: "串口 ISP 与 SWD 两扇门都要留" },
];

export const Scene12: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="小结">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="11 / 小结"
          title="记住最小系统四要素"
          sub="看懂它，就看懂了所有开发板"
          startFrame={frame}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
            marginTop: 30,
          }}
        >
          {SUMMARY.map((s, i) => (
            <StepRow
              key={s.no}
              no={s.no}
              title={s.title}
              desc={s.desc}
              frame={frame}
              start={26 + i * 18}
              color={COLORS.accent}
            />
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 104), marginTop: 28 }}>
          <Note color={COLORS.green} frame={frame} start={104}>
            下一讲开始进芯片内部：<span style={{ fontWeight: 700 }}>特殊功能寄存器 SFR</span>，所有控制的开关都在那里
          </Note>
        </div>

        {/* 下一讲 */}
        <div
          style={{
            ...fadeSlideUp(frame, 126),
            marginTop: 30,
            background: COLORS.codeBg,
            border: `1px solid ${COLORS.cardLine}`,
            borderRadius: 14,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              background: `${COLORS.orange}22`,
              border: `1px solid ${COLORS.orange}`,
              borderRadius: 8,
              padding: "6px 16px",
              color: COLORS.orange,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            下一讲
          </div>
          <div>
            <div style={{ color: COLORS.text, fontSize: 30, fontWeight: 700 }}>
              特殊功能寄存器 SFR：芯片的开关面板
            </div>
            <div style={{ color: COLORS.muted, fontSize: 24, marginTop: 6 }}>
              P1、TMOD、SCON……每个名字对应一排开关
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
};
