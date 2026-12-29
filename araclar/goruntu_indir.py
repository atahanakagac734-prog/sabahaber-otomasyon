#!/usr/bin/env python3
"""Haber sayfasındaki olay videosunu indirir (yeni paket gerekmez: curl + ffmpeg).
  python3 araclar/goruntu_indir.py <haber sayfası>                    -> videoları listeler
  python3 araclar/goruntu_indir.py <haber sayfası> <cikti.mp4> [--no 2] -> indirir, yanına kare tablosu (.jpg) yazar
Sayfada başka haberlerin videoları da olabilir: kare tablosunu açıp doğru olay olduğuna bak.
Video depoya konmaz; çıktı yolu depo dışında olmalı. Kullanım şartları CLAUDE.md "Videolu haberde gerçek görüntü"."""
import argparse
import html
import os
import re
import subprocess
import sys

UA = "Mozilla/5.0"
p = argparse.ArgumentParser()
p.add_argument("sayfa")
p.add_argument("cikti", nargs="?")
p.add_argument("--no", type=int, default=1)
a = p.parse_args()
if not a.sayfa.startswith("https://"):
    sys.exit("HATA: https adresi ver")

r = subprocess.run(["curl", "-sfL", "-m", "40", "--proto", "=https", "-A", UA, "--", a.sayfa], capture_output=True)
if r.returncode:
    sys.exit(f"HATA: sayfa açılmadı (curl {r.returncode}); başka sitedeki aynı haberi dene")
metin = html.unescape(r.stdout.decode("utf-8", "replace")).replace("\\/", "/")
videolar = list(dict.fromkeys(re.findall(r"""https://[^"'\s<>\\]+\.(?:mp4|m3u8)(?:\?[^"'\s<>\\]*)?""", metin)))
videolar.sort(key=lambda u: ".m3u8" in u)          # mp4 önce, sıra korunur
if not videolar:
    sys.exit("VIDEO YOK: sayfada mp4/m3u8 adresi bulunamadı; başka sitedeki aynı haberi dene")
for i, u in enumerate(videolar[:8], 1):
    print(i, u)
if not a.cikti:
    sys.exit(0)
if not 1 <= a.no <= len(videolar):
    sys.exit("HATA: --no listede yok")

depo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cikti = os.path.abspath(a.cikti)
if cikti.startswith(depo + os.sep):
    sys.exit("HATA: video depo içine indirilmez")
u = videolar[a.no - 1]
if ".m3u8" in u:
    komut = ["ffmpeg", "-v", "error", "-y", "-protocol_whitelist", "https,tls,tcp,crypto,httpproxy", "-user_agent", UA, "-i", u, "-c", "copy", cikti]
else:
    komut = ["curl", "-sfL", "-m", "300", "--proto", "=https", "-A", UA, "-o", cikti, "--", u]
if subprocess.run(komut).returncode:
    sys.exit("HATA: video indirilemedi")

bilgi = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration",
                        "-of", "csv=p=0", cikti], capture_output=True, text=True).stdout.split()
if len(bilgi) < 2:
    sys.exit("HATA: inen dosya video değil")
tablo = os.path.splitext(cikti)[0] + ".jpg"
aralik = max(float(bilgi[1]) / 16, 0.2)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", cikti, "-vf", f"fps=1/{aralik:.3f},scale=480:-2,tile=4x4", "-frames:v", "1", tablo], check=True)
print(f"İNDİ: {cikti} ({bilgi[0].replace(',', 'x')}, {float(bilgi[1]):.0f} sn) | kareler: {tablo}")
