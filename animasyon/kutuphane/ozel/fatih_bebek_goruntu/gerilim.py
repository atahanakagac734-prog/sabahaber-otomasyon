#!/usr/bin/env python3
"""Avatar videosunu kurtarma haberine özel gerilim müziğiyle üretir (hazır "nabiz" stili fazla kısık kaldı).
python3 gerilim.py <çalışma klasörü> --cikti <klasör> --piyasa-yok
Yaylı ostinato, kalp atışı, saat tıkı ve yükselen uğultu "çıkardı" kelimesine kadar tırmanır,
"Bebek hastanede" cümlesinde yerini sade, hüzünlü akora bırakır. Müzik hiç susmaz."""
import os
import sys

import numpy as np

KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../.."))
sys.path[:0] = [os.path.join(KOK, "araclar"), os.path.join(KOK, "animasyon/2b/avatar")]
import bulten_ritim as br  # noqa: E402
import muzik_uret as m  # noqa: E402
import sahne_sesleri  # noqa: E402
import seslendirme  # noqa: E402

SR = m.ORNEK
KONUSURKEN_DB, ARADA_DB = -9.0, -4.0      # müziğin sese göre seviyesi (telefon hoparlörünün verdiği 300 Hz üstünde ölçülür)
VURUS = 60 / 112


def _f(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def gerilim(sure, cozul):
    """cozul: gerilimin bittiği an (hastane cümlesinin başı)."""
    n = int(sure * SR)
    t = np.arange(n) / SR
    r = np.random.default_rng(7)
    vur, yay = np.zeros(n), np.zeros(n)

    def ekle(hedef, bas, ses):
        a = int(bas * SR)
        if 0 <= a < n:
            hedef[a:a + len(ses)] += ses[: n - a]

    def testere(f, uz, ust=12):
        k = np.arange(int(uz * SR)) / SR
        return k, sum(np.sin(2 * np.pi * f * h * k + h) / h for h in range(1, ust + 1) if f * h < 9000)

    def atim(g):
        k = np.arange(int(0.3 * SR)) / SR
        faz = 2 * np.pi * (58 * k + 70 * (1 - np.exp(-k * 32)) / 32)
        return g * np.tanh(2.2 * np.sin(faz)) * np.exp(-k * 12) * np.minimum(1, k * 400)

    # kısa yaylı ostinato: re re fa re / re re mi bemol re (sekizlik), bas oktavla; sonra bir perde yukarı
    kalip = [50, 50, 53, 50, 50, 50, 51, 50]
    for i, z in enumerate(np.arange(0, cozul - 0.05, VURUS / 2)):
        yol = z / cozul
        nota = kalip[i % 8] + (0 if yol < 0.45 else 3 if yol < 0.78 else 5)
        g = (0.5 + 0.5 * yol) * (1.0 if i % 4 == 0 else 0.7)
        for ot, gg in ((0, 0.7), (12, 1.0), (24, 0.25 + 0.45 * yol)):
            k, s = testere(_f(nota + ot), 0.24)
            ekle(yay, z, s * np.exp(-k * 13) * np.minimum(1, k * 250) * 1.0 * g * gg)
    # kalp atışı: her vuruşta çift
    for z in np.arange(0, cozul - 0.05, VURUS * 2):
        ekle(vur, z, atim(0.8))
        ekle(vur, z + 0.2, atim(0.5))
    # saat tıkı
    k = np.arange(int(0.045 * SR)) / SR
    tik = (np.sin(2 * np.pi * 2100 * k) + 0.5 * r.uniform(-1, 1, len(k))) * np.exp(-k * 130)
    for i, z in enumerate(np.arange(VURUS / 2, cozul - 0.05, VURUS / 2)):
        ekle(vur, z, tik * (0.5 if i % 2 else 0.3))
    # titreyen tiz yaylı (küçük ikili), giderek açılır
    titre = 0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)
    ac = np.clip(t / cozul, 0, 1) ** 1.6 * np.clip((cozul - t) / 0.12, 0, 1)
    tiz = sum((np.sin(2 * np.pi * _f(x) * h * t + h) / h) for x in (74, 75) for h in (1, 2, 3, 4))
    yay += tiz * titre * ac * 0.30
    # yükselen uğultu çözülme anında biter
    uz = 2.6
    u = np.arange(int(uz * SR)) / SR
    faz = 2 * np.pi * np.cumsum(160 * 2 ** (u / uz * 1.6)) / SR
    gur = m.alcak_gecir(r.uniform(-1, 1, len(u)), 3500)
    ekle(yay, cozul - uz, (0.28 * np.sin(faz) + 0.5 * gur) * (u / uz) ** 2.5 * np.clip((uz - u) / 0.05, 0, 1))
    # çözülme: derin tek vuruş, ardından re minör uzun yaylı ve yavaş piyano notaları
    ekle(vur, cozul, atim(1.0))
    son = np.clip((t - cozul) / 0.5, 0, 1)
    vib = 0.02 * np.sin(2 * np.pi * 5 * t)
    for x, g in ((50, 0.16), (57, 0.11), (62, 0.10), (65, 0.09)):
        yay += son * g * sum(np.sin(2 * np.pi * _f(x) * h * t + vib * h) / h ** 1.4 for h in range(1, 7))
    for i, x in enumerate((69, 65, 64, 62, 65, 62)):
        k = np.arange(int(1.8 * SR)) / SR
        ekle(vur, cozul + 0.35 + i * 0.95, sum(np.sin(2 * np.pi * _f(x) * h * k) / h ** 2 for h in range(1, 5)) * np.exp(-k * 2.6) * 0.32)

    yanki = np.zeros(n)                      # kısa oda yankısı
    for d, g in ((0.031, .3), (0.053, .24), (0.089, .18), (0.137, .12), (0.211, .08)):
        i = int(d * SR)
        yanki[i:] += (yay + 0.4 * vur)[:-i] * g
    st = m.alcak_gecir(yay, 4800) + vur + m.alcak_gecir(yanki, 3000)
    st = np.tanh(st / (np.abs(st).max() * 0.55))
    c = int(0.5 * SR)
    st[-c:] *= np.linspace(1, 0, c)
    return st


