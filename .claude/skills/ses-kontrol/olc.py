#!/usr/bin/env python3
"""Bitmiş videonun sesini ve biçimini ölçer (ffmpeg): python3 olc.py video.mp4 [kare_tablosu.jpg]"""
import json
import re
import subprocess
import sys

v = sys.argv[1]
bilgi = json.loads(subprocess.run(["ffprobe", "-v", "error", "-of", "json", "-show_format", "-show_streams", v],
                                  capture_output=True, text=True, check=True).stdout)
sure = float(bilgi["format"]["duration"])
g = next(s for s in bilgi["streams"] if s["codec_type"] == "video")
sorun = []
print(f"süre {sure:.1f} sn, {g['width']}x{g['height']}")
if sure > 18:
    sorun.append("süre 18 sn'yi geçiyor")
if (g["width"], g["height"]) != (1080, 1920):
    sorun.append("boyut 1080x1920 değil")
if not any(s["codec_type"] == "audio" for s in bilgi["streams"]):
    sorun.append("ses yok")
else:
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", v, "-vn", "-af",
                        "silencedetect=n=-45dB:d=0.6,ebur128=peak=true", "-f", "null", "-"],
                       capture_output=True, text=True).stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1])
    tepe = float(re.findall(r"Peak:\s+(-?[\d.]+|-inf) dBFS", e)[-1])
    bas = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", e)]
    son = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", e)]
    print(f"ses {lufs} LUFS, tepe {tepe} dB")
    if not -16 <= lufs <= -12:
        sorun.append("ses seviyesi -14 LUFS'tan uzak")
    if tepe > -1:
        sorun.append("tepe -1 dB'yi geçiyor (patlama riski)")
    for i, b in enumerate(bas):
        s = son[i] if i < len(son) else sure
        sorun.append(f"sessizlik {b:.1f}-{s:.1f} sn")
if len(sys.argv) > 2:
    n = int(sure) + 1
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", v, "-vf",
                    f"fps=1,scale=270:-2,tile=6x{(n + 5) // 6}", "-frames:v", "1", sys.argv[2]], check=True)
    print("kare tablosu:", sys.argv[2])
print("SORUN:\n- " + "\n- ".join(sorun) if sorun else "ölçümlerde sorun yok")
