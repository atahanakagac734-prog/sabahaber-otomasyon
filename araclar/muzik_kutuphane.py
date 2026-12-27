#!/usr/bin/env python3
"""Habere uygun, lisanslı gerçek müzik (Atahan, 27 Aralık 2026: "bundan sonra videolara uygun müzikler seç").
Klipler araclar/muzik/ içinde, havaları ve atıf satırları katalog.json'da. `muzik` alanına hava
(gerilim, huzun, merak, bilgi, neseli, enerji) ya da klibin kısa adı yazılır. Klip yoksa None döner,
araçlar eski kodlu müziğe düşer. Liste: python3 araclar/muzik_kutuphane.py"""
import json
import os
import subprocess
import zlib

import numpy as np

KLASOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "muzik")
ESKI = {"nabiz": "merak", "pad": "huzun", "piyano": "bilgi", "ritimli": "neseli"}
KODLU = {"gerilim": "nabiz", "merak": "nabiz", "huzun": "pad", "bilgi": "piyano", "neseli": "ritimli", "enerji": "ritimli"}   # klip yoksa
KONUSURKEN_DB, ARADA_DB, SESSIZ_RMS = -10.0, -5.0, 0.10   # sese göre seviye, telefon hoparlörünün verdiği 300 Hz üstünde


def katalog():
    try:
        with open(os.path.join(KLASOR, "katalog.json"), encoding="utf-8") as f:
            return json.load(f)
    except OSError:
        return {}


def sec(istek, tohum):
    k = katalog()
    if istek in k:
        return istek, k[istek]
    hava = ESKI.get(istek, istek)
    adlar = sorted(a for a, v in k.items() if v["hava"] == hava)
    if not adlar:
        return None
    ad = adlar[zlib.crc32(str(tohum).encode()) % len(adlar)]
    return ad, k[ad]


def oku(ad, n, sr):
    ham = subprocess.run(["ffmpeg", "-v", "error", "-stream_loop", "-1", "-i", os.path.join(KLASOR, ad + ".mp3"), "-t", str(n / sr + 0.1),
                          "-f", "f32le", "-ac", "2", "-ar", str(sr), "-"], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(ham, np.float32).reshape(-1, 2)[:n].astype(np.float64)


def seviyele(st, konusma, sr, alcak_gecir):
    """konusma: [(başlangıç sn, dizi)]. Müziği seslendirmenin altına, telefonda duyulacak seviyede yerleştirir."""
    n = len(st)
    rms = lambda x: float(np.sqrt(np.mean(x ** 2))) or 1e-9  # noqa: E731
    tel = lambda x: x - alcak_gecir(x, 300)  # noqa: E731
    mrms = rms(tel(st.mean(axis=1)))
    ses, maske = np.zeros(n), np.zeros(n)
    for bas, a in konusma:
        b = int(bas * sr)
        if b >= n:
            continue
        ses[b:b + len(a)] += a[: n - b]
        maske[max(0, b - int(.06 * sr)):b + len(a) + int(.05 * sr)] = 1
    if maske.any():
        p = int(.12 * sr)
        db = ARADA_DB + (KONUSURKEN_DB - ARADA_DB) * np.convolve(maske, np.ones(p) / p, "same")
        st = st * (rms(tel(ses)[maske > 0]) / mrms * 10 ** (db / 20))[:, None]
    else:
        st = st * (SESSIZ_RMS / mrms)
    c = min(n, int(.5 * sr))
    st[-c:] *= np.linspace(1, 0, c)[:, None]
    return st


def atif_yaz(bilgi, klasor):
    """Atıf satırını çıktı klasörüne yazar; metin_kontrol.py açıklamada arar."""
    yol = os.path.join(klasor, "muzik-atif.txt")
    if bilgi.get("atif"):
        with open(yol, "w", encoding="utf-8") as f:
            f.write(bilgi["atif"] + "\n")
        print("AÇIKLAMAYA EKLE ->", bilgi["atif"])
    elif os.path.exists(yol):
        os.remove(yol)


if __name__ == "__main__":
    for ad, v in katalog().items():
        print(f"{v['hava']:8} {ad:18} {v['atif']}")
