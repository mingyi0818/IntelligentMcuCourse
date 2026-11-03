import timings from "./timings.generated.json";
import {
  COLORS as BASE_COLORS,
  FONT as BASE_FONT,
  MONO as BASE_MONO,
  AVATAR as BASE_AVATAR,
  TimingScene,
} from "../_shared/design-base";

// 颜色/字体/头像常量统一来自 _shared（全站一致），本文件只补充本组合的时间轴
export const COLORS = BASE_COLORS;
export const FONT = BASE_FONT;
export const MONO = BASE_MONO;
export const AVATAR = BASE_AVATAR;
export type { TimingScene };

export const SCENES = timings.scenes as TimingScene[];

export const VIDEO = {
  fps: timings.fps,
  width: 1920,
  height: 1080,
  durationInFrames: timings.total,
};
