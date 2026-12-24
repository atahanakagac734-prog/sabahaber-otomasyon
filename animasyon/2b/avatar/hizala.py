"""Sesi yazıyla hizalar: hangi harf hangi anda söyleniyor? Türkçe yazıldığı gibi okunduğu için harfler ağız şekline doğrudan çevrilir.
Ek paket yok (numpy). hizala(wav, metin) -> (kelimeler, harfler); agiz(...) -> kare başına ağız ölçüleri."""
import re
import wave

import numpy as np

ADIM = 0.01
UNLU = "aeıioöuü"
# sınıf: (enerji, tiz oranı, açıklık) ortalamaları; hepsi 0..1'e yayılmış özellikler
SINIF = {"sus": (0.05, 0.4, 0.4), "acik": (0.92, 0.15, 0.85), "kapali": (0.78, 0.2, 0.3), "tis": (0.5, 0.95, 0.5),
         "patla": (0.35, 0.45, 0.4), "akici": (0.68, 0.2, 0.35)}
SAPMA = {"sus": (0.13, 0.4, 0.5), "acik": (0.15, 0.18, 0.3), "kapali": (0.2, 0.25, 0.3), "tis": (0.25, 0.2, 0.5),
         "patla": (0.25, 0.35, 0.5), "akici": (0.2, 0.25, 0.35)}


def sinif(h):
    if h == " ":
        return "sus"
    if h in "aeoö":
        return "acik"
    if h in "ıiuü":
        return "kapali"
    if h in "sşzçcj":
        return "tis"
    if h in "ptkbdgfh":
        return "patla"
    return "akici"


