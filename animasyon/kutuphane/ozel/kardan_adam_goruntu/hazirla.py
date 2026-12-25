#!/usr/bin/env python3
"""Kaynak görüntünün karelerini sahneye gömer: python3 hazirla.py <kaynak.mp4> <çalışma klasörü>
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
kaynak, hedef = sys.argv[1:3]
os.makedirs(hedef, exist_ok=True)
with tempfile.TemporaryDirectory() as g:
    subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-vf", "crop=560:676:80:342,fps=30,scale=1080:-2:flags=lanczos,unsharp=5:5:0.6", "-q:v", "4",
                    os.path.join(g, "%04d.jpg")], check=True)
    kare = [base64.b64encode(open(y, "rb").read()).decode() for y in sorted(glob.glob(os.path.join(g, "*.jpg")))]
with open(os.path.join(hedef, "sahne.js"), "w", encoding="utf-8") as f:
    f.write("var FILM=" + json.dumps(kare) + ";\n" + open(os.path.join(BU, "sahne.js"), encoding="utf-8").read())
shutil.copy(os.path.join(BU, "video.json"), hedef)
print(len(kare), "kare")
