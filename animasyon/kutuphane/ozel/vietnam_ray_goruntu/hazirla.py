#!/usr/bin/env python3
"""Ekran kaydından arayüzü, bildirimi, logo ve etiket şeridini kırpar, tekrar kareleri atar, ağır çekim ara kareleri üretir, sahneye gömer.
Gelen tren zeminden ayrılıp ara karelerde kaydırılır (hayaletsiz). Motosikletteki torun bulanıktır.
python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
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
# Kare no = kaynak saniyesi x 30 + 1. Kesit: sağdaki simgeler (x >= 1018), logo ve ülke etiketi (y < 676), bildirim (y < 390) dışarıda.
EN, Y0, BOY = 1014, 676, 1048
# Parça: [ilk kare, son kare], aralık başına ara kare sayısı
PARCA = {"A": [(22, 56, 4), (56, 98, 1)], "B": [(203, 296, 1), (296, 337, 4), (337, 398, 1)]}
TREN = (330, 337)                         # tren kadraja girer; 330 boş zemin
ADAMLAR = (470, 285, 700, 565)            # iki adamın kutusu


def tekil(g, a, b):
    """30 fps kayıtta tekrarlanan kareleri atar (asıl görüntü 25 fps)."""
    k = [np.asarray(Image.open(f"{g}/h{n:04d}.png").convert("L"), np.float32) for n in range(a - 1, b + 2)]
    d = [np.abs(p - q).mean() for p, q in zip(k[1:], k)]
    return [n for i, n in enumerate(range(a, b + 1)) if i == 0 or n == b or d[i] > .3 * min(d[i - 1], d[i + 1])]


def torun(r, n):
    q = min(max((n - 235) / 105, 0), 1)
    cx, cy, m = 1000 - 108 * q, 318 + 30 * q, Image.new("L", r.size, 0)
    ImageDraw.Draw(m).ellipse([cx - 46, cy - 48, cx + 46, cy + 62], fill=255)
    return Image.composite(r.filter(ImageFilter.GaussianBlur(9)), r, m.filter(ImageFilter.GaussianBlur(5)))


def tren(kare, a, b, f, dolgu, zemin):
    """Treni ve gölgesini iki kareden kaydırıp zeminin üstüne koyar; adamlar dolgu karesinden gelir."""
    def maske(k):
        m = Image.fromarray(((np.abs(k.astype(int) - zemin).max(2) > 30) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(7))
        m = np.array(m.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(17)))
        x0, y0, x1, y1 = ADAMLAR
        m[y0:y1, x0:x1] = 0
        m[:, 700:] = 0
        return np.maximum.accumulate(m[:, ::-1], axis=1)[:, ::-1].copy()      # tren hep sol kenara kadar dolu
    ma, mb = maske(kare[a]), maske(kare[b])
    kucuk = lambda k: np.asarray(Image.fromarray(k).convert("L").resize((EN // 4, BOY // 4)), np.float32)[:170]  # noqa: E731
    ka, kb, mk = kucuk(kare[a]), kucuk(kare[b]), np.asarray(Image.fromarray(ma).resize((EN // 4, BOY // 4)))[:170] > 128
    en_iyi = (1e9, 23, 6)
    for dx in range(8, 40):
        for dy in range(0, 16):
            m = mk[:170 - dy, :EN // 4 - dx]
            if m.sum() > 300:
                en_iyi = min(en_iyi, (float(np.abs(ka[:170 - dy, :EN // 4 - dx] - kb[dy:, dx:])[m].mean()), dx, dy))
    vx, vy = en_iyi[1] * 4, en_iyi[2] * 4
    son = Image.fromarray(zemin)
    x0, y0, x1, y1 = ADAMLAR
    kutu = Image.new("L", son.size, 0)
    ImageDraw.Draw(kutu).rectangle([x0 + 12, y0 + 12, 1013, y1 - 12], fill=255)
    son = Image.composite(dolgu, son, kutu.filter(ImageFilter.GaussianBlur(6)))

    def kaydir(k, m, dx, dy):
        k, m = (Image.fromarray(np.pad(z, [(120, 120), (240, 240)] + [(0, 0)] * (z.ndim - 2), mode="edge")) for z in (k, m))
        c = (240 - dx, 120 - dy, 240 - dx + EN, 120 - dy + BOY)
        return k.crop(c), m.crop(c).filter(ImageFilter.GaussianBlur(3))
    # Yakın kare üstte: tek kopya, çift görüntü yok
    k, m = kaydir(kare[a], ma, round(vx * f), round(vy * f)) if f < .5 and ma[:, :200].mean() > 20 else kaydir(kare[b], mb, round(-vx * (1 - f)), round(-vy * (1 - f)))
    son.paste(k, (0, 0), m)
    return son, (a, b, f, vx, vy)


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    film, no = {}, {}
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", f"fps=30,crop={EN}:{BOY}:0:{Y0}", f"{g}/h%04d.png"], check=True)
        isler = {}
        for ad, L in PARCA.items():
            for j, (a, b, kat) in enumerate(L):
                t, d = tekil(g, a, b), f"{g}/{ad}{j}"
                os.makedirs(d + "k")
                os.makedirs(d)
                for i, n in enumerate(t + [t[-1]] * 3):
                    r = Image.open(f"{g}/h{n:04d}.png").convert("RGB")
                    (torun(r, n) if ad == "B" and n < 342 else r).save(f"{d}/{i:04d}.png")
                isler[ad, j] = (t, d, kat)

        def ara(v):
            if v[2] > 1:
                subprocess.run(["ffmpeg", "-v", "error", "-framerate", "25", "-i", v[1] + "/%04d.png", "-vf",
                                f"minterpolate=fps={25 * v[2]}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", "-start_number", "0", v[1] + "k/%04d.png"], check=True)
        with ThreadPoolExecutor(4) as h:
            list(h.map(ara, isler.values()))
        for (ad, j), (t, d, kat) in isler.items():
            film.setdefault(ad, [])
            no.setdefault(ad, [])
            oz = {n: np.asarray(Image.open(f"{d}/{i:04d}.png")) for i, n in enumerate(t) if TREN[0] <= n <= TREN[1]} if ad == "B" else {}
            for i, n in enumerate(t):
                for s in range(kat):
                    if i == len(t) - 1 and s:
                        break
                    r = Image.open(f"{d}k/{i * kat + s:04d}.png" if s else f"{d}/{i:04d}.png").convert("RGB")
                    b = t[min(i + 1, len(t) - 1)]
                    if s and n in oz and b in oz:
                        r, bilgi = tren(oz, n, b, s / kat, r, oz[min(oz)])
                        print(*bilgi, end=' | ')
                    r = r.filter(ImageFilter.UnsharpMask(3, 35, 3))
                    r = ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(1.15)).enhance(1.06)
                    y = io.BytesIO()
                    r.save(y, "JPEG", quality=56)
                    film[ad].append(base64.b64encode(y.getvalue()).decode())
                    no[ad].append(round(n + (b - n) * s / kat, 3))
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
