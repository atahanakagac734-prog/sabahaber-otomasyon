#!/usr/bin/env python3
"""İndirilmiş bir parçadan 25 sn'lik klibi kütüphaneye ekler (indirme yapmaz):
python3 araclar/muzik/ekle.py <kaynak.mp3> <hava> <kısa_ad> "<parça adı>" "<atıf satırı>" [başlangıç_sn]
Başlangıç verilmezse parçanın ilk dolu (yüksek) bölümü bulunur."""
import json
import os
import subprocess
import sys

import numpy as np

BU = os.path.dirname(os.path.abspath(__file__))
kaynak, hava, ad, parca, atif = sys.argv[1:6]
SN = 25
if len(sys.argv) > 6:
    bas = float(sys.argv[6])
else:
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-af", "highpass=300", "-f", "f32le", "-ac", "1", "-ar", "8000", "-"], stdout=subprocess.PIPE, check=True).stdout
    x = np.frombuffer(ham, np.float32)
    g = np.sqrt((x[:len(x) // 4000 * 4000].reshape(-1, 4000) ** 2).mean(1))          # yarım saniyelik seviye
    ort = np.convolve(g, np.ones(SN * 2) / (SN * 2), "valid")
    uygun = [i for i in range(len(ort)) if ort[i] > 0.7 * ort.max() and g[i:i + 2].mean() > 0.6 * ort[i]]
    bas = (uygun[0] if uygun else int(ort.argmax())) / 2
subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(bas), "-t", str(SN), "-i", kaynak, "-map", "0:a", "-map_metadata", "-1",
                "-ar", "44100", "-b:a", "160k", os.path.join(BU, ad + ".mp3")], check=True)
yol = os.path.join(BU, "katalog.json")
k = json.load(open(yol, encoding="utf-8")) if os.path.exists(yol) else {}
k[ad] = {"hava": hava, "parca": parca, "atif": atif, "baslangic": bas}
json.dump(k, open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(ad, hava, f"{bas:.1f} sn'den")