def ozellik(yol):
    with wave.open(yol, "rb") as w:
        sr = w.getframerate()
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
    n = int(sr * 0.025)
    adim = int(sr * ADIM)
    a = np.pad(a, (n // 2, n))
    kare = np.lib.stride_tricks.sliding_window_view(a, n)[::adim] * np.hanning(n)
    g = np.abs(np.fft.rfft(kare, axis=1)) ** 2 + 1e-9
    f = np.fft.rfftfreq(n, 1 / sr)
    b = lambda x, y: g[:, (f >= x) & (f < y)].sum(1)  # noqa: E731
    top = b(80, 9000)
    e = 10 * np.log10(top)
    yay = lambda v, x, y: np.clip((v - np.percentile(v, x)) / (np.percentile(v, y) - np.percentile(v, x) + 1e-9), 0, 1)  # noqa: E731
    ust = np.percentile(e, 95)
    return np.stack([np.clip((e - ust + 38) / 38, 0, 1), yay(10 * np.log10(b(3500, 9000) / top), 10, 96),
                     yay(10 * np.log10(b(550, 1300) / b(150, 480)), 10, 90)], 1)


def hizala(yol, sozler):
    """sozler: okunan kelime listesi (noktalamalı). Dönüş: [(baş, son)] kelime başına ve [(harf, baş, son)]."""
    oz = ozellik(yol)
    T = len(oz)
    dizi = [(" ", -1)]
    for i, s in enumerate(sozler):
        dizi += [(h, i) for h in re.sub(r"[^a-zçğıöşü]", "", s.replace("İ", "i").replace("I", "ı").lower())]
        dizi.append((" ", -1))
    S = len(dizi)
    skor = {k: (-0.5 * ((oz - np.array(SINIF[k])) / np.array(SAPMA[k])) ** 2 - np.log(SAPMA[k])).sum(1) for k in SINIF}
    top = {k: np.concatenate([[0], np.cumsum(v)]) for k, v in skor.items()}
    harf_say = sum(h != " " for h, _ in dizi)
    ort = T / (harf_say * 1.12)                      # harf başına ortalama kare
    D = np.full((S + 1, T + 1), -1e18)
    D[0, 0] = 0
    G = np.zeros((S + 1, T + 1), int)
    for j, (h, _) in enumerate(dizi, 1):
        k = sinif(h)
        if h == " ":
            noktali = j == 1 or j == S or sozler[max(i for _, i in dizi[:j])][-1] in ",.!?:"
            en_az, en_cok = 0, 60 if noktali else 9
            onc = lambda d: 0.0 if d == 0 else -1.2 - (0 if noktali else 0.35 * d)  # noqa: E731
        else:
            m = ort * (1.25 if h in UNLU else 0.6 if h == "ğ" else 0.9)
            en_az, en_cok = (3 if h in UNLU else 2), 34
            onc = lambda d, m=m: -2.2 * np.log(d / m) ** 2 * 2  # noqa: E731
        for d in range(en_az, min(en_cok, T) + 1):
            v = D[j - 1, : T + 1 - d] + (top[k][d:] - top[k][: T + 1 - d]) + onc(d)
            iyi = v > D[j, d:]
            D[j, d:][iyi] = v[iyi]
            G[j, d:][iyi] = d
    t = T
    son = []
    for j in range(S, 0, -1):
        d = G[j, t]
        son.append((dizi[j - 1], (t - d) * ADIM, t * ADIM))
        t -= d
    son.reverse()
    kel = []
    for i in range(len(sozler)):
        p = [(a, b) for (h, k), a, b in son if k == i]
        kel.append((p[0][0], p[-1][1]))
    return kel, [(h, a, b) for (h, _), a, b in son], oz[:, 0]


# harf -> (açıklık, genişlik -1 yuvarlak..1 yayvan, diş, dil)
BICIM = {"a": (1, .15, .5, .3), "e": (.68, .6, .6, .4), "ı": (.36, .3, .7, .3), "i": (.32, .9, .8, .3), "o": (.66, -.75, .1, .2),
         "ö": (.55, -.8, .1, .3), "u": (.3, -1, 0, .1), "ü": (.26, -1, 0, .2), "m": (0, 0, 0, 0), "b": (0, 0, 0, 0), "p": (0, 0, 0, 0),
         "f": (.13, .2, 1, 0), "v": (.13, .1, 1, 0), "s": (.17, .5, 1, 0), "z": (.17, .5, 1, 0), "ş": (.24, -.45, 1, 0),
         "ç": (.24, -.35, 1, 0), "c": (.24, -.35, 1, 0), "j": (.24, -.4, 1, 0), "l": (.36, .25, .6, 1), "n": (.27, .3, .7, .9),
         "d": (.26, .3, .8, .8), "t": (.24, .3, .9, .7), "r": (.28, .15, .7, .6), "k": (.36, .2, .5, .1), "g": (.36, .2, .5, .1),
         "h": (.42, .15, .4, .1), "y": (.28, .7, .8, .3)}


def agiz(parcalar, sure, fps=30):
    """parcalar: [(başlangıç sn, harfler, enerji)]. Dönüş: kare başına [açıklık, genişlik, diş, dil, enerji]."""
    kat = 4
    N = int(sure * fps * kat) + kat * 2
    iz = np.zeros((N, 5))
    kapali = np.zeros(N, bool)
    for bas, harfler, en in parcalar:
        onceki = None
        for h, a, b in harfler:
            i, j = int((bas + a) * fps * kat), int((bas + b) * fps * kat) + 1
            if h == " ":
                if b - a > 0.05:
                    onceki = None
                continue
            q = BICIM.get(h) or onceki or (.3, .2, .5, .2)
            if h in UNLU:
                onceki = q
            iz[i:j, :4] = q
            if h in "mbp":
                kapali[i:j] = True
        i = int(bas * fps * kat)
        z = np.arange(i, min(N, i + int(len(en) * ADIM * fps * kat)))
        e = np.interp((z / (fps * kat) - bas) / ADIM, np.arange(len(en)), en)
        iz[z, 4] = e
        iz[z, 0] *= 0.55 + 0.5 * np.clip((e - 0.45) / 0.45, 0, 1)
    c = np.hanning(int(0.085 * fps * kat) | 1)           # ağız harfe yaklaşık 85 ms'de geçer
    c /= c.sum()
    onde = int(0.02 * fps * kat)                          # görüntü sesten çok az önde: doğal duran budur
    y = np.stack([np.convolve(np.pad(iz[:, k], (0, 0)), c, "same") for k in range(5)], 1)
    y = np.roll(y, -onde, 0)
    kapali = np.roll(kapali, -onde)
    cik = []
    for f in range(int(round(sure * fps))):
        r = y[f * kat]
        if kapali[f * kat: f * kat + kat].any():          # m, b, p: dudaklar mutlaka kapanır
            r = r.copy()
            r[0] = 0
        cik.append([round(float(v), 3) for v in r])
    return cik
