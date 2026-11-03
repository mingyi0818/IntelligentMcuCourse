# -*- coding: utf-8 -*-
"""
gen_narration.py — 教学视频旁白生成流水线（多组合版）
逐句 edge-tts 合成 → 实测时长 → 按场景拼接音频 → 生成 timings.generated.json

用法:
  python gen_narration.py --composition <id>            # 全量生成
  python gen_narration.py --composition <id> --only s1  # 只生成指定场景(与既有JSON合并)

解说词存放: scripts/lines/<id>.py  (暴露 LINES 字典)
音频输出:   public/assets/narration/<id>/sN.mp3
JSON 输出:  src/compositions/<id>/timings.generated.json
"""
import asyncio
import importlib.util
import json
import math
import os
import subprocess
import sys

import edge_tts
import mutagen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # remotion-videos/
FFMPEG = os.path.join(ROOT, "node_modules", "ffmpeg-static", "ffmpeg.exe")
LINES_DIR = os.path.join(ROOT, "scripts", "lines")

VOICE = "zh-CN-YunxiNeural"
RATE = "-4%"
FPS = 30
SENT_GAP = 0.25          # 句间停顿(秒)
SCENE_GAP_F = 12         # 场景间停顿(帧, 无声)
TAIL_F = 24              # 场景音频结束后动画收尾(帧)
MIN_F = 90               # 场景最短帧数


def load_lines(composition: str) -> dict:
    path = os.path.join(LINES_DIR, f"{composition}.py")
    if not os.path.exists(path):
        sys.exit(f"[ERROR] 解说词文件不存在: {path}")
    spec = importlib.util.spec_from_file_location(f"lines_{composition}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    if not hasattr(mod, "LINES"):
        sys.exit(f"[ERROR] {path} 缺少 LINES 字典")
    return mod.LINES


def audio_duration(path: str) -> float:
    return mutagen.File(path).info.length


async def tts_sentence(text: str, out_path: str):
    tts = edge_tts.Communicate(text, VOICE, rate=RATE)
    await tts.save(out_path)


def sapi_scene(text: str, out_path: str):
    """降级: Windows SAPI 合成整场景 wav"""
    ps = (
        "Add-Type -AssemblyName System.Speech; "
        "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; "
        "$s.SelectVoice((Get-Culture).Name); "
        "$v = $s.GetInstalledVoices() | Where-Object {$_.VoiceInfo.Culture.Name -like 'zh*'} | Select-Object -First 1; "
        "if ($v) { $s.SelectVoice($v.VoiceInfo.Name) }; "
        "$s.Rate = -2; "
        f"$s.SetOutputToWaveFile('{out_path}'); "
        f"$s.Speak('{text}'); "
        "$s.Dispose()"
    )
    subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True)


def concat_audio(files, out_path):
    lst = out_path + ".list.txt"
    with open(lst, "w", encoding="utf-8") as f:
        for p in files:
            f.write("file '%s'\n" % p.replace("\\", "/").replace("'", "'\\''"))
    subprocess.run(
        [FFMPEG, "-y", "-f", "concat", "-safe", "0", "-i", lst,
         "-c:a", "libmp3lame", "-q:a", "4", out_path],
        check=True, capture_output=True,
    )
    os.remove(lst)


def make_silence(path, dur):
    subprocess.run(
        [FFMPEG, "-y", "-f", "lavfi", "-i", f"anullsrc=r=24000:cl=mono",
         "-t", str(dur), "-c:a", "libmp3lame", "-q:a", "9", path],
        check=True, capture_output=True,
    )


def wav_to_mp3(wav_path: str, mp3_path: str):
    """WinRT 输出的是 wav，统一转 mp3 以保持流水线一致（48kHz→24kHz mono）"""
    subprocess.run(
        [FFMPEG, "-y", "-i", wav_path,
         "-ar", "24000", "-ac", "1", "-c:a", "libmp3lame", "-q:a", "4", mp3_path],
        check=True, capture_output=True,
    )


