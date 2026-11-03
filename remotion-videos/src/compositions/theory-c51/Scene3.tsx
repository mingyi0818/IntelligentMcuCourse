import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, MONO } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { CodeBlock } from "../_shared/CodeBlock";
import { fadeSlideUp, staggerList } from "../_shared/anim";

// s3 存储区修饰符
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { k: "data", s: "低 128 字节", sp: "最快", use: "常用变量", c: COLORS.green },
    { k: "idata", s: "全部 256 字节", sp: "快", use: "更多变量", c: COLORS.accent },
    { k: "xdata", s: "外部扩展空间", sp: "慢", use: "大数据缓冲", c: COLORS.orange },
    { k: "code", s: "Flash 程序存储器", sp: "只读", use: "表格 / 字符串", c: "#c586f0" },
  ];
  return (
    <Frame label="第4讲 C51 编程语言">
      <SceneTitle title="存储区修饰符 —— 变量住在哪一层" />
      <div style={{ ...staggerList(frame, 0, 8), position: "absolute", top: 180, left: 100, width: 940, display: "flex", flexDirection: "column", gap: 12, fontFamily: FONT }}>
        {rows.map((r, i) => (
          <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 20, padding: "14px 22px", borderRadius: 12, background: COLORS.card, border: `2px solid ${r.c}` }}>
            <div style={{ color: r.c, fontSize: 27, fontWeight: 800, fontFamily: MONO, width: 140 }}>{r.k}</div>
            <div style={{ color: COLORS.text, fontSize: 24, width: 280 }}>{r.s}</div>
            <div style={{ color: COLORS.muted, fontSize: 22, width: 100 }}>{r.sp}</div>
            <div style={{ color: COLORS.muted, fontSize: 22, marginLeft: "auto" }}>→ {r.use}</div>
          </div>
        ))}
      </div>

      <div style={{ ...staggerList(frame, 45, 0), position: "absolute", top: 210, right: 110, width: 640 }}>
        <CodeBlock
          lang="C51"
          title="code 表格：存 Flash、不占 RAM"
          code={"unsigned char code seg[] = {\n  0x3F, 0x06, 0x5B, 0x4F,\n  0x66, 0x6D, 0x7D, 0x07\n};\n\nP1 = seg[i];  // 查表"}
          fontSize={24}
        />
      </div>

      <div style={{ ...fadeSlideUp(frame, 90), position: "absolute", bottom: 110, left: 100, right: 110 }}>
        <Note>记忆法：data 像口袋（小而快），xdata 像仓库（大而慢），code 像印刷品（只能读不能改）</Note>
      </div>
    </Frame>
  );
};
