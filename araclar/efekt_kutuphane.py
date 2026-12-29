#!/usr/bin/env python3
"""Gerçek ses efektleri (Atahan, 28 Aralık 2026: "ekle"). Kayıtlar araclar/efekt/ içinde, hepsi CC0 (USC sinema ses arşivi), atıf gerekmez.
`sesler` listesinde adı yazılan ses burada varsa gerçek kayıt çalar, yoksa sahne_sesleri.py'deki kodlu ses kullanılır.
"an" seslerin en güçlü anı verilen saniyeye denk gelir; "yatak" sesler verilen süre kadar (4. değer) sürer.
Liste: python3 araclar/efekt_kutuphane.py"""
import json
import os
import subprocess

import numpy as np

KLASOR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "efekt")
YATAK_SN = 3.0           # yatak seste süre verilmezse
_ham = {}


def katalog():
    try:
        with open(os.path.join(KLASOR, "katalog.json"), encoding="utf-8") as f:
            return json.load(f)
    except OSError:
        return {}


def _oku(ad, sr):
    if (ad, sr) not in _ham:
        h = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(KLASOR, ad + ".ogg"), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
                           stdout=subprocess.PIPE, check=True).stdout
        _ham[ad, sr] = np.frombuffer(h, np.float32).astype(np.float64)
    return _ham[ad, sr]


def _dongu(x, n, sr):
    """Kaydı n örneğe uzatır; ek yerleri yarım saniyelik geçişle gizlenir."""
    g = min(sr // 2, len(x) // 4)
    r = np.sqrt(np.linspace(0, 1, g))
    y = x
    while len(y) < n:
        y = np.concatenate([y[:-g], y[-g:] * r[::-1] + x[:g] * r, x[g:]])
    return y[:n].copy()


# Atahan, 29 Aralık 2026: hazır (stok) efektler bırakıldı, kodla yazılanlar kullanılır. Tek istisna gerilim
# anlarında Esenyurt'ta yıkılan bina videosundaki çökme/gürleme sesleri.
ACIK = {"yikilma", "kaya_dusmesi"}
# Kütüphanede adı olup kodda karşılığı olmayan sesler; None = o an sessiz kalır.
KODLU_KARSILIK = {"whoosh_2": "whoosh", "whoosh_3": "whoosh", "whoosh_4": "whoosh", "okul_zili": "zil",
                  "kapi_calma": "kapi", "gok_gurultusu": "gurleme", "tezahurat": "alkis", "sel": "dalga",
                  "deniz": "dalga", "araba_kornasi": "korna", "adimlar": "adim", "araba_gecis": "motor"}


def uret(ad, sr, sure=None, sira=0):
    """(ses, vuruş örneği) ya da None (kodlu ses kullanılacak). sira: aynı ses tekrar edince çeşitleri (whoosh, whoosh_2...) sırayla gelir."""
    k = katalog()
    if ad not in ACIK or ad not in k:
        return None
    cesit = [ad] + sorted(a for a in k if a.startswith(ad + "_") and a[len(ad) + 1:].isdigit())
    ad = cesit[sira % len(cesit)]
    try:
        x = _oku(ad, sr)
    except (OSError, subprocess.CalledProcessError):
        return None                                  # kayıt okunamadı: kodlu sese düşülür
    if k[ad]["tur"] == "yatak":
        x = _dongu(x, int((sure or YATAK_SN) * sr), sr)
        g = min(int(.25 * sr), len(x) // 3)
        x[:g] *= np.linspace(0, 1, g)
        x[-g:] *= np.linspace(1, 0, g)
        return x, 0
    return x, int(k[ad]["vurus"] * sr)


if __name__ == "__main__":
    for ad, v in katalog().items():
        print(f"{ad:14} {v['tur']:5} {v['sure']:5.1f} sn  {v['ne']}")
