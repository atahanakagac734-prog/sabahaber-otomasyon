#!/usr/bin/env python3
"""Ekran kaydından arayüzü kırpar, sağdaki sabit simgeleri çevresindeki piksellerle kapatır, kanalın yana kaydırdığı kareleri tek geniş görüntüde birleştirir,
tekerleği zeminden ayırıp ağır çekim ara kareleri üretir, sahneye gömer.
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
from PIL import Image, ImageEnhance, ImageFilter

BU = os.path.dirname(os.path.abspath(__file__))
# Kare no = kaynak saniyesi x 30 + 1. Kesit: kanal logosu (x >= 1098) ve üst/alt arayüz dışarıda.
X0, X1, Y0, Y1 = 0, 1094, 250, 1720
SERIT = 990                               # simgeler bu x'ten sonra
# Tekrar gösterimi (324-392) ve yardım anı (299-314): ikisinde de basılı bant yok. 392-468 sadece boş zemini bulmak için okunur.
ILK, SON, SON_PLAKA, YARDIM = 324, 389, 468, (299, 314)
KAT = 6
# Tekerleğin yaklaşık merkezi, geniş görüntü pikseli (336 ve 340'ta tabelanın arkasında). TEMAS: öğrenciye bitişik, merkez elle.
TEKER = {324: (535, 598), 328: (683, 674), 330: (813, 746), 333: (943, 814), 334: (1058, 881), 342: (1379, 1092), 345: (1454, 1179), 346: (1528, 1226), 348: (1596, 1270), 352: (1673, 1221), 354: (1748, 1187), 357: (1815, 1154), 358: (1883, 1119), 359: (1958, 1089), 363: (2033, 1060), 365: (2097, 1043), 368: (2131, 1020), 369: (2159, 999), 371: (2187, 974), 375: (2219, 952), 377: (2248, 940), 380: (2278, 935), 381: (2303, 935), 383: (2324, 935), 387: (2352, 933), 389: (2374, 938)}
TEMAS = (365, 368)


def bul(k, s):
    """Kutu bulanıklığı, iki kez."""
    for _ in range(2):
        for e in (0, 1):
            c = np.cumsum(np.pad(k, [(s + 1, s) if i == e else (0, 0) for i in (0, 1)], mode="edge"), axis=e, dtype=np.float64)
            k = ((c[2 * s + 1:] - c[:-2 * s - 1]) if e == 0 else (c[:, 2 * s + 1:] - c[:, :-2 * s - 1])) / (2 * s + 1)
    return k


def kapat(r, m):
    a, w = np.asarray(r, np.float32), 1 - np.asarray(m, np.float32) / 255
    son, dolu = a.copy(), w > .5
    for s in (2, 4, 8, 16):
        g = bul(w, s)
        y = np.stack([bul(a[..., c] * w, s) for c in range(3)], 2) / np.maximum(g, 1e-6)[..., None]
        yeni = ~dolu & (g > .06)
        son[yeni] = y[yeni]
        dolu |= yeni
    t = Image.fromarray(son.clip(0, 255).astype(np.uint8))
    return Image.composite(t.filter(ImageFilter.GaussianBlur(2)), t, m.filter(ImageFilter.GaussianBlur(2)))


def kaymalar(oku):
    """Kanal, geniş kaydı yana kaydırarak kesmiş: her karenin geniş kayıttaki x yeri ve olayın gerçekten ilerlediği kareler."""
    g = lambda n: np.asarray(oku(n).convert("L").crop((0, 0, SERIT, Y1 - Y0)), np.float32)  # noqa: E731
    pencere = np.outer(np.hanning(Y1 - Y0), np.hanning(SERIT))
    yer, olay, son, x = {ILK: 0}, [ILK], g(ILK), 0
    for n in range(ILK + 1, SON_PLAKA + 1):
        q = g(n)
        if np.abs(q - son).mean() < .3:
            continue
        a, b = (np.fft.rfft2((k - k.mean()) * pencere) for k in (son, q))
        r = a * np.conj(b)
        r = np.fft.irfft2(r / (np.abs(r) + 1e-3 * np.abs(r).mean()), q.shape)
        i, j = np.unravel_index(r.argmax(), r.shape)
        dx = 0 if j > 200 or i not in (0, 1, q.shape[0] - 1) else int(j)
        x += dx
        yer[n] = x
        if (np.abs(son[:, dx:] - q[:, :SERIT - dx]) > 40).sum() > 1500:
            olay.append(n)
        son = q
    return yer, olay


def dunya(oku, m, g):
    """Kareleri tek geniş görüntüde birleştirir; tekerleği boş zeminden ayırıp ara karelerde kaydırır (net, hayaletsiz ağır çekim)."""
    yer, olay = kaymalar(oku)
    en, boy = max(yer.values()) + X1 - X0, Y1 - Y0

    def ac(n):
        r = oku(n)
        r.paste(kapat(r.crop((SERIT, 0, X1 - X0, boy)), m), (SERIT, 0))
        return np.asarray(r)
    kare = {n: ac(n) for n in yer if n <= 392 or n in olay}
    plaka = np.zeros((boy, en, 3), np.uint8)
    liste = [n for n in kare if n in olay or n > 392]
    for x in range(en):
        s = [kare[n][:, x - yer[n]] for n in liste if 0 <= x - yer[n] < X1 - X0]
        plaka[:, x] = np.percentile(s, 65, axis=0)
    olay = [n for n in olay if n <= SON]
    yy, xx = np.mgrid[:boy, :en]
    sprite, d = {}, os.path.join(g, "e")
    os.makedirs(d)
    for i, n in enumerate(olay):
        w = plaka.copy()
        for k in [k for o in olay[i:i + 2][::-1] for k in kare if o <= k < next((z for z in olay + [SON + 1] if z > o), 999)]:
            w[:, yer[k]:yer[k] + X1 - X0] = kare[k]
        if n in TEKER:
            cx, cy = TEKER[n]
            fark = Image.fromarray(((np.abs(w.astype(int) - plaka).max(2) > 26) * 255).astype(np.uint8))
            fark = np.asarray(fark.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(27 if n < 336 else 9)).filter(ImageFilter.MinFilter(23 if n < 336 else 5))) > 0
            uz = np.hypot(xx - cx, yy - cy)
            cap = 165 if n < 336 else 112      # yolda kameraya daha yakın, daha büyük
            ic = fark & (uz < cap)
            if n not in TEMAS:                 # merkez, lekenin ortasına oturtulur
                cx, cy = int((xx[ic].min() + xx[ic].max()) / 2), int((yy[ic].min() + yy[ic].max()) / 2)
            alfa = np.asarray(Image.fromarray((ic * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(2)))
            kutu = (slice(max(cy - 180, 0), cy + 180), slice(max(cx - 180, 0), cx + 180))
            sprite[n] = (cx, cy, w[kutu].copy(), alfa[kutu].copy())
            sil = Image.fromarray(alfa if n in TEMAS else ((fark & (uz < cap + 16)) * 255).astype(np.uint8))
            if n in TEMAS:                     # öğrenciyle sınırda açık renk çizgi kalmasın
                sil = sil.filter(ImageFilter.MinFilter(9))
            else:
                sil = sil.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(3))
            w = np.asarray(Image.composite(Image.fromarray(plaka), Image.fromarray(w), sil))
        Image.fromarray(w).save(os.path.join(d, f"{i:04d}.png"))
    os.makedirs(d + "k")
    subprocess.run(["ffmpeg", "-v", "error", "-framerate", "10", "-i", os.path.join(d, "%04d.png"), "-vf",
                    f"minterpolate=fps={10 * KAT}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", "-start_number", "0", os.path.join(d + "k", "%04d.png")], check=True)
    dosya, son = sorted(glob.glob(os.path.join(d + "k", "*.png"))), []
    for j in range((len(olay) - 1) * KAT + 1):
        i, f = divmod(j, KAT)
        r = Image.open(dosya[min(j, len(dosya) - 1)] if f else os.path.join(d, f"{i:04d}.png")).convert("RGB")
        a, b = olay[i], olay[min(i + 1, len(olay) - 1)]
        s = a if f < KAT / 2 else b
        if s in sprite:
            cx, cy, resim, alfa = sprite[s]
            if a in sprite and b in sprite:
                cx, cy = (round(sprite[a][k] + (sprite[b][k] - sprite[a][k]) * f / KAT) for k in (0, 1))
            r.paste(Image.fromarray(resim), (cx - min(180, sprite[s][0]), cy - min(180, sprite[s][1])), Image.fromarray(alfa))
        son.append(r)
    return son, olay


def yardim(oku, m, g):
    """Yardım anı: sabit kamera, kareler az değiştiği için düz ara kare yeter."""
    a, b = YARDIM
    no, onceki = [], None
    d = os.path.join(g, "h")
    os.makedirs(d + "k")
    os.makedirs(d)
    for n in range(a, b + 1):
        r = oku(n)
        k = np.asarray(r.convert("L").crop((0, 250, 980, 1300)).resize((245, 262)), np.float32)
        if onceki is not None and np.abs(k - onceki).mean() < .06:
            continue
        onceki = k
        r.paste(kapat(r.crop((SERIT, 0, X1 - X0, Y1 - Y0)), m), (SERIT, 0))
        r.save(os.path.join(d, f"{len(no):04d}.png"))
        no.append(n)
    subprocess.run(["ffmpeg", "-v", "error", "-framerate", "10", "-i", os.path.join(d, "%04d.png"), "-vf",
                    f"minterpolate=fps={10 * KAT}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none", os.path.join(d + "k", "%04d.png")], check=True)
    return [Image.open(y).convert("RGB") for y in sorted(glob.glob(os.path.join(d + "k", "*.png")))], no


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    film, no = {}, {}
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", f"fps=30,crop={X1 - X0}:{Y1 - Y0}:{X0}:{Y0}", os.path.join(g, "h%04d.png")], check=True)
        oku = lambda n: Image.open(os.path.join(g, f"h{n:04d}.png")).convert("RGB")  # noqa: E731
        en_az = np.min([np.asarray(oku(n)).min(2) for n in range(300, 540, 6)], axis=0)[:, SERIT:]
        m = Image.fromarray(((en_az > 135) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(13))
        for ad, yap in (("A", dunya), ("H", yardim)):
            kareler, no[ad] = yap(oku, m, g)
            film[ad] = []
            for r in kareler:
                r = r.filter(ImageFilter.UnsharpMask(3, 60, 2))
                r = ImageEnhance.Contrast(ImageEnhance.Color(r).enhance(1.2)).enhance(1.08)
                t = io.BytesIO()
                r.save(t, "JPEG", quality=70)
                film[ad].append(base64.b64encode(t.getvalue()).decode())
    with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
        f.write("var FILM=" + json.dumps(film) + ",NOLAR=" + json.dumps(no) + f",KAT={KAT};\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
    shutil.copy(os.path.join(BU, "video.json"), hedef)
    print({k: (len(v), len(no[k])) for k, v in film.items()}, no)


main()