async def gen_scene(sid, sentences, narr_dir, tmp_dir, engine="edge", rate=1.0):
    scene_audio = os.path.join(narr_dir, f"{sid}.mp3")
    subs = []
    if engine == "winrt":
        # Windows WinRT 离线合成：逐句合成 → wav 转 mp3 → 测时长 → 拼接
        sys.path.insert(0, os.path.join(ROOT, "scripts"))
        import tts_winrt
        sent_files, durs = [], []
        for i, text in enumerate(sentences):
            wav_p = os.path.join(tmp_dir, f"{sid}_{i:02d}.wav")
            mp3_p = os.path.join(tmp_dir, f"{sid}_{i:02d}.mp3")
            await tts_winrt.synthesize(text, wav_p, rate=rate)
            wav_to_mp3(wav_p, mp3_p)
            d = audio_duration(mp3_p)
            if d < 0.2:
                raise RuntimeError(f"tts too short: {sid}#{i}")
            sent_files.append(mp3_p)
            durs.append(d)
        silence = os.path.join(tmp_dir, "silence.mp3")
        make_silence(silence, SENT_GAP)
        parts = [sent_files[0]]
        t = durs[0]
        subs.append({"text": sentences[0], "startSec": 0.0,
                     "endSec": round(durs[0], 2)})
        for i in range(1, len(sent_files)):
            parts += [silence, sent_files[i]]
            start = t + SENT_GAP
            t = start + durs[i]
            subs.append({"text": sentences[i], "startSec": round(start, 2),
                         "endSec": round(t, 2)})
        concat_audio(parts, scene_audio)
    elif engine == "edge":
        sent_files, durs = [], []
        for i, text in enumerate(sentences):
            p = os.path.join(tmp_dir, f"{sid}_{i:02d}.mp3")
            await tts_sentence(text, p)
            d = audio_duration(p)
            if d < 0.2:
                raise RuntimeError(f"tts too short: {sid}#{i}")
            sent_files.append(p)
            durs.append(d)
        # 拼接: 句0 [静音 句1 [静音 句2 ...]]，字幕时间=累计值
        silence = os.path.join(tmp_dir, "silence.mp3")
        make_silence(silence, SENT_GAP)
        parts = [sent_files[0]]
        t = durs[0]
        subs.append({"text": sentences[0], "startSec": 0.0,
                     "endSec": round(durs[0], 2)})
        for i in range(1, len(sent_files)):
            parts += [silence, sent_files[i]]
            start = t + SENT_GAP
            t = start + durs[i]
            subs.append({"text": sentences[i], "startSec": round(start, 2),
                         "endSec": round(t, 2)})
        concat_audio(parts, scene_audio)
    else:  # sapi 降级: 整场景一条
        wav = os.path.join(narr_dir, f"{sid}.wav")
        sapi_scene("".join(sentences), wav)
        d = audio_duration(wav)
        subs = [{"text": s, "startSec": None, "endSec": None} for s in sentences]
        scene_audio = wav
    total = audio_duration(scene_audio)
    return {"audio": scene_audio, "subs": subs, "dur": total,
            "chars": sum(len(s) for s in sentences)}


async def main():
    argv = sys.argv
    composition = "stc89c52-led"
    if "--composition" in argv:
        composition = argv[argv.index("--composition") + 1]
    only = None
    if "--only" in argv:
        only = argv[argv.index("--only") + 1]
    # engine: edge(在线) | winrt(离线, 默认更稳) —— edge 失败自动降级 winrt
    engine = "edge"
    if "--engine" in argv:
        engine = argv[argv.index("--engine") + 1]
    rate = 1.0
    if "--rate" in argv:
        rate = float(argv[argv.index("--rate") + 1])

    LINES = load_lines(composition)
    narr_dir = os.path.join(ROOT, "public", "assets", "narration", composition)
    tmp_dir = os.path.join(ROOT, "output", "tmp_sentences", composition)
    out_json = os.path.join(ROOT, "src", "compositions", composition,
                            "timings.generated.json")
    os.makedirs(narr_dir, exist_ok=True)
    os.makedirs(tmp_dir, exist_ok=True)

    scenes, t_frames = [], 0
    for sid, sentences in LINES.items():
        if only and sid != only:
            continue
        used = engine
        try:
            r = await gen_scene(sid, sentences, narr_dir, tmp_dir,
                                engine=engine, rate=rate)
        except Exception as e:
            if engine == "edge":
                print(f"[WARN] {sid} edge-tts 失败({e.__class__.__name__}), 降级 WinRT 离线合成")
                used = "winrt"
                r = await gen_scene(sid, sentences, narr_dir, tmp_dir,
                                    engine="winrt", rate=rate)
            else:
                raise
        engine = "edge-tts" if used == "edge" else "winrt"
        speed = r["chars"] / r["dur"] if r["dur"] > 0 else 0
        narr_f = math.ceil(r["dur"] * FPS)
        scene_f = max(narr_f + TAIL_F, MIN_F)
        rel = "assets/narration/" + composition + "/" + os.path.basename(r["audio"])
        subs = r["subs"]
        if subs and subs[0]["startSec"] is None:
            # sapi 无时间戳: 均分
            per = r["dur"] / len(subs)
            for i, s in enumerate(subs):
                s["startSec"] = round(i * per, 2)
                s["endSec"] = round((i + 1) * per, 2)
        scenes.append({
            "id": sid, "start": t_frames, "durFrames": scene_f,
            "narration": rel,
            "subs": subs, "engine": engine,
        })
        flag = "" if 3.5 <= speed <= 5.5 else "  <-- 语速越界"
        print(f"{sid}: 旁白 {r['dur']:.1f}s  场景 {scene_f} 帧 ({scene_f/FPS:.1f}s)  "
              f"{speed:.1f} 字/s{flag}  [{engine}]")
        t_frames += scene_f + SCENE_GAP_F
    total = t_frames - SCENE_GAP_F
    # --only 模式：与既有 JSON 合并，仅替换本次生成的场景，并重算 start/total
    if only and os.path.exists(out_json):
        with open(out_json, encoding="utf-8") as f:
            prev = json.load(f)
        by_id = {s["id"]: s for s in scenes}
        have = {s["id"] for s in prev["scenes"]}
        merged = [by_id.get(s["id"], s) for s in prev["scenes"]]
        for s in scenes:
            if s["id"] not in have:
                merged.append(s)
        t = 0
        for s in merged:
            s["start"] = t
            t += s["durFrames"] + SCENE_GAP_F
        scenes = merged
        total = t - SCENE_GAP_F
    data = {"fps": FPS, "total": total, "scenes": scenes}
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"\n[{composition}] 总帧数: {total} ({total/FPS:.1f}s)")
    print(f"JSON -> {out_json}")


if __name__ == "__main__":
    asyncio.run(main())
