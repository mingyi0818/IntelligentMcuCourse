import React from "react";
import {
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  useAudioData,
  visualizeAudio,
  getAudioData,
} from "@remotion/media-utils";
import { COLORS, AVATAR } from "./design-base";

// 头像可视区（1:1 圆形裁剪后）中嘴唇的归一化位置，0~1
// 依据 曾镜源职称头像99KB.jpg 实测校准
export const MOUTH = {
  cx: 0.508,  // 唇中心横向
  cy: 0.596,  // 唇中心纵向（上下唇交界线）——2026-10-15 按 1000x1500 竖版原图重校准（旧值按方形假设，偏下偏大）
  w: 0.12,    // 唇部宽度占可视区宽
  h: 0.028,   // 唇部高度占可视区高
};

// 自适应响度基准缓存：不同 TTS 引擎（edge-tts / SAPI）输出电平差异很大，
// 用固定阈值会让某一种音源的口型过小或过大。这里首次取音频时算一遍
// 有效平均振幅并缓存，后续帧按该基准归一化。
const loudnessCache = new Map<string, number>();

const measureLoudness = async (src: string): Promise<number> => {
  if (loudnessCache.has(src)) return loudnessCache.get(src)!;
  const data = await getAudioData(src);
  const wf = data.channelWaveforms[0]; // 第一声道（旁白为单声道）
  // 取绝对值波形的 95 分位作为"满幅"参考，避免个别爆音拉高基准
  const abs: number[] = [];
  const step = Math.max(1, Math.floor(wf.length / 4000));
  for (let i = 0; i < wf.length; i += step) {
    abs.push(Math.abs(wf[i]));
  }
  abs.sort((a, b) => a - b);
  const p95 = abs[Math.floor(abs.length * 0.95)] || 0.2;
  const level = Math.max(0.05, p95);
  loudnessCache.set(src, level);
  return level;
};

// 音频 → 张口幅度 0~1
// 人声口型开合主要跟随中低频能量；做 gamma 压缩让轻声也有开合、大声不过分夸张
const mouthCurve = (vocal: number, level: number): number => {
  const v = vocal / level; // 相对该音源的响度基准归一化
  if (v <= 0.06) return 0; // 静音段完全闭嘴，避免"空咀嚼"
  const t = Math.min(1, Math.pow(v, 0.62) * 1.35);
  // 高位压缩：0.55 以上按 0.6 系数增长，避免出现夸张的"O 型嘴"
  return t <= 0.55 ? t : 0.55 + (t - 0.55) * 0.6;
};

