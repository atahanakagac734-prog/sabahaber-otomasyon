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


# --- Haber tonuna uygun sakin müzik stilleri (Atahan'ın kuralı, 17 Aralık 2026: "aksiyon filmi değil, haber")
# "ritimli" eski davullu müzik (nadiren, hafif haberlerde); diğerleri davulsuz/sakin.
# ENERJI (Atahan, 20 Aralık 2026: "soundtrackların çok basitleşti, biraz daha ritmik ve heyecanlı olsun ama abartma"):
# 0 = eski sakin müzik, 1 = ölçülü ritim (yumuşak vuruş, sekizlik bas nabzı, hafif hi-hat/shaker, ölçü sonu yükseliş).
# Geri almak için sadece ENERJI = 0 yapmak yeter (tempolar da eski değerlere döner).
ENERJI = 1
_TEMPO_ESKI = {
    "piyano": [72, 76, 80, 84],
    "pad":    [60, 64, 68, 72],
    "nabiz":  [84, 88, 92, 96],
}
_TEMPO_YENI = {
    "piyano": [88, 92, 96, 100],
    "pad":    [80, 84, 88, 92],
    "nabiz":  [96, 100, 104, 108],
}
STILLER = {
    **(_TEMPO_YENI if ENERJI else _TEMPO_ESKI),   # piyano: arpej + pad, pad: geniş pad + çan, nabiz: kısık nabız + pad
    "ritimli": [112, 116, 120, 124, 126, 128],
}
STIL_AGIRLIK = [("piyano", 3), ("pad", 3), ("nabiz", 2), ("ritimli", 1)]


def stil_sec(tohum, istenen=None):
    """Tohumdan (stil, tempo) döndürür; bulten_ritim.py vuruş süresini buradan alır."""
    r = random.Random(f"stil-{tohum}")
    secilen = r.choice([a for a, w in STIL_AGIRLIK for _ in range(w)])   # istenen olsa da çekilir: tempo tutarlı kalır
    stil = istenen if istenen in STILLER else secilen
    if stil == "ritimli":
        return stil, random.Random(tohum).choice(STILLER["ritimli"])  # eski davranışla aynı tempo
    return stil, r.choice(STILLER[stil])


def _cal(f, n, parlak=1.0):
    """Piyano/çan benzeri tınlama: temel + yumuşak harmonikler, hızlı atak, uzun sönüm."""
    t = np.arange(n) / ORNEK
    s = np.sin(2 * np.pi * f * t) + 0.35 * parlak * np.sin(4 * np.pi * f * t) * np.exp(-t * 6) \
        + 0.12 * parlak * np.sin(6 * np.pi * f * t) * np.exp(-t * 9)
    return s * zarf(n, 0.004, 0.9)


def _kick():
    """Kısık, yuvarlak kick (eski ritimli stilden çok daha yumuşak)."""
    kn = int(0.28 * ORNEK)
    tk = np.arange(kn) / ORNEK
    return np.sin(2 * np.pi * (48 * tk + 70 * (1 - np.exp(-tk * 30)) / 30)) * np.exp(-tk * 12)


def _hat(r):
    hn = int(0.04 * ORNEK)
    g = np.random.default_rng(r.randrange(1 << 30)).standard_normal(hn)
    return (g - alcak_gecir(g, 6000)) * np.exp(-np.arange(hn) / (0.010 * ORNEK))


