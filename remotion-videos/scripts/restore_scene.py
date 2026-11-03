# -*- coding: utf-8 -*-
"""
restore_scene.py — 用 ref/narration_backup/<composition>/ 下的备份 mp3 还原某场景

背景：edge-tts 被微软封锁（403）后，误跑 WinRT/SAPI 会覆盖原有的 edge-tts 音频。
本脚本把备份 mp3 拷回，并按原解说词重建句级字幕时间戳（按字数比例分配有效语音时长）。

用法：
  python restore_scene.py --composition stc89c52-led --scene s11
"""
import argparse
import json
import math
import os
import shutil

import mutagen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
SENT_GAP = 0.25
TAIL_F = 24
SCENE_GAP_F = 12
MIN_F = 90


def load_lines(composition):
    import importlib.util
    path = os.path.join(ROOT, "scripts", "lines", f"{composition}.py")
    spec = importlib.util.spec_from_file_location(f"lines_{composition}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.LINES


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--composition", default="stc89c52-led")
    ap.add_argument("--scene", required=True)
    a = ap.parse_args()

    backup = os.path.join(ROOT, "ref", "narration_backup", a.composition, f"{a.scene}.mp3")
    if not os.path.exists(backup):
        raise SystemExit(f"备份不存在: {backup}")
    narr_dir = os.path.join(ROOT, "public", "assets", "narration", a.composition)
    dst = os.path.join(narr_dir, f"{a.scene}.mp3")
    shutil.copy2(backup, dst)

    dur = mutagen.File(dst).info.length
    lines = load_lines(a.composition)[a.scene]
    eff = max(0.5, dur - SENT_GAP * (len(lines) - 1))
    total_chars = sum(len(s) for s in lines)
    subs, t = [], 0.0
    for s in lines:
        seg = eff * len(s) / total_chars
        subs.append({"text": s, "startSec": round(t, 2), "endSec": round(t + seg, 2)})
        t += seg + SENT_GAP

    jp = os.path.join(ROOT, "src", "compositions", a.composition, "timings.generated.json")
    d = json.load(open(jp, encoding="utf-8"))
    for sc in d["scenes"]:
        if sc["id"] == a.scene:
            sc["narration"] = f"assets/narration/{a.composition}/{a.scene}.mp3"
            sc["subs"] = subs
            sc["engine"] = "edge-tts"
            sc["durFrames"] = max(math.ceil(dur * FPS) + TAIL_F, MIN_F)
    t2 = 0
    for sc in d["scenes"]:
        sc["start"] = t2
        t2 += sc["durFrames"] + SCENE_GAP_F
    d["total"] = t2 - SCENE_GAP_F
    json.dump(d, open(jp, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"{a.scene} 已还原: {dur:.1f}s edge-tts; 总帧数 {d['total']} ({d['total']/FPS:.1f}s)")


if __name__ == "__main__":
    main()
