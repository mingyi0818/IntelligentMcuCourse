import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useAudioData, getAudioData } from "@remotion/media-utils";
import { COLORS, FONT } from "./design";
import { SCENES } from "./design";

// ============================================================
// 照片口型同步测试（大尺寸版）
// 嘴部归一化坐标依据 曾镜源职称头像99KB.jpg 实测校准（MOUTH）
// 三层动效：① 口腔暗部纵向张合 ② 唇缘高光 ③ 下颌条带下压
// ============================================================

const AVATAR_SRC = staticFile("assets/avatar/zeng.jpg");
const SIZE = 620; // 照片可视区边长（圆形裁剪）

// 头像可视区（1:1 圆形裁剪后）中嘴唇的归一化位置，0~1
const MOUTH = {
  cx: 0.508,
  cy: 0.596,
  w: 0.12,
  h: 0.028,
};

// 自适应响度基准（与 _shared/Avatar.tsx 同策略：p95 归一化）
const loudnessCache = new Map<string, number>();
const measureLoudness = async (src: string): Promise<number> => {
  if (loudnessCache.has(src)) return loudnessCache.get(src)!;
  const data = await getAudioData(src);
  const wf = data.channelWaveforms[0];
  const abs: number[] = [];
  const step = Math.max(1, Math.floor(wf.length / 4000));
  for (let i = 0; i < wf.length; i += step) abs.push(Math.abs(wf[i]));
  abs.sort((a, b) => a - b);
  const p95 = abs[Math.floor(abs.length * 0.95)] || 0.2;
  const level = Math.max(0.05, p95);
  loudnessCache.set(src, level);
  return level;
};

// 音频 → 张口幅度 0~1（gamma 压缩，保留轻声细节、压掉爆音）
const mouthCurve = (vocal: number, level: number): number => {
  const v = vocal / level;
  if (v <= 0.05) return 0;
  const t = Math.min(1, Math.pow(v, 0.6) * 1.35);
  return t <= 0.55 ? t : 0.55 + (t - 0.55) * 0.6;
};

