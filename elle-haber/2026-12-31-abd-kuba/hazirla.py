#!/usr/bin/env python3
"""Güvenlik kamerası görüntüsünün farklı karelerini sahneye gömer: python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
Sonra: python3 animasyon/2b/avatar/uret.py <çalışma klasörü> --piyasa-yok"""
import base64
import glob
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile

from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageStat

BU = os.path.dirname(os.path.abspath(__file__))
ARALIK = [(3.3, 4.7), (5.1, 7.3), (17.7, 19.6), (21.8, 23.2), (25.1, 26.6)]     # sahne.js'in kullandığı saniyeler
kaynak, hedef = sys.argv[1:3]
os.makedirs(hedef, exist_ok=True)
film, zaman = [], []
for a, b in ARALIK:
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a), "-i", kaynak, "-t", str(b - a), "-an", "-vf", "fps=30,hqdn3d=2:2:0:0",
                        os.path.join(g, "%04d.png")], check=True)
        onceki = None
        for i, y in enumerate(sorted(glob.glob(os.path.join(g, "*.png")))):
            im = Image.open(y).convert("RGB")
            if onceki and sum(ImageStat.Stat(ImageChops.difference(im, onceki)).mean) < .6 and i % 15:
                continue            # kaynak saniyede ~8 kare; tekrarlar atılır, sahne.js araları karıştırır
            onceki = im
            im = im.point([round(255 * (v / 255) ** .9) for v in range(256)] * 3)     # karanlık yerler biraz açılır
            im = im.resize((1920, 1092), Image.LANCZOS).filter(ImageFilter.UnsharpMask(4, 80, 2))
            s = io.BytesIO()
            ImageEnhance.Contrast(im).enhance(1.08).save(s, "JPEG", quality=88)
            film.append(base64.b64encode(s.getvalue()).decode())
            zaman.append(round(a + i / 30, 3))
with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
    f.write("var FILM=" + json.dumps(film) + ",ZAMAN=" + json.dumps(zaman) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
shutil.copy(os.path.join(BU, "video.json"), hedef)
print(len(film), "kare", zaman)
