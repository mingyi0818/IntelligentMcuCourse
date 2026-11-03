# -*- coding: utf-8 -*-
"""
tts_winrt.py — Windows WinRT 离线语音合成（edge-tts 不可用时的主力方案）

特点：
  - 离线合成，不依赖微软在线端点，永久免疫 edge-tts 的 403 风控。
  - 若系统安装了"自然语音"（Natural / Online (Natural)），自动优先选用其男声；
    否则退回到已安装的 Kangkang（男声，机械音）。
  - 输出 wav（16kHz 单声道 PCM），供 gen_narration.py 拼接与测时长。

用法：
  python tts_winrt.py --text "你好" --out out.wav [--voice "Microsoft Kangkang"]
  python tts_winrt.py --list-voices
"""
import argparse
import asyncio
import os
import sys

import winsdk.windows.media.speechsynthesis as wss
import winsdk.windows.storage.streams as wst


def list_voices():
    for v in wss.SpeechSynthesizer.all_voices:
        print(f"{v.display_name} | {v.language} | {v.gender} | natural={'Natural' in v.display_name}")


def pick_voice(preferred: str | None = None) -> wss.VoiceInformation:
    """优先：显式指定 > 自然男声 > Kangkang > 第一个中文语音"""
    voices = list(wss.SpeechSynthesizer.all_voices)
    if preferred:
        for v in voices:
            if preferred.lower() in v.display_name.lower():
                return v
    zh = [v for v in voices if v.language.lower().startswith("zh")]
    # 自然语音优先
    for v in zh:
        if "natural" in v.display_name.lower() and "yunxi" in v.display_name.lower():
            return v
    for v in zh:
        if "natural" in v.display_name.lower() and v.gender == wss.VoiceGender.MALE:
            return v
    for v in zh:
        if "kangkang" in v.display_name.lower():
            return v
    for v in zh:
        if v.gender == wss.VoiceGender.MALE:
            return v
    return zh[0] if zh else voices[0]


# 多音字读音修正：Windows 中文语音常把"曾"误读为 céng（层）。
# 方案：合成前把多音字替换成同音字（仅影响发音），字幕文本仍用原字。
# 例："曾镜源" → 合成"增镜源"（zēng 第一声），字幕/画面仍显示"曾镜源"。
# 注：winsdk 的 synthesize_ssml_to_stream_async 在本环境会 segfault（0xC0000005），
#     故不能用 SSML <phoneme>/<sub>，只能用纯文本 + 同音字替换。
PRONOUNCE_FIXES = [
    ("曾", "增"),  # 曾 zēng（第一声，姓氏）→ 同音"增"
]


def _apply_pronounce_fixes(text: str) -> str:
    """把需要发音修正的字替换成同音字（仅用于 TTS 合成，不影响字幕）。"""
    for wrong, alias in PRONOUNCE_FIXES:
        text = text.replace(wrong, alias)
    return text


async def synthesize(text: str, out_path: str, voice=None, rate: float = 1.0):
    """
    rate: 语速倍率，1.0 = 正常。Windows WinRT 支持 0.5~6.0（<1 变慢）。
    内部先做多音字同音替换（如"曾"→"增"）再合成，确保读音正确。
    """
    synth = wss.SpeechSynthesizer()
    v = voice or pick_voice()
    synth.voice = v
    synth.options.speaking_rate = rate
    speak_text = _apply_pronounce_fixes(text)
    stream = await synth.synthesize_text_to_stream_async(speak_text)
    # 读取 IInputStream 到 bytes
    reader = wst.DataReader(stream)
    await reader.load_async(stream.size)
    buf = bytearray(stream.size)
    reader.read_bytes(buf)
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(bytes(buf))
    return out_path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text")
    ap.add_argument("--out")
    ap.add_argument("--voice")
    ap.add_argument("--rate", type=float, default=0.98)
    ap.add_argument("--list-voices", action="store_true")
    a = ap.parse_args()

    if a.list_voices:
        list_voices()
        return
    if not a.text or not a.out:
        sys.exit("需要 --text 与 --out")
    asyncio.run(synthesize(a.text, a.out, a.voice, a.rate))
    print(f"OK -> {a.out}")


if __name__ == "__main__":
    main()
