#!/usr/bin/env python3
"""Sallantılı, küçük konulu telefon görüntüsünü konuya sabitlenmiş yakın çekimlere çevirip sahneye gömer.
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
# ilk/son kare (25 k/sn), izlenen konunun ilk karedeki yeri (x, y) ya da None (sabit kadraj),
# kadrajın sol üst köşesi (konuya göre; sabitte mutlak), genişlik baş/son, çıkış süresi (sn), konuya göre bulanık daire (x, y, r)
CEKIM = [
    (0, 17, (320, 336), (-80, -105), (285, 270), 2.7, None),       # araba ve yüzen genç
    (150, 184, (260, 262), (-125, -100), (222, 208), 2.2, None),   # sadece araba (bebek kadraj dışında)
    (48, 59, (168, 450), (-135, -110), (240, 225), 1.7, None),     # kulaç
    (105, 128, (265, 357), (-160, -128), (275, 260), 2.4, (24, 26, 27)),  # bebek bulanık
    (286, 314, "tara", (-125, -100), (222, 205), 4.0, None),        # sadece araba
    (330, 343, None, (0, 88), (400, 385), 2.0, None),             # kıyıda eğilen adam
    (353, 364, None, (330, 150), (276, 270), 1.2, None),    # genç ve araba
]
EN, BOY = 1080, 990


def ncc(im, tp):
    h, w = tp.shape
    t = (tp - tp.mean()) / (tp.std() + 1e-3)
    p = np.lib.stride_tricks.sliding_window_view(im, (h, w))
    c = np.einsum("ijkl,kl->ij", p, t) / (h * w) / (p.std((2, 3)) + 1e-3)
    i, j = np.unravel_index(c.argmax(), c.shape)

    def ince(a, k):     # parabolle piksel altı
        if 0 < k < len(a) - 1:
            q = a[k - 1] - 2 * a[k] + a[k + 1]
            return k + (.5 * (a[k - 1] - a[k + 1]) / q if q else 0)
        return k
    return ince(c[:, j], i), ince(c[i], j)


def izle(kare, a, b, x, y, r=22, ara=34):
    H, W = kare[a].shape
    kes = lambda g, u, v: g[int(round(v)) - r:int(round(v)) + r, int(round(u)) - r:int(round(u)) + r]  # noqa: E731
    tp, yol, vx, vy = kes(kare[a], x, y), {a: (float(x), float(y))}, 0, 0
    for n in range(a + 1, b + 1):
        px, py = int(min(W - r, max(r, x + vx))), int(min(H - r, max(r, y + vy)))
        x0, y0 = max(0, px - r - ara), max(0, py - r - ara)
        i, j = ncc(kare[n][y0:py + r + ara, x0:px + r + ara], tp)
        nx, ny = x0 + j + r, y0 + i + r
        vx, vy, x, y = nx - x, ny - y, nx, ny
        yol[n] = (x, y)
        yeni = kes(kare[n], x, y)
        if yeni.shape == tp.shape:
            tp = .6 * tp + .4 * yeni
    return yol


def main():
    kaynak, hedef = sys.argv[1:3]
    os.makedirs(hedef, exist_ok=True)
    with tempfile.TemporaryDirectory() as g:
        subprocess.run(["ffmpeg", "-v", "error", "-t", "14.7", "-i", kaynak, "-vf", "crop=608:1080:656:0,hqdn3d=2:2:3:3", "-r", "25",
                        "-start_number", "0", os.path.join(g, "%04d.png")], check=True)
        renk = [Image.open(y).convert("RGB") for y in sorted(glob.glob(os.path.join(g, "*.png")))]
        for r in renk:
            r.load()
    gri = [np.asarray(r.convert("L"), float) for r in renk]
    film = []
    for a, b, bas, (dx, dy), (w0, w1), sure, pus in CEKIM:
        if bas == "tara":       # arabayı ilk karede en koyu lekeden bul
            q = np.asarray(Image.fromarray(gri[a].astype("uint8")).filter(ImageFilter.BoxBlur(12)), float)[170:330, 60:260]
            i, j = np.unravel_index(q.argmin(), q.shape)
            bas = (60 + j, 170 + i)
        yol = izle(gri, a, b, *bas) if bas else {n: (0, 0) for n in range(a, b + 1)}
        kareler = {}
        for n in range(a, b + 1):
            r = renk[n]
            if pus:
                x, y, c = yol[n][0] + pus[0], yol[n][1] + pus[1], pus[2]
                m = Image.new("L", r.size, 0)
                ImageDraw.Draw(m).ellipse((x - c, y - c, x + c, y + c), fill=255)
                r = Image.composite(r.filter(ImageFilter.GaussianBlur(9)), r, m.filter(ImageFilter.GaussianBlur(3)))
            kareler[n] = r
        K, cik = int(sure * 30), []
        for k in range(K):
            q = k / (K - 1)
            w = w0 + (w1 - w0) * q
            h = w * BOY / EN
            u = a + (b - a) * q
            n = min(b - 1, int(u))
            f = u - n
            f = min(1, max(0, (f - .3) / .4))      # kısa geçiş: hızlı harekette çift görüntü olmaz

            def al(n):
                x = min(608 - w, max(0, yol[n][0] + dx + (w0 - w) / 2))
                y = max(0, yol[n][1] + dy + (w0 - w) / 2 * BOY / EN)
                return kareler[n].resize((EN, BOY), Image.LANCZOS, box=(x, y, x + w, y + h))
            r = Image.blend(al(n), al(n + 1), f).filter(ImageFilter.UnsharpMask(6, 90, 2))
            z = np.asarray(ImageEnhance.Color(r).enhance(1.3), float)
            z = np.clip((z - 128) * 1.22 + 118, 0, 255).astype("uint8")
            t = io.BytesIO()
            Image.fromarray(z).save(t, "JPEG", quality=84)
            cik.append(base64.b64encode(t.getvalue()).decode())
            if k in (0, K // 2, K - 1):
                Image.fromarray(z).resize((540, 495)).save(os.path.join(hedef, f"bak_{len(film)}_{k:03d}.jpg"))
        film.append(cik)
    with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
        f.write("var FILM=" + json.dumps(film) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
    shutil.copy(os.path.join(BU, "video.json"), hedef)
    print([len(k) for k in film], "kare")


main()
