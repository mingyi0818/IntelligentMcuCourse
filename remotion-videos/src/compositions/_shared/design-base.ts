// 全站共享设计常量（所有组合共用；各组合的 design.ts 再补充自己的 SCENES/VIDEO）
export const COLORS = {
  bg: "#0B1120",
  panel: "#111c33",
  card: "#16233f",
  cardLine: "#22324f",
  text: "#E8EEF7",
  muted: "#8aa0c0",
  primary: "#3B82F6",
  accent: "#22D3EE",
  orange: "#F97316",
  green: "#34D399",
  yellow: "#FBBF24",
  red: "#F87171",
  codeBg: "#0d1526",
};

export const FONT = "Inter";
export const MONO = "JetBrains Mono";

// 时间轴场景条目类型（timings.generated.json 的 scenes[] 元素）
export type TimingScene = {
  id: string;
  start: number;
  durFrames: number;
  narration: string;
  subs: { text: string; startSec: number; endSec: number }[];
  engine: string;
};

// 右上角头像尺寸/定位（Frame 与各场景标题据此避让）
export const AVATAR = {
  size: 132,
  top: 80,
  right: 36,
  safeRight: 180, // 场景标题右侧避让宽度
};

export const VIDEO_SIZE = {
  width: 1920,
  height: 1080,
};