export const Avatar: React.FC<{
  src: string;
  audioSrc: string;
  size?: number;
  /** 口型动效开关（渐进增强） */
  lipSync?: boolean;
}> = ({ src, audioSrc, size = AVATAR.size, lipSync = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 自适应响度基准（异步测量一次并缓存；未就绪时用保守默认值）
  const [level, setLevel] = React.useState<number>(
    () => loudnessCache.get(audioSrc) ?? 0
  );
  React.useEffect(() => {
    let alive = true;
    measureLoudness(audioSrc).then((lv) => {
      if (alive) setLevel(lv);
    });
    return () => {
      alive = false;
    };
  }, [audioSrc]);

  const audioData = useAudioData(audioSrc);
  let amp = 0;
  let mouth = 0;
  if (audioData) {
    const bars = visualizeAudio({
      fps,
      frame,
      numberOfSamples: 16,
      audioData,
      optimizeFor: "speed",
    });
    amp = bars.slice(0, 6).reduce((a, b) => a + b, 0) / 6;
    mouth = mouthCurve(amp, level > 0 ? level : 0.22);
  }

  // 说话状态与声波环强度同样按归一化响度判定，避免不同音源表现不一致
  const norm = level > 0 ? Math.min(1, amp / level / 1.2) : Math.min(1, amp / 0.25);
  const speaking = norm > 0.06;
  // 头部只做极轻微呼吸感缩放（避免"整张照片抖动"的廉价感）
  const headScale = 1 + norm * 0.015;
  const wobble = Math.sin(frame / 24) * 0.7;

  const ringScale = 1 + norm * 0.18;
  const ringO = interpolate(norm, [0.03, 0.5], [0.15, 0.7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 张口几何（随头像尺寸自适应）
  // 注意：132px 头像里嘴唇本体仅约 8px 高，若只按唇高缩放肉眼几乎看不出，
  // 因此张口上限取唇高的 1.9 倍（约 16px），清晰可辨且不夸张；
  // 开口整体下偏（downBias），因为真实发音时上唇只微抬、开口主要在唇线下方。
  const mouthWpx = size * MOUTH.w;
  const mouthHpx = size * MOUTH.h;
  const openMax = mouthHpx * 1.35;       // 最大张口高度（约 11px，中文发音的实际开口量级）
  const openPx = mouth * openMax;
  const downBias = openPx * 0.22;        // 开口向下偏移量
  const glow = Math.min(0.9, mouth * 1.05);

  return (
    <div
      style={{
        position: "absolute",
        top: AVATAR.top,
        right: AVATAR.right,
        width: size,
        height: size,
        zIndex: 6,
      }}
    >
      {/* 双层声波环 */}
      <div
        style={{
          position: "absolute",
          inset: -10,
          borderRadius: "50%",
          border: `2px solid ${COLORS.accent}`,
          transform: `scale(${ringScale})`,
          opacity: ringO,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: -22,
          borderRadius: "50%",
          border: `1px solid ${COLORS.accent}`,
          transform: `scale(${ringScale * 1.06})`,
          opacity: ringO * 0.4,
        }}
      />
      {/* 头像主体 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          overflow: "hidden",
          border: `2px solid ${COLORS.accent}`,
          boxShadow: "0 10px 26px rgba(0,0,0,0.45)",
          transform: `scale(${headScale}) rotate(${wobble}deg)`,
        }}
      >
        {/* 底图 */}
        <Img
          src={src}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {lipSync && (
          <>
            {/*
              口腔暗部：以唇线略偏下为中心、随张口幅度纵向椭圆张开。
              开口小时只露一条唇缝，开口大时呈深色口腔，视觉上等同双唇分离。
            */}
            <div
              style={{
                position: "absolute",
                left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
                top: `${MOUTH.cy * 100}%`,
                width: `${MOUTH.w * 100}%`,
                height: `${openMax}px`,
                transform: `translateY(calc(-50% + ${downBias}px)) scaleY(${Math.max(
                  mouth,
                  0.06
                )}) scaleX(${1 + mouth * 0.12})`,
                transformOrigin: "50% 50%",
                background:
                  "radial-gradient(ellipse 72% 62% at 50% 46%, #4a1f26 0%, #2a0f13 55%, #140608 100%)",
                borderRadius: "50%",
                opacity: glow,
                filter: "blur(0.3px)",
              }}
            />
            {/* 唇沿高光：张口时唇缘的浅色描边，强化"嘴唇分开"的读感 */}
            <div
              style={{
                position: "absolute",
                left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
                top: `${MOUTH.cy * 100}%`,
                width: `${MOUTH.w * 100}%`,
                height: Math.max(1, openPx * 0.14),
                transform: "translateY(-50%)",
                background:
                  "linear-gradient(90deg, rgba(255,214,196,0) 0%, rgba(255,222,206,0.5) 18%, rgba(255,222,206,0.5) 82%, rgba(255,214,196,0) 100%)",
                opacity: Math.min(0.7, mouth * 0.9),
                borderRadius: 999,
              }}
            />
            {/* 下唇下压：唇下方小块皮肤随张口轻微下移，制造下颌下降错觉 */}
            <div
              style={{
                position: "absolute",
                left: `${(MOUTH.cx - MOUTH.w / 2) * 100}%`,
                top: `${MOUTH.cy * 100}%`,
                width: `${MOUTH.w * 100}%`,
                height: `${size * 0.12}px`,
                overflow: "hidden",
                transform: `translateY(${openPx * 0.3}px)`,
              }}
            >
              <Img
                src={src}
                style={{
                  position: "absolute",
                  left: `${-(MOUTH.cx - MOUTH.w / 2) * size}px`,
                  top: `${-MOUTH.cy * size}px`,
                  width: `${size}px`,
                  height: `${size}px`,
                  objectFit: "cover",
                }}
              />
            </div>
          </>
        )}
      </div>
      {/* 正在解说胶囊 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -36,
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "rgba(13,21,38,0.85)",
          borderRadius: 999,
          padding: "4px 10px",
          opacity: speaking ? 1 : 0,
          whiteSpace: "nowrap",
        }}
      >
        {[0, 1, 2].map((i) => {
          const h =
            4 + Math.abs(Math.sin((frame + i * 7) / 6)) * (speaking ? 8 : 2);
          return (
            <div
              key={i}
              style={{
                width: 3,
                height: h,
                background: COLORS.accent,
                borderRadius: 2,
              }}
            />
          );
        })}
        <span style={{ color: COLORS.text, fontSize: 13 }}>正在解说</span>
      </div>
    </div>
  );
};
