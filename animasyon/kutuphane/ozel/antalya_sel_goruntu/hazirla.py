#!/usr/bin/env python3
"""Kaynak görüntünün kullanılan aralıklarını sahneye gömer: python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
Sonra: python3 animasyon/2b/avatar/uret.py <çalışma klasörü> --cikti <klasör> --piyasa-yok"""
import base64
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile

BU = os.path.dirname(os.path.abspath(__file__))
# (başlangıç sn, süre sn): sıra sahne.js'deki CEKIM listesiyle aynıdır
PLAKA = {151.0: (433, 226, 110, 46)}   # bulanıklaştırılan plaka: x, y, en, boy
PARCALAR = [(59.6, 3.2), (43.2, 3.6), (24.0, 2.0), (151.0, 2.6), (10.4, 2.8), (280.4, 2.6), (216.0, 3.2), (95.2, 3.0), (64.9, 2.0)]
kaynak, hedef = sys.argv[1:3]
os.makedirs(hedef, exist_ok=True)
film = []
for b, sure in PARCALAR:
    with tempfile.TemporaryDirectory() as g:
        p = PLAKA.get(b)
        plaka = "split[a][b];[b]crop=%d:%d:%d:%d,boxblur=9:2[c];[a][c]overlay=%d:%d," % (p[2], p[3], p[0], p[1], p[0], p[1]) if p else ""
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(b), "-i", kaynak, "-t", str(sure), "-vf",
                        plaka + "hqdn3d=1.5:1.5:2:2,scale=1708:960:flags=lanczos,unsharp=7:7:0.8,eq=gamma=1.12:contrast=1.14:saturation=1.2",
                        "-r", "25", "-q:v", "3", os.path.join(g, "%04d.jpg")], check=True)
        film.append([base64.b64encode(open(y, "rb").read()).decode() for y in sorted(glob.glob(os.path.join(g, "*.jpg")))])
with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
    f.write("var FILM=" + json.dumps(film) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
shutil.copy(os.path.join(BU, "video.json"), hedef)
print([len(k) for k in film], "kare")
