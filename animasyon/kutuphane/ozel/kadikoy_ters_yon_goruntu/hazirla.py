#!/usr/bin/env python3
"""Instagram ekran kaydından yalnız olay görüntüsünü kırpar (hesap adları, başlık, simge ve sayılar diske yazılmaz), tekrar kareleri atar,
ağır çekim ara kareleri üretir, plakaları ve yere düşen motosikletliyi bulanıklaştırır, sahneye gömer.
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
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

BU = os.path.dirname(os.path.abspath(__file__))
# Kare no = kaynak saniyesi x 60. Kesit kaydın x 60-1024, y 730-1650 bölümü: sağdaki simgeler (x >= 1030) ve yuvarlak köşeler dışarıda.
X0, Y0, EN, BOY = 60, 730, 964, 920
# Parça: ilk kare, son kare. A: uzak kamera ("Kadıköy" etiketi kalktıktan sonra), B: kavşak kamerası
PARCA = {"A": (43, 155), "B": (156, 302)}
KAT = 4
# Bulanık yerler: [kare no, x, y, yarı en, yarı boy], koordinat y0=690 kesitine göre (yerel = x - 60, y - 40)
PLAKA_A = [
    [(43, 428, 843, 56, 34), (155, 428, 843, 56, 34)],                      # öndeki beyaz araç
    [(43, 841, 483, 38, 23), (155, 841, 483, 38, 23)],
    [(43, 128, 520, 30, 17), (155, 128, 520, 30, 17)],
    [(43, 581, 358, 24, 12), (155, 581, 352, 24, 12)],
    [(43, 570, 486, 34, 18), (46, 579, 482, 34, 18), (60, 622, 463, 34, 18), (67, 635, 455, 34, 18), (72, 651, 453, 34, 18), (79, 662, 446, 34, 18), (84, 673, 441, 34, 18),
     (90, 682, 437, 34, 18), (96, 696, 431, 34, 18), (103, 704, 427, 32, 17), (110, 714, 424, 32, 17), (118, 720, 420, 32, 17), (127, 728, 417, 32, 17), (136, 734, 416, 32, 17), (155, 742, 412, 32, 17)],
    [(60, 40, 575, 45, 24), (67, 98, 540, 45, 24), (72, 286, 474, 42, 22), (79, 361, 446, 42, 22), (84, 457, 422, 40, 22), (90, 543, 395, 38, 20), (96, 627, 361, 38, 18), (103, 689, 338, 38, 16),
     (110, 738, 311, 36, 15), (118, 767, 311, 34, 14), (127, 789, 303, 32, 13), (136, 794, 293, 30, 12), (155, 825, 284, 26, 11)]]
YARALI_B = [(180, 745, 420, 62, 56), (184, 760, 428, 72, 58), (302, 765, 425, 76, 62)]


def yer(yol, n):
    a = np.array(yol, float)
    return None if n < a[0, 0] or n > a[-1, 0] else [np.interp(n, a[:, 0], a[:, k]) for k in range(1, 5)]


def bulanik(r, yollar, n, guc, oval):
    m = Image.new("L", r.size, 0)
    d = ImageDraw.Draw(m)
    for y in yollar:
        p = yer(y, n)
        if p:
            x, z, a, b = p[0] - X0, p[1] - (Y0 - 690), p[2], p[3]
            (d.ellipse if oval else d.rectangle)((x - a, z - b, x + a, z + b), fill=255)
    return Image.composite(r.filter(ImageFilter.GaussianBlur(guc)), r, m.filter(ImageFilter.GaussianBlur(3)))


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    film, no = {}, {}
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", f"fps=60,select='between(n,43,302)',crop={EN}:{BOY}:{X0}:{Y0}",
                        "-fps_mode", "passthrough", "-start_number", "43", f"{g}/h%04d.png"], check=True)
        isler = {}
        for ad, (a, b) in PARCA.items():
            t, son, d = [], None, f"{g}/{ad}"
            os.makedirs(d + "k")
            os.makedirs(d)
            for n in range(a, b + 1):
                r = Image.open(f"{g}/h{n:04d}.png").convert("RGB")
                k = np.asarray(r.convert("L").resize((241, 230)), np.float32)
                if son is None or np.abs(k - son).mean() > .3:
                    r.save(f"{d}/{len(t):04d}.png")
                    t.append(n)
                    son = k
            for i in range(3):                 # minterpolate sondaki kareleri yutar
                shutil.copy(f"{d}/{len(t) - 1:04d}.png", f"{d}/{len(t) + i:04d}.png")
            isler[ad] = (t, d)

        def ara(v):
            subprocess.run(["ffmpeg", "-v", "error", "-framerate", "25", "-i", v[1] + "/%04d.png", "-vf",
                            f"minterpolate=fps={25 * KAT}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", "-start_number", "0", v[1] + "k/%04d.png"], check=True)
        with ThreadPoolExecutor(2) as h:
            list(h.map(ara, isler.values()))
        for ad, (t, d) in isler.items():
            film[ad], no[ad] = [], []
            for i, n in enumerate(t):
                for s in range(KAT if i < len(t) - 1 else 1):
                    r = Image.open(f"{d}k/{i * KAT + s:04d}.png" if s else f"{d}/{i:04d}.png").convert("RGB")
                    q = n if not s else round(n + (t[i + 1] - n) * s / KAT, 3)
                    r = r.filter(ImageFilter.UnsharpMask(3, 60, 2))
                    r = ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(1.25)).enhance(1.12)
                    r = r.point([round(255 * (v / 255) ** (.95 if ad == "A" else .8)) for v in range(256)] * 3)
                    r = bulanik(r, PLAKA_A, q, 11, False) if ad == "A" else bulanik(r, [YARALI_B], q, 13, True)
                    y = io.BytesIO()
                    r.save(y, "JPEG", quality=80)
                    film[ad].append(base64.b64encode(y.getvalue()).decode())
                    no[ad].append(q)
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
