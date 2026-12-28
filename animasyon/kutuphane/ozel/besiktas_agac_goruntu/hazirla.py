#!/usr/bin/env python3
"""Dikey güvenlik kamerası görüntüsünün seçilen karelerini kırpıp sahneye gömer: python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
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

from PIL import Image, ImageEnhance, ImageFilter

BU = os.path.dirname(os.path.abspath(__file__))
# ilk/son kare (1'den sayılır, 24 k/sn), kadraj sol üst köşe baş/son, genişlik; sıra sahne.js CEKIM ile aynı.
# Logo ve tarih kutusu y<224, İngilizce altyazı y>775 (kare 200'den sonra yok). Kadın 166. kareden sonra ayakta görünür:
# sonuç cümlesinden önceki hiçbir çekim 163. kareyi geçmez, dal çekimi ise kadını kadraj dışında bırakır.
CEKIM = [
    (146, 163, (90, 224), (90, 224), 600),     # önizleme: ağaç iner (konuşmasız 1 sn)
    (163, 70, (90, 224), (0, 224), 600, 8),    # geri sarma: 8'er kare geriye
    (70, 128, (0, 224), (85, 224), 600),       # baştan: taksinin yanından yürüyüş
    (129, 150, (85, 224), (119, 224), 600),    # kesintisiz devam, dallar görünür
    (147, 163, (185, 290), (175, 290), 480),   # devrilme, yakın
    (300, 345, (0, 395), (0, 385), 520),       # dallar, taksi (kadın kadraj dışı)
    (163, 163, (119, 224), (119, 224), 600),   # donuk kare: "Peki kadın?"
    (167, 199, (100, 224), (119, 224), 600),   # kadın ayakta
    (322, 371, (225, 430), (240, 440), 480),   # dalların arasında, yakın
]
EN, BOY = 1080, 990
kaynak, hedef = sys.argv[1:3]
os.makedirs(hedef, exist_ok=True)
film = []
with tempfile.TemporaryDirectory() as g:
    subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-an", "-vf", "hqdn3d=1.2:1.2:1.5:1.5", os.path.join(g, "%04d.png")], check=True)
    assert len(glob.glob(os.path.join(g, "*.png"))) >= 371
    for a, b, p, r, w, *adim in CEKIM:
        kareler = []
        for n in range(a, b + 1) if b >= a else range(a, b - 1, -adim[0]):
            q = (n - a) / ((b - a) or 1)
            q = q * q * (3 - 2 * q)
            u, v = p[0] + (r[0] - p[0]) * q, p[1] + (r[1] - p[1]) * q
            im = Image.open(os.path.join(g, "%04d.png" % n)).convert("RGB")
            im = im.resize((EN, BOY), Image.LANCZOS, box=(u, v, u + w, v + w * BOY / EN))
            im = ImageEnhance.Contrast(im.filter(ImageFilter.UnsharpMask(3, 70, 2))).enhance(1.1)
            im = ImageEnhance.Color(im).enhance(1.15)
            s = io.BytesIO()
            im.save(s, "JPEG", quality=90)
            kareler.append(base64.b64encode(s.getvalue()).decode())
        film.append(kareler)
with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
    f.write("var FILM=" + json.dumps(film) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
shutil.copy(os.path.join(BU, "video.json"), hedef)
print([len(k) for k in film], "kare")
