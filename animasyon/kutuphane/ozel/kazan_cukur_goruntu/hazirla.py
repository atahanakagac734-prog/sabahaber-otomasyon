#!/usr/bin/env python3
"""Ekran kaydından arayüzü, kanal logosunu ve etiketleri kırpar, tekrar kareleri atar, ağır çekim ara kareleri üretir, sahneye gömer.
Kaydın ilk 9 saniyesi (kilit ekranı, kişisel liste, yazı bantlı ilk gösterim) diske hiç yazılmaz.
python3 hazirla.py <kaynak.mp4> <çalışma klasörü> [--sadece-sahne]
Sonra: python3 animasyon/2b/avatar/uret.py <çalışma klasörü> --cikti <klasör> --piyasa-yok"""
import base64
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

BU = os.path.dirname(os.path.abspath(__file__))
# Kare no = kaynak saniyesi x 30 + 1. Kesit: sağdaki simgeler (x >= 1040), logo (x >= 1095), üst arayüz (y < 255), alttaki mavi bulanık kutu (y >= 1775) dışarıda.
EN, Y0, BOY = 1032, 262, 1400
# Parça: ilk kare, son kare, aralık başına ara kare sayısı. A: düşüş (bantsız ikinci gösterim), B: çukurun içi
PARCA = {"A": (280, 407, 4), "B": (439, 516, 2)}


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    film, no = {}, {}
    with tempfile.TemporaryDirectory() as g:
        ilk = min(p[0] for p in PARCA.values())
        subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", f"fps=30,select='gte(n,{ilk - 1})',crop={EN}:{BOY}:0:{Y0}",
                        "-fps_mode", "passthrough", "-start_number", str(ilk), f"{g}/h%04d.png"], check=True)
        isler = {}
        for ad, (a, b, kat) in PARCA.items():
            t, son, d = [], None, f"{g}/{ad}"
            os.makedirs(d + "k")
            os.makedirs(d)
            for n in range(a, b + 1):
                r = Image.open(f"{g}/h{n:04d}.png").convert("RGB")
                k = np.asarray(r.convert("L").resize((258, 350)), np.float32)
                if son is None or np.abs(k - son).mean() > .8:
                    r.save(f"{d}/{len(t):04d}.png")
                    t.append(n)
                    son = k
            for i in range(3):                 # minterpolate sondaki kareleri yutar
                shutil.copy(f"{d}/{len(t) - 1:04d}.png", f"{d}/{len(t) + i:04d}.png")
            isler[ad] = (t, d, kat)

        def ara(v):
            subprocess.run(["ffmpeg", "-v", "error", "-framerate", "25", "-i", v[1] + "/%04d.png", "-vf",
                            f"minterpolate=fps={25 * v[2]}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", "-start_number", "0", v[1] + "k/%04d.png"], check=True)
        with ThreadPoolExecutor(2) as h:
            list(h.map(ara, isler.values()))
        for ad, (t, d, kat) in isler.items():
            film[ad], no[ad] = [], []
            for i, n in enumerate(t):
                for s in range(kat if i < len(t) - 1 else 1):
                    r = Image.open(f"{d}k/{i * kat + s:04d}.png" if s else f"{d}/{i:04d}.png").convert("RGB")
                    r = r.filter(ImageFilter.UnsharpMask(3, 60, 2))
                    r = ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(1.15)).enhance(1.1)
                    if ad == "B":              # çukurun içi karanlık
                        r = r.point([round(255 * (v / 255) ** .8) for v in range(256)] * 3)
                    y = io.BytesIO()
                    r.save(y, "JPEG", quality=68)
                    film[ad].append(base64.b64encode(y.getvalue()).decode())
                    no[ad].append(n if not s else round(n + (t[i + 1] - n) * s / kat, 3))
    with open(os.path.join(hedef, "film.js"), "w", encoding="utf-8") as f:
        f.write("var FILM=" + json.dumps(film) + ",NOLAR=" + json.dumps(no) + ";\n")
    print({k: len(v) for k, v in film.items()})


def birlestir(hedef):
    with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
        f.write(open(os.path.join(hedef, "film.js"), encoding="utf-8").read() + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
    shutil.copy(os.path.join(BU, "video.json"), hedef)


if "--sadece-sahne" not in sys.argv:      # film.js hazırsa sadece sahne.js ve video.json yenilenir
    main()
birlestir(sys.argv[2])