const TalkingHead: React.FC<{ audioSrc: string }> = ({ audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const [level, setLevel] = React.useState<number>(0);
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
  let hiFreq = 0; // 高频能量（驱动上唇/口腔形状）
  if (audioData) {
    // 纯函数式时间窗平滑：直接读原始波形，按当前帧索引取前后各约 0.04s 的样本求 RMS。
    // 不依赖任何模块级可变状态 → 并发/跳帧渲染也完全确定，杜绝"嘴抖"。
    const wf = audioData.channelWaveforms[0]; // 旁白单声道
    const sampleRate = audioData.sampleRate;
    const center = Math.floor((frame / fps) * sampleRate);
    const half = Math.floor(sampleRate * 0.04); // 前后 40ms 窗
    let sum = 0, cnt = 0;
    for (let i = Math.max(0, center - half); i < Math.min(wf.length, center + half); i++) {
      const s = wf[i];
      sum += s * s;
      cnt++;
    }
    const rms = cnt > 0 ? Math.sqrt(sum / cnt) : 0;
    amp = rms; // 直接以 RMS 作为张口能量（配合 mouthCurve 的 gamma 压缩）
    hiFreq = amp; // 简化：单一声道无真实分频，用同一能量驱动唇形细节
  }

  const norm = level > 0 ? Math.min(1, amp / level / 1.2) : 0;
  const speaking = norm > 0.05;
  const mouth = mouthCurve(amp, level > 0 ? level : 0.22); // 平滑后的张口幅度
  const hi = mouth * 0.6; // 唇形横向伸展随张口联动，无需独立高频源

  // 头部微动：彻底去掉 sin 抖动，只保留随响度的极轻微呼吸缩放（静态更稳）
  const headScale = 1 + norm * 0.008;
  const nod = 0;
  const sway = 0;

  // 张口几何：真实说话的开口量约等于唇高的 0.6~1.1 倍，绝不能 exceeding 唇高太多
  const mouthWpx = SIZE * MOUTH.w;
  const mouthHpx = SIZE * MOUTH.h;
  const openMax = mouthHpx * 1.1; // 最大张口高度（≈19px）
  const openPx = mouth * openMax * 0.75; // 整体收一档，避免夸张
  // 上唇不动、下唇下压（真实发音以 下颌主导）
  const upperLift = openPx * 0.15;
  const lowerDrop = openPx * 0.85;
  const glow = Math.min(0.55, mouth * 0.65); // 暗部透明度收敛，避免"黑斑"
  // 唇形横向伸展随张口联动（幅度收敛）
  const widthScale = 1 + hi * 0.08;

  const left = `${(MOUTH.cx - (MOUTH.w * widthScale) / 2) * 100}%`;
  const width = `${MOUTH.w * widthScale * 100}%`;

  return (
    <div style={{ position: "relative", width: SIZE, height: SIZE }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          overflow: "hidden",
          border: "2px solid rgba(255,255,255,0.55)",
          boxShadow: "0 16px 40px rgba(15,30,60,0.22)",
          transform: `scale(${headScale})`,
        }}
      >
        {/* 照片底图 */}
        <Img
          src={AVATAR_SRC}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />

        {/* ① 口腔暗部：以唇线为轴，向下唇方向张开的椭圆（上唇不动、下唇下压） */}
        <div
          style={{
            position: "absolute",
            left,
            top: `${MOUTH.cy * 100}%`,
            width,
            height: `${openMax}px`,
            transform: `translateY(${lowerDrop * 0.35}px) scaleY(${Math.max(mouth, 0.06)})`,
            transformOrigin: "50% 12%",
            background:
              "radial-gradient(ellipse 78% 66% at 50% 40%, #7a4044 0%, #5a2a2e 50%, #341216 100%)",
            borderRadius: "50%",
            opacity: glow,
            filter: "blur(0.8px)",
          }}
        />
        {/* ② 舌部暗影：口腔中下部的深色，模拟舌面（张嘴大时可见） */}
        <div
          style={{
            position: "absolute",
            left,
            top: `${MOUTH.cy * 100}%`,
            width: `${MOUTH.w * 0.72 * 100}%`,
            height: `${openMax * 0.42}px`,
            transform: `translateY(${lowerDrop * 0.25}px) scaleY(${Math.max(mouth - 0.2, 0)})`,
            transformOrigin: "50% 0%",
            background:
              "radial-gradient(ellipse 70% 70% at 50% 20%, #8a4a4e 0%, #6d3539 70%, #4a2024 100%)",
            borderRadius: "50%",
            opacity: Math.min(0.45, mouth * 0.55),
            filter: "blur(0.8px)",
          }}
        />
        {/* ③ 上唇高光：张嘴时上唇缘浅色亮线 */}
        <div
          style={{
            position: "absolute",
            left,
            top: `${MOUTH.cy * 100}%`,
            width,
            height: Math.max(1, upperLift * 0.5 + 1),
            transform: `translateY(${-upperLift * 0.9}px)`,
            background:
              "linear-gradient(90deg, rgba(255,214,196,0) 0%, rgba(255,226,208,0.6) 20%, rgba(255,226,208,0.6) 80%, rgba(255,214,196,0) 100%)",
            opacity: Math.min(0.75, mouth * 0.95),
            borderRadius: 999,
          }}
        />
        {/* ④ 下唇阴影：张口时下唇缘暗线，增加立体感 */}
        <div
          style={{
            position: "absolute",
            left,
            top: `${MOUTH.cy * 100}%`,
            width,
            height: Math.max(1, lowerDrop * 0.4),
            transform: `translateY(${lowerDrop * 0.7}px)`,
            background:
              "linear-gradient(90deg, rgba(120,50,45,0) 0%, rgba(120,50,45,0.5) 20%, rgba(120,50,45,0.5) 80%, rgba(120,50,45,0) 100%)",
            opacity: Math.min(0.6, mouth * 0.8),
            borderRadius: 999,
          }}
        />
      </div>
      {/* 正在解说胶囊 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -52,
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(13,21,38,0.85)",
          borderRadius: 999,
          padding: "6px 14px",
          opacity: speaking ? 1 : 0,
          whiteSpace: "nowrap",
          fontFamily: FONT,
        }}
      >
        {[0, 1, 2].map((i) => {
          const h = 5 + Math.abs(Math.sin((frame + i * 7) / 6)) * (speaking ? 10 : 2);
          return (
            <div key={i} style={{ width: 4, height: h, background: COLORS.accent, borderRadius: 2 }} />
          );
        })}
        <span style={{ color: "#fff", fontSize: 15 }}>正在解说</span>
      </div>
    </div>
  );
};

export const Scene1: React.FC = () => {
  const audioSrc = staticFile("assets/narration/avatar-lip-test/s1.mp3");

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #f6f8fc 0%, #e9eef7 100%)",
        fontFamily: FONT,
      }}
    >
      {/* 左侧：大尺寸照片说话人 */}
      <div style={{ position: "absolute", left: 130, top: 250 }}>
        <TalkingHead audioSrc={audioSrc} />
      </div>

      {/* 右侧：测试信息面板 */}
      <div style={{ position: "absolute", left: 880, top: 250, width: 880 }}>
        <div
          style={{
            display: "inline-block",
            background: COLORS.accent,
            color: "#fff",
            fontSize: 20,
            fontWeight: 700,
            borderRadius: 8,
            padding: "6px 16px",
            letterSpacing: 2,
            marginBottom: 18,
          }}
        >
          LIP SYNC TEST · 口型同步测试
        </div>
        <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.text, marginBottom: 8 }}>
          照片头像说话效果验证
        </div>
        <div style={{ fontSize: 20, color: "rgba(15,30,60,0.55)", marginBottom: 30 }}>
          语音由 Windows 离线 TTS 合成 · 口型随音频实时开合 · 30fps
        </div>

        {/* 实时振幅表 */}
        <div
          style={{
            background: "rgba(255,255,255,0.75)",
            border: "1px solid rgba(15,30,60,0.08)",
            borderRadius: 16,
            padding: "22px 26px",
            boxShadow: "0 8px 24px rgba(15,30,60,0.08)",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text, marginBottom: 14 }}>
            实时音频振幅
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120 }}>
            <AmpBars audioSrc={audioSrc} />
          </div>
        </div>

        {/* 三层动效说明 */}
        <div
          style={{
            marginTop: 26,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {[
            ["① 口腔暗部张合", "唇线处深色口腔椭圆随响度纵向缩放，等同双唇分离"],
            ["② 唇缘高光", "张口时唇缘出现浅色亮线，强化嘴唇分开的读感"],
            ["③ 下颌条带下压", "唇下方皮肤块随张口下移，模拟真实下颌下降"],
          ].map(([t, d], i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: 14,
                alignItems: "baseline",
                background: "rgba(255,255,255,0.6)",
                borderLeft: `4px solid ${COLORS.accent}`,
                borderRadius: "0 10px 10px 0",
                padding: "10px 16px",
              }}
            >
              <span style={{ fontSize: 21, fontWeight: 700, color: COLORS.text, whiteSpace: "nowrap" }}>
                {t}
              </span>
              <span style={{ fontSize: 18, color: "rgba(15,30,60,0.6)" }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 实时振幅条（纯函数式 RMS，与 TalkingHead 共用同一确定逻辑）
const AmpBars: React.FC<{ audioSrc: string }> = ({ audioSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);
  if (!audioData) return <div style={{ width: "100%" }} />;
  const wf = audioData.channelWaveforms[0];
  const sampleRate = audioData.sampleRate;
  const center = Math.floor((frame / fps) * sampleRate);
  const half = Math.floor(sampleRate * 0.04);
  let sum = 0, cnt = 0;
  for (let i = Math.max(0, center - half); i < Math.min(wf.length, center + half); i++) {
    const s = wf[i];
    sum += s * s;
    cnt++;
  }
  const rms = cnt > 0 ? Math.sqrt(sum / cnt) : 0;
  // 归一化到 [0,1]，再映射到条形高度（RMS 典型 0.02~0.3）
  const level = Math.min(1, rms / 0.3);
  return (
    <>
      {Array.from({ length: 24 }).map((_, i) => {
        // 用确定性伪随机（基于帧+索引）给各条一个稳定相位，模拟频谱分布
        const phase = Math.abs(Math.sin(frame * 0.5 + i * 1.7));
        const h = 5 + level * 105 * (0.4 + 0.6 * phase);
        return (
          <div
            key={i}
            style={{
              width: 17,
              height: `${h}px`,
              background: `linear-gradient(180deg, ${COLORS.accent} 0%, rgba(59,130,246,0.45) 100%)`,
              borderRadius: 4,
              transition: "none",
            }}
          />
        );
      })}
    </>
  );
};
