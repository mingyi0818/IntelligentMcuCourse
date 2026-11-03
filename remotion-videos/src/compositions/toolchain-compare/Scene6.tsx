import React from "react";
import { useCurrentFrame } from "remotion";
import { Frame } from "./Frame";
import { COLORS, FONT, AVATAR } from "./design";
import { SceneTitle, Note } from "../_shared/ui";
import { fadeSlideUp } from "../_shared/anim";

// s6 对比表
type Cell = { t: string; ok?: "good" | "mid" | "bad" };
const ROWS: { k: string; mdk: Cell; cmake: Cell; cube: Cell }[] = [
  { k: "安装难度", mdk: { t: "一个安装包" }, cmake: { t: "需装三件套", ok: "bad" }, cube: { t: "一个安装包" } },
  { k: "上手速度", mdk: { t: "最快", ok: "good" }, cmake: { t: "有门槛", ok: "bad" }, cube: { t: "较快" } },
  { k: "调试体验", mdk: { t: "非常直观", ok: "good" }, cmake: { t: "依赖插件" }, cube: { t: "直观", ok: "good" } },
  { k: "跨平台", mdk: { t: "仅 Windows", ok: "bad" }, cmake: { t: "全平台", ok: "good" }, cube: { t: "Win/Linux" } },
  { k: "自动化/CI", mdk: { t: "一般", ok: "mid" }, cmake: { t: "最强", ok: "good" }, cube: { t: "一般", ok: "mid" } },
  { k: "资料丰富度", mdk: { t: "最多", ok: "good" }, cmake: { t: "较多" }, cube: { t: "官方文档全" } },
  { k: "学习期费用", mdk: { t: "免费(32KB内)" }, cmake: { t: "全免费", ok: "good" }, cube: { t: "全免费", ok: "good" } },
];

const COLOR_OF: Record<string, string> = {
  good: COLORS.green,
  mid: COLORS.yellow,
  bad: COLORS.red,
};

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame label="对比总表">
      <div style={{ padding: `52px ${AVATAR.safeRight}px 36px 60px`, fontFamily: FONT }}>
        <SceneTitle
          index="05 / 对比"
          title="七个维度放在一起看"
          sub="没有全能冠军，只有场景是否合适"
          startFrame={frame}
        />

        <div style={{ marginTop: 32 }}>
          <div style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div />
            {["MDK-ARM", "CMake", "STM32CubeIDE"].map((h, i) => (
              <div
                key={h}
                style={{
                  ...fadeSlideUp(frame, 20 + i * 8),
                  textAlign: "center",
                  color: [COLORS.accent, COLORS.orange, COLORS.green][i],
                  fontSize: 27,
                  fontWeight: 800,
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
                ...fadeSlideUp(frame, 30 + i * 14),
                display: "grid",
                gridTemplateColumns: "260px 1fr 1fr 1fr",
                gap: 12,
                alignItems: "center",
                background: COLORS.card,
                border: `1px solid ${COLORS.cardLine}`,
                borderRadius: 12,
                padding: "13px 20px",
                marginBottom: 10,
              }}
            >
              <div style={{ color: COLORS.text, fontSize: 25, fontWeight: 700 }}>{r.k}</div>
              {[r.mdk, r.cmake, r.cube].map((c, j) => (
                <div
                  key={j}
                  style={{
                    textAlign: "center",
                    color: c.ok ? COLOR_OF[c.ok] : COLORS.muted,
                    fontSize: 24,
                    fontWeight: c.ok === "good" ? 700 : 400,
                  }}
                >
                  {c.t}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{ ...fadeSlideUp(frame, 140), marginTop: 24 }}>
          <Note color={COLORS.yellow} frame={frame} start={140}>
            记住结论：<span style={{ fontWeight: 700 }}>MDK 适合教学入门，CMake 适合工程实践，CubeIDE 适合快速原型</span>
          </Note>
        </div>
      </div>
    </Frame>
  );
};
