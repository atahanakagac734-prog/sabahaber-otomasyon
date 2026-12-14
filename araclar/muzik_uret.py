#!/usr/bin/env python3
"""
muzik_uret.py - Her bülten için farklı, hareketli ve telifsiz arka plan müziği üretir (WAV).

Müzik burada sentezlenir (davul, bas, akor, arpej), kimseye ait değildir, kredi harcamaz.
Tempo, ton, akor dizisi, arpej deseni ve ses renkleri tohuma (ör. "2026-12-14-aksam") göre seçilir,
böylece her bültenin müziği farklı olur.

Kullanım:
  python3 araclar/muzik_uret.py <çıktı.wav> <süre_sn> [tohum]
"""
import random
import sys
import wave

import numpy as np

ORNEK = 44100

# Pop/elektronik akor dizileri (ton köküne göre yarım ses, minör/majör)
DIZILER = [
    [(0, "m"), (8, "M"), (3, "M"), (10, "M")],   # i VI III VII
    [(0, "M"), (7, "M"), (9, "m"), (5, "M")],    # I V vi IV
    [(0, "m"), (5, "m"), (8, "M"), (7, "M")],    # i iv VI V
    [(9, "m"), (5, "M"), (0, "M"), (7, "M")],    # vi IV I V
    [(0, "m"), (10, "M"), (8, "M"), (10, "M")],  # i VII VI VII
    [(0, "M"), (9, "m"), (5, "M"), (7, "M")],    # I vi IV V
]
ARPEJLER = [
    [0, 1, 2, 1, 0, 1, 2, 3],
    [0, 2, 1, 2, 3, 2, 1, 2],
    [2, 1, 0, 1, 2, 3, 2, 1],
    [0, 0, 2, 1, 3, 1, 2, 1],
    [0, 1, 2, 3, 2, 1, 0, 2],
]


