import { interpolate } from "remotion";

// 淡入 + 上移（最常用入场）
export const fadeSlideUp = (frame: number, start: number, duration = 18) => ({
  opacity: interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }),
  transform: `translateY(${interpolate(
    frame,
    [start, start + duration + 6],
    [28, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  )}px)`,
});

// 列表逐项错峰出现
export const staggerList = (frame: number, i: number, gap = 12, start = 0) => ({
  opacity: interpolate(frame, [start + i * gap, start + i * gap + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }),
  transform: `translateX(${interpolate(
    frame,
    [start + i * gap, start + i * gap + 22],
    [-40, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  )}px)`,
});

// 淡入（无位移）
export const fadeIn = (frame: number, start: number, duration = 16) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// 缩放弹入
export const popIn = (frame: number, start: number, fps: number) => {
  const t = interpolate(frame, [start, start + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s = 0.6 + 0.4 * t;
  const o = t;
  return { transform: `scale(${s})`, opacity: o };
};