def ses_yap(yol, sure, tohum, olaylar, stil=None, sessizlik=(), konusma=None):
    n = int(sure * SR)
    rng = np.random.default_rng(3)
    ses, konus = np.zeros(n), np.zeros(n)
    for bas, dosya, _ in konusma.values():
        a = seslendirme.oku(dosya)
        b = int(bas * SR)
        ses[b:b + len(a)] += a[: n - b]
        konus[max(0, b - int(.06 * SR)):b + len(a) + int(.05 * SR)] = 1
    rms = lambda x: np.sqrt(np.mean(x ** 2))  # noqa: E731
    mz = gerilim(n / SR + 1e-6, konusma["s5"][0] - 0.05)[:n]
    tel = lambda x: x - m.alcak_gecir(x, 300)  # noqa: E731
    c = int((konusma["s5"][0] - 0.05) * SR)
    mt, sr = tel(mz), rms(tel(ses)[konus > 0])
    ref = np.where(np.arange(n) < c, sr / rms(mt[:c]), 0.75 * sr / rms(mt[c:]))   # hastane bölümü biraz daha sakin
    p = int(.12 * SR)
    yumusak = np.convolve(konus, np.ones(p) / p, "same")
    db = ARADA_DB + (KONUSURKEN_DB - ARADA_DB) * yumusak
    mz = mz * ref * 10 ** (db / 20)
    fx = np.zeros(n)
    for z, tur, hacim, *_ in olaylar:
        s = {"whoosh": lambda: br.whoosh(rng), "vurus": lambda: br.vurus(rng)}.get(tur, lambda: sahne_sesleri.uret(tur, rng, None))() * hacim * 0.45
        b = max(0, int(z * SR))
        fx[b:b + len(s)] += s[: n - b]
    k = ses + mz + fx
    k *= 0.95 / max(0.95, np.abs(k).max())
    m.yaz(yol, np.stack([k, k], axis=1))
    if os.environ.get("AYRI"):
        m.yaz(os.environ["AYRI"], np.stack([mz, mz], axis=1))
    return {"stil": "gerilim", "ses/müzik dB": round(20 * np.log10(rms(ses[konus > 0]) / rms(mz[konus > 0])), 1)}


br.ses_yap = ses_yap
if __name__ == "__main__":
    import uret
    uret.main()
