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
# (başlangıç sn, bitiş sn, ek süzgeç): gece çekimleri biraz aydınlatılır
GECE = ",eq=gamma=1.18:contrast=1.04"
KAMERA = ",gblur=1.5"          # güvenlik kamerasındaki kare kare bozulmayı yumuşatır
PARCALAR = [(1.32, 3.36, KAMERA), (3.64, 5.44, KAMERA), (57.4, 60.0, GECE), (176.0, 180.4, GECE), (32.4, 38.4, GECE), (190.2, 194.0, GECE)]
kaynak, hedef = sys.argv[1:3]
os.makedirs(hedef, exist_ok=True)
film = []
for b, s, ek in PARCALAR:
    with tempfile.TemporaryDirectory() as g:
        # yanlardaki bulanık dolgu ve site logosu kırpılır, sadece dikey görüntü kalır
        subprocess.run(["ffmpeg", "-v", "error", "-ss", str(b), "-i", kaynak, "-t", str(s - b), "-vf",
                        "crop=404:480:217:0,hqdn3d=2:2:3:3,scale=1080:-2:flags=lanczos,unsharp=5:5:0.7" + ek, "-r", "25", "-q:v", "4",
                        os.path.join(g, "%04d.jpg")], check=True)
        film.append({"b": b, "k": [base64.b64encode(open(y, "rb").read()).decode() for y in sorted(glob.glob(os.path.join(g, "*.jpg")))]})
with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
    f.write("var FILM=" + json.dumps(film) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
shutil.copy(os.path.join(BU, "video.json"), hedef)
print([len(p["k"]) for p in film], "kare")