def frekans(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def akor_notalari(kok, tur):
    ucluk = [0, 3, 7] if tur == "m" else [0, 4, 7]
    return [kok + a for a in ucluk] + [kok + 12]


def zarf(n, atak, birakma):
    e = np.ones(n)
    a = max(1, int(atak * ORNEK))
    e[:a] = np.linspace(0, 1, a)
    e *= np.exp(-np.arange(n) / (birakma * ORNEK))
    return e


def alcak_gecir(x, kesim):
    """Tek kutuplu alçak geçiren süzgeç (frekans alanında, hızlı)."""
    n = len(x)
    X = np.fft.rfft(x, 2 * n)
    f = np.fft.rfftfreq(2 * n, 1 / ORNEK)
    return np.fft.irfft(X / (1 + 1j * f / kesim), 2 * n)[:n]


def testere(f, n, faz=0.0):
    t = np.arange(n) / ORNEK
    return 2 * ((t * f + faz) % 1.0) - 1


def kare(f, n):
    t = np.arange(n) / ORNEK
    return np.sign(np.sin(2 * np.pi * f * t))


def ekle(hedef, ses, bas):
    if bas >= len(hedef):
        return
    son = min(len(hedef), bas + len(ses))
    hedef[bas:son] += ses[:son - bas]


def uret(sure, tohum):
    r = random.Random(tohum)
    tempo = r.choice([112, 116, 120, 124, 126, 128])
    kok = 45 + r.randrange(0, 10)            # A2 ... F#3 civarı
    dizi = r.choice(DIZILER)
    arpej = r.choice(ARPEJLER)
    lead_dalga = r.choice(["kare", "testere"])
    pad_kesim = r.choice([1400, 1800, 2400])
    hihat_16 = r.random() < 0.5
    gurultu = np.random.default_rng(r.randrange(1 << 30))

    vurus = 60.0 / tempo
    n = int(sure * ORNEK)
    davul = np.zeros(n)
    bas_ses = np.zeros(n)
    pad = np.zeros(n)
    lead = np.zeros(n)

    # Davullar
    kick_n = int(0.35 * ORNEK)
    tk = np.arange(kick_n) / ORNEK
    kick = np.sin(2 * np.pi * (50 * tk + 90 * (1 - np.exp(-tk * 30)) / 30)) * np.exp(-tk * 9)
    clap_n = int(0.18 * ORNEK)
    clap = gurultu.standard_normal(clap_n) * np.exp(-np.arange(clap_n) / (0.05 * ORNEK))
    clap = clap - alcak_gecir(clap, 900)
    hat_n = int(0.05 * ORNEK)
    hat = gurultu.standard_normal(hat_n)
    hat = (hat - alcak_gecir(hat, 6000)) * np.exp(-np.arange(hat_n) / (0.012 * ORNEK))

    vurus_sayisi = int(sure / vurus) + 1
    for b in range(vurus_sayisi):
        bas = int(b * vurus * ORNEK)
        ekle(davul, kick * 0.9, bas)
        if b % 2 == 1:
            ekle(davul, clap * 0.35, bas)
        bolum = 4 if hihat_16 else 2
        for k in range(bolum):
            if bolum == 2 and k == 0:
                continue
            ekle(davul, hat * (0.16 if k % 2 else 0.1), bas + int(k * vurus / bolum * ORNEK))

    # Akorlar: her akor 1 ölçü (4 vuruş)
    olcu = 4 * vurus
    olcu_sayisi = int(sure / olcu) + 1
    for o in range(olcu_sayisi):
        aralik, tur = dizi[o % len(dizi)]
        notalar = akor_notalari(kok + aralik, tur)
        bas = int(o * olcu * ORNEK)
        uzunluk = int(olcu * ORNEK)
        # Pad: iki hafif kaydırılmış testere dalga, yumuşak atak
        p = np.zeros(uzunluk)
        for nota in notalar[:3]:
            f = frekans(nota + 12)
            p += testere(f, uzunluk) + testere(f * 1.006, uzunluk, 0.3)
        p *= zarf(uzunluk, 0.08, 6.0) * 0.05
        ekle(pad, p, bas)
        # Bas: sekizlik, kök nota
        sekizlik = vurus / 2
        for s in range(8):
            bn = int(sekizlik * 0.9 * ORNEK)
            f = frekans(kok + aralik - 12 if s % 4 else kok + aralik - 12)
            ton = (testere(f, bn) * 0.6 + np.sin(2 * np.pi * f * np.arange(bn) / ORNEK)) * zarf(bn, 0.005, 0.12)
            ekle(bas_ses, ton * 0.22, bas + int(s * sekizlik * ORNEK))
        # Arpej: on altılık
        on_alti = vurus / 4
        for s in range(16):
            ln = int(on_alti * 1.5 * ORNEK)
            nota = notalar[arpej[s % len(arpej)] % len(notalar)] + 24
            f = frekans(nota)
            dalga = kare(f, ln) if lead_dalga == "kare" else testere(f, ln)
            ekle(lead, dalga * zarf(ln, 0.003, 0.09) * 0.05, bas + int(s * on_alti * ORNEK))

    pad = alcak_gecir(pad, pad_kesim)
    lead = alcak_gecir(lead, 3500)
    bas_ses = alcak_gecir(bas_ses, 700)

    karisim = davul * 0.8 + bas_ses + pad + lead
    # Stereo: arpej ve pad biraz sağa sola
    sol = karisim + lead * 0.3 - pad * 0.2
    sag = karisim - lead * 0.3 + pad * 0.2
    st = np.stack([sol, sag], axis=1)
    st /= max(1e-9, np.abs(st).max()) / 0.85
    # Giriş ve çıkışta yumuşak geçiş
    gir = int(0.6 * ORNEK)
    cik = int(1.5 * ORNEK)
    st[:gir] *= np.linspace(0, 1, gir)[:, None]
    st[-cik:] *= np.linspace(1, 0, cik)[:, None]
    return st, {"tempo": tempo, "kok": kok, "dizi": DIZILER.index(dizi)}


def yaz(yol, st):
    veri = (np.clip(st, -1, 1) * 32767).astype("<i2")
    with wave.open(yol, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(ORNEK)
        w.writeframes(veri.tobytes())


def main():
    if len(sys.argv) < 3:
        print("Kullanım: python3 araclar/muzik_uret.py <çıktı.wav> <süre_sn> [tohum]")
        sys.exit(1)
    st, bilgi = uret(float(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else None)
    yaz(sys.argv[1], st)
    print(f"Müzik hazır: {sys.argv[1]} (tempo {bilgi['tempo']})")


if __name__ == "__main__":
    main()
