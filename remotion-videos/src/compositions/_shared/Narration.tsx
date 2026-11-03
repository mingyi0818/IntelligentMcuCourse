import React from "react";
import { Audio, staticFile } from "remotion";
import { Subtitle } from "./Subtitle";
import type { TimingScene } from "./design-base";

// 场景旁白二合一：Audio + 句级字幕（同一 Sequence 内，相对帧天然对齐）
// 应用户要求（2026-10-13）：全站移除右上角头像，不再做口型配对
// scenes 由各组合的本地包装层传入（来自该组合的 timings.generated.json）
export const Narration: React.FC<{
  sceneId: string;
  scenes: TimingScene[];
}> = ({ sceneId, scenes }) => {
  const scene = scenes.find((s) => s.id === sceneId);
  if (!scene) return null;
  const audioSrc = staticFile(scene.narration);
  return (
    <>
      <Audio src={audioSrc} />
      <Subtitle subs={scene.subs} />
    </>
  );
};
