#!/usr/bin/env python3
"""Sabit kameralı olay görüntüsünü ağır çekim için ara karelerle çoğaltır, plakayı ve yüzü bulanıklaştırır, sahneye gömer.
python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
Sonra: python3 animasyon/2b/avatar/uret.py <çalışma klasörü> --cikti <klasör> --piyasa-yok"""
import base64
import glob
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

BU = os.path.dirname(os.path.abspath(__file__))
# Kare numarası = (kaynak saniyesi - 4,5) x 30. Kaynağın x 300-1000, y 0-560 bölümü kullanılır.
BAS, SON, KAT, X0, EN, BOY = 28, 158, 4, 300, 700, 560
PLAKA = [(50, 290, 25), (55, 331, 46), (62, 410, 80), (68, 465, 119), (72, 497, 147), (76, 535, 190), (79, 556, 217), (82, 587, 262), (85, 596, 280),
         (88, 627, 332), (90, 637, 351), (93, 662, 395), (96, 681, 428), (99, 707, 480), (102, 729, 526), (106, 746, 564), (110, 762, 592),
         (114, 777, 614), (158, 782, 614)]
YUZ = [[(25, 381, 12), (40, 485, 22), (55, 592, 40), (62, 634, 40), (68, 650, 50), (74, 662, 57)],
       [(104, 915, 300), (106, 929, 309), (110, 977, 349), (114, 1000, 350), (120, 983, 340), (126, 950, 315), (132, 934, 275), (138, 956, 275), (144, 959, 267), (158, 955, 262)]]


def yer(yol, n):
    a = np.array(yol, float)
    return None if n < a[0, 0] or n > a[-1, 0] else (np.interp(n, a[:, 0], a[:, 1]) - X0, np.interp(n, a[:, 0], a[:, 2]))


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    film = []
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-ss", "4.5", "-i", kaynak, "-vf",
                        f"crop={EN}:{BOY}:{X0}:0,trim=start_frame={BAS}:end_frame={SON + 3},setpts=PTS-STARTPTS,"
                        f"minterpolate=fps={30 * KAT}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none",
                        "-start_number", "0", os.path.join(g, "%04d.png")], check=True)
        for i, y in enumerate(sorted(glob.glob(os.path.join(g, "*.png")))[:(SON - BAS) * KAT + 1]):
            r, n = Image.open(y).convert("RGB"), BAS + i / KAT
            m = Image.new("L", r.size, 0)
            d = ImageDraw.Draw(m)
            p = yer(PLAKA, n)
            if p:
                k = np.interp(n, [55, 114], [36, 64])
                d.rounded_rectangle((p[0] - k, p[1] - k * .34, p[0] + k, p[1] + k * .34), 6, fill=255)
            for f in YUZ:
                p = yer(f, n)
                if p:
                    k = np.interp(n, [25, 74, 104], [15, 18, 25])
                    d.ellipse((p[0] - k, p[1] - k, p[0] + k, p[1] + k), fill=255)
            u = ImageEnhance.Contrast(ImageEnhance.Color(r.filter(ImageFilter.UnsharpMask(3, 70, 2))).enhance(1.3)).enhance(1.18)
            r = Image.composite(u.filter(ImageFilter.GaussianBlur(9)), u, m.filter(ImageFilter.GaussianBlur(2)))
            t = io.BytesIO()
            r.save(t, "JPEG", quality=88)
            film.append(base64.b64encode(t.getvalue()).decode())
            if i % 24 == 0:
                r.save(os.path.join(hedef, f"bak_{int(n):03d}.jpg"))
    with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
        f.write("var FILM=" + json.dumps(film) + f",FBAS={BAS},FKAT={KAT};\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
    shutil.copy(os.path.join(BU, "video.json"), hedef)
    print(len(film), "kare")


main()
