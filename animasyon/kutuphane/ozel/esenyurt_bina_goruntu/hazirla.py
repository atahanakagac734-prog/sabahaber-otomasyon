#!/usr/bin/env python3
"""Ekran kaydından arayüzü kırpar, görüntüye basılı sabit yazıyı çevresindeki piksellerle kapatır, ağır çekim için ara kare üretir, sahneye gömer.
python3 hazirla.py <kaynak.mp4> <çalışma klasörü> [--dene]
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
# Kare no = kaynak saniyesi x 30 + 1. Video alanı ekran kaydında y 408-1874; kullanılan bölüm x 106-1026 (logo şeridi ve simgeler dışarıda).
X0, X1, Y0, BOY = 106, 1026, 408, 1466
YAZI = (990, 1300)                       # basılı yazının satırları
# (ad, ilk kare, son kare, kat): A geniş açı, B yakın açı
PARCA = [("A", 8, 150, 2), ("C", 150, 396, 1), ("B", 484, 552, 2)]
AFIS = [(484, 728, 190, 890, 445), (552, 728, 205, 900, 455)]   # B: binadaki firma afişi [kare, x0, y0, x1, y1]


def maske(kareler):
    """Her karede beyaz kalan pikseller: basılı yazı."""
    m = np.min([np.asarray(Image.open(k).convert("RGB")).min(2) for k in kareler], axis=0)
    m[:YAZI[0]] = 0
    m[YAZI[1]:] = 0
    return Image.fromarray(((m > 150) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(11))


def bul(k, s):
    """Kutu bulanıklığı, iki kez (float; Pillow float desteklemiyor)."""
    for _ in range(2):
        for e in (0, 1):
            c = np.cumsum(np.pad(k, [(s + 1, s) if i == e else (0, 0) for i in (0, 1)], mode="edge"), axis=e, dtype=np.float64)
            k = ((c[2 * s + 1:] - c[:-2 * s - 1]) if e == 0 else (c[:, 2 * s + 1:] - c[:, :-2 * s - 1])) / (2 * s + 1)
    return k


def kapat(r, m):
    a, w = np.asarray(r, np.float32), 1 - np.asarray(m, np.float32) / 255
    son, dolu = a.copy(), w > .5
    for s in (3, 7, 16):
        g = bul(w, s)
        y = np.stack([bul(a[..., c] * w, s) for c in range(3)], 2) / np.maximum(g, 1e-6)[..., None]
        yeni = ~dolu & (g > .06)
        son[yeni] = y[yeni]
        dolu |= yeni
    t = Image.fromarray(son.clip(0, 255).astype(np.uint8))
    return Image.composite(t.filter(ImageFilter.GaussianBlur(3)), t, m.filter(ImageFilter.GaussianBlur(2)))


def mavi_al(r):
    """Alt bölümdeki yarı saydam mavi kanal zemini: mavi fazlası kırpılır, hafif açılır (sarı ve kırmızı arabalar renkli kalır)."""
    a = np.asarray(r, np.float32).copy()
    k = np.clip((np.arange(a.shape[0]) - 860) / 130, 0, 1)[:, None]
    d = np.maximum(a[..., 2] - (a[..., 0] + a[..., 1]) / 2 * 1.04, 0)
    a[..., 2] -= d * .8 * k
    a[..., 0] += d * .14 * k
    a *= (1 + .25 * k)[..., None]
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))


def main():
    kaynak, hedef = sys.argv[1:3]
    dene = "--dene" in sys.argv
    os.makedirs(hedef, exist_ok=True)
    film = {}
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", f"fps=30,crop={X1 - X0}:{BOY}:{X0}:{Y0}", os.path.join(g, "h%04d.png")], check=True)
        h = lambda n: os.path.join(g, f"h{n:04d}.png")  # noqa: E731
        m = maske([h(n) for n in list(range(10, 396, 12)) + list(range(405, 552, 12))])
        m.save(os.path.join(hedef, "maske.png"))
        for ad, a, b, kat in PARCA:
            os.makedirs(os.path.join(g, ad))
            for n in ([a, (a + b) // 2, b] if dene else range(a, b + 1)):
                r = kapat(Image.open(h(n)).convert("RGB"), m)
                if ad == "B":
                    p = np.array(AFIS, float)
                    k = [np.interp(n, p[:, 0], p[:, i]) - (X0 if i in (1, 3) else 0) for i in (1, 2, 3, 4)]
                    f = Image.new("L", r.size, 0)
                    ImageDraw.Draw(f).rectangle(k, fill=255)
                    r = Image.composite(r.filter(ImageFilter.GaussianBlur(11)), r, f.filter(ImageFilter.GaussianBlur(4)))
                r.save(os.path.join(hedef, f"bak_{ad}{n}.jpg") if dene else os.path.join(g, ad, f"{n - a:04d}.png"))
            if dene:
                continue
            if kat > 1:
                os.makedirs(os.path.join(g, ad + "k"))
                subprocess.run(["ffmpeg", "-v", "error", "-framerate", "30", "-i", os.path.join(g, ad, "%04d.png"), "-vf",
                                f"minterpolate=fps={30 * kat}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none",
                                os.path.join(g, ad + "k", "%04d.png")], check=True)
            for y in sorted(glob.glob(os.path.join(g, ad + ("k" if kat > 1 else ""), "*.png"))):
                r = Image.open(y).convert("RGB").filter(ImageFilter.UnsharpMask(3, 60, 2))
                r = ImageEnhance.Brightness(ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(1.35)).enhance(1.18)).enhance(1.06)
                r = mavi_al(r)
                t = io.BytesIO()
                r.save(t, "JPEG", quality=62)
                film.setdefault(ad, []).append(base64.b64encode(t.getvalue()).decode())
    if dene:
        return
    with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
        f.write("var FILM=" + json.dumps(film) + ",PARCA=" + json.dumps({p[0]: p[1:] for p in PARCA}) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
    shutil.copy(os.path.join(BU, "video.json"), hedef)
    print({k: len(v) for k, v in film.items()}, "kare")


main()
