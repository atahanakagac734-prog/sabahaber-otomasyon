#!/usr/bin/env python3
"""İndirilmiş bir ses kaydını kütüphaneye ekler (indirme yapmaz, sadece CC0 / kamu malı kayıt):
python3 araclar/efekt/ekle.py <kaynak> <ad> an|yatak "<ne sesi>" "<kaynak adresi>" [başlangıç_sn bitiş_sn]
an    tek vuruş: en güçlü anı "vurus" olarak yazılır, videoda o an verilen saniyeye denk gelir
yatak sürekli ses (yağmur, deniz, trafik): istenen süre kadar döner
Kesim yeri verilmezse kaydın kendisinden bulunur."""
import json
import os
import subprocess
import sys

import numpy as np

BU = os.path.dirname(os.path.abspath(__file__))
SR = 44100
AN_RMS, YATAK_RMS = 0.22, 0.11      # hacim 1'de seviye; kodlu efektlerle aynı ölçek
kaynak, ad, tur, ne, adres = sys.argv[1:6]
assert tur in ("an", "yatak"), "tür an ya da yatak olmalı"
ham = subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-af", "highpass=70", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], stdout=subprocess.PIPE, check=True).stdout
x = np.frombuffer(ham, np.float32).astype(np.float64)
P = SR // 100                                    # 10 ms
e = np.sqrt((x[:len(x) // P * P].reshape(-1, P) ** 2).mean(1)) + 1e-9
if len(sys.argv) > 7:
    b, s = (int(float(q) * 100) for q in sys.argv[6:8])
elif tur == "an":
    t = int(np.convolve(e, np.ones(5) / 5, "same").argmax())
    b = t
    while b > max(0, t - 60) and e[b] > e[t] * .06:
        b -= 1
    s = t
    while s < min(len(e), t + 250) and e[s:s + 8].mean() > e[t] * .04:
        s += 1
else:
    n = min(len(e), 1400)                        # en düzgün 14 saniye
    b = min(range(0, len(e) - n + 1, 25), key=lambda i: np.std(np.log(e[i:i + n:5])))
    s = b + n
y, z = x[b * P:s * P].copy(), e[b:s]
if tur == "an":
    y *= AN_RMS / max(np.sqrt(np.convolve(z ** 2, np.ones(10) / 10, "valid" if len(z) >= 10 else "same")).max(), 1e-9)
    vurus = int(np.convolve(z, np.ones(3) / 3, "same").argmax()) / 100
    i, o = min(P // 2, len(y)), min(int(.15 * SR), len(y) // 2)
    y[:i] *= np.linspace(0, 1, i)
    y[-o:] *= np.linspace(1, 0, o)
else:
    y *= YATAK_RMS / np.sqrt(np.mean(y ** 2))
    vurus = 0
y = np.tanh(y / .9) * .9                         # tek tük sivri tepeleri yumuşatır
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-i", "-", "-map_metadata", "-1",
                "-c:a", "libvorbis", "-q:a", "4", os.path.join(BU, ad + ".ogg")], input=y.astype(np.float32).tobytes(), check=True)
yol = os.path.join(BU, "katalog.json")
k = json.load(open(yol, encoding="utf-8")) if os.path.exists(yol) else {}
k[ad] = {"tur": tur, "ne": ne, "vurus": vurus, "sure": round(len(y) / SR, 2), "lisans": "CC0", "kaynak": adres}
json.dump(dict(sorted(k.items())), open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{ad:14} {tur:5} {b / 100:.2f}-{s / 100:.2f} sn, vuruş {vurus:.2f}")