def uret_sakin(sure, tohum, stil, tempo):
    r = random.Random(f"sakin-{tohum}")
    kok = 45 + r.randrange(0, 10)
    dizi = r.choice(DIZILER)
    arpej = r.choice(ARPEJLER)
    vurus = 60.0 / tempo
    n = int(sure * ORNEK)
    pad = np.zeros(n)
    nota_k = np.zeros(n)
    bas_k = np.zeros(n)
    davul_k = np.zeros(n)
    olcu = 4 * vurus
    for o in range(int(sure / olcu) + 1):
        aralik, tur = dizi[o % len(dizi)]
        notalar = akor_notalari(kok + aralik, tur)
        bas = int(o * olcu * ORNEK)
        uz = int(olcu * ORNEK * 1.15)
        p = np.zeros(uz)
        for nota in notalar[:3]:
            f = frekans(nota + 12)
            p += np.sin(2 * np.pi * f * np.arange(uz) / ORNEK) + 0.5 * testere(f * 1.004, uz) * 0.3
        e = np.minimum(1, np.arange(uz) / (0.9 * ORNEK)) * np.minimum(1, (uz - np.arange(uz)) / (0.9 * ORNEK))
        ekle(pad, p * e * 0.05, bas)
        f_bas = frekans(kok + aralik - 12)
        bn = int(olcu * ORNEK * 0.95)
        if ENERJI:
            # Bas uzun tek nota yerine sekizlik nabız (vuruş başı güçlü, aradakiler hafif); yumuşak, sinüs + hafif harmonik
            sek = vurus / 2
            for s_ in range(8):
                ln = int(sek * 0.85 * ORNEK)
                oktav = 12 if s_ % 4 == 3 else 0   # her ölçüde bir kez oktav zıplaması: hareket ama telaş yok
                fb = frekans(kok + aralik - 12 + oktav)
                tb = np.arange(ln) / ORNEK
                ton = (np.sin(2 * np.pi * fb * tb) + 0.25 * np.sin(4 * np.pi * fb * tb)) * zarf(ln, 0.008, 0.22)
                ekle(bas_k, ton * (0.20 if s_ % 2 == 0 else 0.12), bas + int(s_ * sek * ORNEK))
        else:
            ekle(bas_k, np.sin(2 * np.pi * f_bas * np.arange(bn) / ORNEK) * zarf(bn, 0.05, 2.5) * 0.16, bas)
        if ENERJI:
            # Yumuşak vuruş: 1. ve 3. vuruşta kısık kick (4. ölçüde 4. vuruşa hafif ekstra), 2-4'te çok hafif shaker/hi-hat
            for b_ in range(4):
                if b_ % 2 == 0 and stil != "nabiz":
                    ekle(davul_k, _kick() * (0.55 if b_ == 0 else 0.4), bas + int(b_ * vurus * ORNEK))
                elif stil != "nabiz" or b_ == 3:
                    ekle(davul_k, _kick() * 0.18, bas + int((b_ + 0.0) * vurus * ORNEK))
                for k in range(2):
                    ekle(davul_k, _hat(r) * (0.07 if k == 0 else 0.12), bas + int((b_ + k * 0.5) * vurus * ORNEK))
            if o % 4 == 3:   # 4 ölçüde bir ölçü sonu: kısa yükselen filtreli gürültü, merak/heyecan için
                yk = int(vurus * 2 * ORNEK)
                yn = np.random.default_rng(o).standard_normal(yk)
                yn = (yn - alcak_gecir(yn, 1800)) * np.linspace(0, 1, yk) ** 2
                ekle(davul_k, yn * 0.07, bas + int(2 * vurus * ORNEK))
        if stil == "piyano":
            adim = vurus / 2
            for s_ in range(8):
                if r.random() < 0.12:
                    continue  # bazı notalar atlanır: mekanik durmasın
                nota = notalar[arpej[s_ % len(arpej)] % len(notalar)] + 12
                ln = int(adim * 3 * ORNEK)
                ekle(nota_k, _cal(frekans(nota), ln) * 0.10, bas + int(s_ * adim * ORNEK))
        elif stil == "pad":
            for _ in range(2):
                nota = notalar[r.randrange(0, 4)] + 24
                ln = int(2.2 * ORNEK)
                ekle(nota_k, _cal(frekans(nota), ln, 1.4) * 0.07, bas + int(r.uniform(0.3, 3.0) * vurus * ORNEK))
        elif stil == "nabiz":
            for b in range(4):
                if b % 2 == 0:
                    kn = int(0.3 * ORNEK)
                    tk = np.arange(kn) / ORNEK
                    atim = np.sin(2 * np.pi * (46 * tk + 40 * (1 - np.exp(-tk * 25)) / 25)) * np.exp(-tk * 11)
                    ekle(nota_k, atim * (0.32 if b == 0 else 0.2), bas + int(b * vurus * ORNEK))
            nota = notalar[r.randrange(1, 4)] + 24
            ekle(nota_k, _cal(frekans(nota), int(2 * ORNEK)) * 0.06, bas + int(r.choice([1, 3]) * vurus * ORNEK))
    pad = alcak_gecir(pad, 1500)
    bas_k = alcak_gecir(bas_k, 500)
    nota_k = alcak_gecir(nota_k, 4200)
    davul_k = alcak_gecir(davul_k, 5000)
    karisim = pad + bas_k + nota_k + davul_k * 0.5
    sol = karisim + nota_k * 0.25
    sag = karisim - nota_k * 0.25
    st = np.stack([sol, sag], axis=1)
    if ENERJI:   # vuruş tepeleri genel sesi bastırmasın: yumuşak sınırlama, sonra normalleştirme
        st = np.tanh(st / (4.0 * max(1e-9, np.sqrt((st ** 2).mean()))))
    st /= max(1e-9, np.abs(st).max()) / 0.8
    gir, cik = int(1.0 * ORNEK), int(1.8 * ORNEK)
    st[:gir] *= np.linspace(0, 1, gir)[:, None]
    st[-cik:] *= np.linspace(1, 0, cik)[:, None]
    return st, {"tempo": tempo, "kok": kok, "dizi": DIZILER.index(dizi), "stil": stil}


def sessizlik_uygula(st, araliklar, gecis=0.18):
    """Müziği verilen (bas_sn, bit_sn) aralıklarında yumuşakça susturur (heyecan için kısa sessizlik)."""
    n = st.shape[0]
    g = np.ones(n)
    k = int(gecis * ORNEK)
    for bas, bit in araliklar:
        b, e = int(bas * ORNEK), int(bit * ORNEK)
        if b >= n or e <= b:
            continue
        g[max(0, b - k):b] = np.minimum(g[max(0, b - k):b], np.linspace(1, 0, b - max(0, b - k)))
        g[b:min(n, e)] = 0
    return st * g[:, None]


def uret(sure, tohum, stil=None, sessizlik=()):
    """stil verilmezse eski davullu müzik (elle haber ve yedek akış için). stil: bkz. STILLER."""
    if stil and stil != "ritimli":
        _, tempo = stil_sec(tohum, stil)
        st, bilgi = uret_sakin(sure, tohum, stil, tempo)
    else:
        st, bilgi = _uret_ritimli(sure, tohum)
    if sessizlik:
        st = sessizlik_uygula(st, sessizlik)
    return st, bilgi


def _uret_ritimli(sure, tohum):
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
