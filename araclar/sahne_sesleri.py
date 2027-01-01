#!/usr/bin/env python3
"""
sahne_sesleri.py - Animasyon sahneleri için kodla sentezlenmiş ses efektleri (telifsiz, kredi harcamaz).

Atahan'ın kuralı (15 Aralık 2026): "Sesi olmayan hareketin ağırlığı yoktur." Her önemli hareketin kendi sesi olur.
Hepsi numpy ile üretilir; kimseye ait değildir. bulten_ritim.py bu sesleri sahnelerin ses olaylarına göre karıştırır.

Her ses: fonksiyon(rng, sure) -> float32 dizi (-1..1 civarı, mono, ORNEK Hz). SURELI olanlar süreyi alır.

Ses adları:
  tink       madeni para yere düşüp sekme
  kagit      banknotun hışırtısı
  motor      yarış arabası geçişi (Doppler: ses yaklaşırken yükselir, geçince düşer)
  jet        uçak geçişi (gürültü + ince ton)
  adim       yumuşak ayak sesi
  kapi       kapının kapanması (gümleme + tık)
  damga      damga basma (ağır vuruş + kısa gürültü)
  ruzgar     rüzgar (süpürülen gürültü, yavaş dalgalanma)       [süreli]
  yagmur     yağmur (yüksek frekanslı gürültü + damlalar)       [süreli]
  sek        top sekmesi
  sut        topa vuruş
  file       file hışırtısı / potadan geçiş (swish)
  ping       bildirim sesi (iki ton)
  pop        yumuşak balon sesi
  bip        uyarı bip'i
  korna      tren kornası
  tikirti    tren ritmi (raylarda tıkırtı)                      [süreli]
  gurleme    roket gürültüsü (alçak, yükselen)                  [süreli]
  alkis      alkış / kalabalık                                  [süreli]
  pat        konfeti patlaması
  cizik      çizgi çizme (kısa süpürme)
  yukari     yükselen kısa ton (zam oku, artış)
  asagi      alçalan kısa ton (düşüş)
  kasa       yazar kasa "çiling" (para kazanma, maaş, fiyat)
  tiktak     saat tik-tak'ı                                     [süreli]
  zil        tek vuruşluk metal zil (okul, ring, karar anı)
  deklansor  fotoğraf makinesi deklanşörü (flaş)
  citirti    ateş çıtırtısı                                     [süreli]
  dalga      su / dalga hışırtısı                                [süreli]
  vizilti    elektrik vızıltısı, uğultu                          [süreli]
  sonme      elektriğin kesilmesi (alçalan uğultu + tık)
  fisek      havai fişek: yükselen ıslık + patlama
  servo      robot motoru (kısa vızz)
  gumbur     derinden gelen gümbürtü (deprem, sismograf)          [süreli]
  flap       döner rakam panosu (tabela) tıkırtısı
  kalem      kalemle yazma / imza
  duduk      hakem düdüğü (kısa, titreşimli)
  jet_motoru  sürekli jet motoru (gürleme + hava + fan)           [süreli]
  ucak_gecisi uçak yanından geçer, en yakın an ortada (Doppler)   [süreli]
  art_yakici  art yakıcının ateşlenmesi                           [süreli]
  fuze        füze ateşleme ve uzaklaşma                          [süreli]
  patlama     büyük patlama (ölüm ya da yaralanma haberinde kullanılmaz) [süreli]
"""
import math

import numpy as np

import muzik_uret

SR = muzik_uret.ORNEK


def _t(n):
    return np.arange(n) / SR


def _gur(rng, n):
    return rng.standard_normal(n)


def _yuksek(x, kesim):
    return x - muzik_uret.alcak_gecir(x, kesim)


def _bant(x, alt, ust):
    return muzik_uret.alcak_gecir(_yuksek(x, alt), ust)


def tink(rng, sure=0.3):
    n = int(sure * SR)
    t = _t(n)
    f0 = rng.uniform(2800, 3600)
    s = (np.sin(2 * np.pi * f0 * t) * 0.5 + np.sin(2 * np.pi * f0 * 1.51 * t) * 0.3 +
         np.sin(2 * np.pi * f0 * 2.3 * t) * 0.15)
    return s * np.exp(-t * 22) * 0.4


def kagit(rng, sure=0.18):
    n = int(sure * SR)
    t = _t(n)
    return _bant(_gur(rng, n), 1500, 7000) * np.exp(-t * 18) * 0.25


def motor(rng, sure=1.2):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    # Doppler: ton yaklaşırken yüksek, uzaklaşırken alçak
    f = 260 * (1.45 - 0.9 * (1 / (1 + np.exp(-10 * (t - 0.5)))))
    faz = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(faz) + 0.5 * np.sin(2 * faz) + 0.3 * np.sin(3 * faz) +
         0.25 * np.sign(np.sin(faz * 0.5)) * 0.3)
    s += _bant(_gur(rng, n), 800, 3500) * 0.25
    zarf = np.sin(np.pi * t) ** 1.5
    return muzik_uret.alcak_gecir(s, 2600) * zarf * 0.42


def jet(rng, sure=2.4):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    g = _bant(_gur(rng, n), 300, 4500)
    ton = np.sin(2 * np.pi * np.cumsum(500 + 900 * np.sin(np.pi * t)) / SR) * 0.08
    return (g * 0.55 + ton) * np.sin(np.pi * t) ** 2 * 0.5


def adim(rng, sure=0.12):
    n = int(sure * SR)
    t = _t(n)
    return (np.sin(2 * np.pi * (110 - 40 * t * 8) * t) * 0.6 + _bant(_gur(rng, n), 200, 1200) * 0.35) * \
        np.exp(-t * 38) * 0.5


def kapi(rng, sure=0.5):
    n = int(sure * SR)
    t = _t(n)
    gum = np.sin(2 * np.pi * (85 - 35 * np.minimum(t * 6, 1)) * t) * np.exp(-t * 9)
    tik_ = _bant(_gur(rng, n), 800, 5000) * np.exp(-t * 80) * 0.4
    return (gum * 0.9 + tik_) * 0.7


def damga(rng, sure=0.55):
    n = int(sure * SR)
    t = _t(n)
    alt = np.sin(2 * np.pi * (60 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 7)
    g = _bant(_gur(rng, n), 400, 4000) * np.exp(-t * 45)
    return (alt * 0.95 + g * 0.45) * 0.75


def ruzgar(rng, sure=3.0):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    g = _bant(_gur(rng, n), 150, 2500)
    lfo = 0.65 + 0.35 * np.sin(2 * np.pi * 0.35 * t + rng.uniform(0, 6)) * np.sin(2 * np.pi * 0.13 * t + 1)
    gir = np.minimum(1, t / 0.5) * np.minimum(1, (sure - t) / 0.5)
    return g * lfo * gir * 0.45


def yagmur(rng, sure=3.0):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    g = _bant(_gur(rng, n), 2500, 9000) * 0.3
    damla = np.zeros(n)
    for _ in range(int(sure * 40)):
        i = rng.integers(0, n - 300)
        k = np.arange(300) / SR
        damla[i:i + 300] += np.sin(2 * np.pi * rng.uniform(1500, 3500) * k) * np.exp(-k * 120) * 0.18
    gir = np.minimum(1, t / 0.4) * np.minimum(1, (sure - t) / 0.4)
    return (g + damla) * gir * 0.6


def sek(rng, sure=0.18):
    n = int(sure * SR)
    t = _t(n)
    return np.sin(2 * np.pi * (200 - 700 * t) * t) * np.exp(-t * 28) * 0.7


def sut(rng, sure=0.2):
    n = int(sure * SR)
    t = _t(n)
    return (np.sin(2 * np.pi * (140 - 300 * t) * t) * 0.8 + _bant(_gur(rng, n), 500, 3000) * 0.4) * \
        np.exp(-t * 26) * 0.65


def file(rng, sure=0.35):
    n = int(sure * SR)
    t = _t(n)
    return _bant(_gur(rng, n), 1800, 8000) * np.sin(np.pi * np.minimum(1, t / sure)) ** 2 * 0.35


def ping(rng, sure=0.5):
    n = int(sure * SR)
    t = _t(n)
    a = np.sin(2 * np.pi * 880 * t) * np.exp(-t * 11)
    b = np.sin(2 * np.pi * 1320 * np.maximum(t - 0.09, 0)) * np.exp(-np.maximum(t - 0.09, 0) * 9) * (t > 0.09)
    return (a * 0.5 + b * 0.45) * 0.5


def pop(rng, sure=0.12):
    n = int(sure * SR)
    t = _t(n)
    return np.sin(2 * np.pi * (420 + 900 * t) * t) * np.exp(-t * 38) * 0.5


def bip(rng, sure=0.1):
    n = int(sure * SR)
    t = _t(n)
    return np.sin(2 * np.pi * 1000 * t) * np.minimum(1, t * 200) * np.minimum(1, (sure - t) * 200) * 0.3


def korna(rng, sure=0.9):
    n = int(sure * SR)
    t = _t(n)
    s = sum(np.sign(np.sin(2 * np.pi * f * t)) * 0.2 + np.sin(2 * np.pi * f * t) * 0.5 for f in (311, 392))
    zarf = np.minimum(1, t / 0.05) * np.minimum(1, (sure - t) / 0.2)
    return muzik_uret.alcak_gecir(s, 1500) * zarf * 0.4


def tikirti(rng, sure=3.0):
    n = int(sure * SR)
    out = np.zeros(n)
    adim_ = int(SR * 0.14)
    for i, bas in enumerate(range(0, n - 2000, adim_)):
        k = np.arange(1400) / SR
        sert = 1.0 if i % 4 in (0, 2) else 0.6
        out[bas:bas + 1400] += (_bant(_gur(rng, 1400), 300, 3000) * np.exp(-k * 70) * 0.5 +
                                np.sin(2 * np.pi * 95 * k) * np.exp(-k * 50) * 0.5) * sert
    t = np.linspace(0, 1, n)
    return out * np.sin(np.pi * t) ** 0.8 * 0.5


def gurleme(rng, sure=3.0):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    ham = _gur(rng, n)   # kesim frekansı zamanla yükselir: alçak ve yüksek süzülmüş iki sesi karıştır
    g = muzik_uret.alcak_gecir(ham, 450) * (1 - t) + muzik_uret.alcak_gecir(ham, 1350) * t
    alt = np.sin(2 * np.pi * np.cumsum(50 + 40 * t) / SR) * 0.4
    return (g * 1.1 + alt) * np.minimum(1, t * 6) * (0.4 + 0.6 * t) * np.minimum(1, (1 - t) * 8 + 0.2) * 0.6


def alkis(rng, sure=2.0):
    n = int(sure * SR)
    out = np.zeros(n)
    t = np.linspace(0, 1, n)
    for _ in range(int(sure * 160)):
        i = rng.integers(0, n - 900)
        k = np.arange(900) / SR
        out[i:i + 900] += _bant(_gur(rng, 900), 1200, 5000) * np.exp(-k * 160) * rng.uniform(0.2, 0.6)
    zarf = np.minimum(1, t * 8) * np.minimum(1, (1 - t) * 4)
    return out * zarf * 0.55


def pat(rng, sure=0.14):
    n = int(sure * SR)
    t = _t(n)
    return (_bant(_gur(rng, n), 600, 6000) * np.exp(-t * 50) * 0.5 + np.sin(2 * np.pi * 260 * t) * np.exp(-t * 60) * 0.3)


def cizik(rng, sure=0.3):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    return _bant(_gur(rng, n), 900, 6000) * np.sin(np.pi * t) * 0.28


def yukari(rng, sure=0.45):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    f = 400 * (1 + 2.2 * t ** 1.5)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t) ** 0.7 * 0.35


def asagi(rng, sure=0.5):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    f = 900 * (1 - 0.65 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t) ** 0.7 * 0.35


def kasa(rng, sure=0.7):
    n = int(sure * SR)
    t = _t(n)
    tik_ = _bant(_gur(rng, n), 1500, 6000) * np.exp(-t * 90) * 0.4
    s = np.zeros(n)
    for k, f0 in enumerate((2093, 2637, 3136)):
        d = np.maximum(t - 0.07 - k * 0.035, 0)
        s += np.sin(2 * np.pi * f0 * d) * np.exp(-d * 7) * (d > 0) * 0.28
    return (tik_ + s) * 0.6


def tiktak(rng, sure=2.0):
    n = int(sure * SR)
    out = np.zeros(n)
    adim_ = int(SR * 0.5)
    for i, bas in enumerate(range(0, n - 1200, adim_)):
        k = np.arange(1200) / SR
        f0 = 2400 if i % 2 == 0 else 1900
        out[bas:bas + 1200] += (np.sin(2 * np.pi * f0 * k) * 0.5 + _bant(_gur(rng, 1200), 2000, 7000) * 0.4) * \
            np.exp(-k * 160)
    return out * 0.45


def zil(rng, sure=1.2):
    n = int(sure * SR)
    t = _t(n)
    s = sum(np.sin(2 * np.pi * f * t) * a * np.exp(-t * d) for f, a, d in
            ((880, 0.5, 3.0), (1760 * 1.01, 0.25, 4.5), (2640 * 1.02, 0.15, 6.0), (3520 * 0.99, 0.08, 8.0)))
    return s * np.minimum(1, t * 400) * 0.4


def deklansor(rng, sure=0.16):
    n = int(sure * SR)
    t = _t(n)
    a = _bant(_gur(rng, n), 1200, 7000) * np.exp(-t * 120)
    d = np.maximum(t - 0.07, 0)
    b = _bant(_gur(rng, n), 900, 5000) * np.exp(-d * 140) * (t > 0.07)
    return (a * 0.5 + b * 0.4) * 0.6


def citirti(rng, sure=3.0):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    out = _bant(_gur(rng, n), 100, 900) * 0.18
    for _ in range(int(sure * 30)):
        i = rng.integers(0, n - 500)
        k = np.arange(500) / SR
        out[i:i + 500] += _bant(_gur(rng, 500), 1500, 7000) * np.exp(-k * 300) * rng.uniform(0.2, 0.8)
    gir = np.minimum(1, t / 0.4) * np.minimum(1, (sure - t) / 0.4)
    return out * gir * 0.5


def dalga(rng, sure=3.0):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    g = _bant(_gur(rng, n), 200, 3000)
    lfo = 0.45 + 0.55 * np.sin(2 * np.pi * 0.4 * t) ** 2
    gir = np.minimum(1, t / 0.5) * np.minimum(1, (sure - t) / 0.5)
    return g * lfo * gir * 0.4


def vizilti(rng, sure=2.0):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    s = np.sin(2 * np.pi * 100 * t) * 0.5 + np.sin(2 * np.pi * 200 * t) * 0.25 + np.sin(2 * np.pi * 300 * t) * 0.12
    s += _bant(_gur(rng, n), 2000, 6000) * 0.05
    gir = np.minimum(1, t / 0.3) * np.minimum(1, (sure - t) / 0.3)
    return s * gir * 0.22


def sonme(rng, sure=0.8):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    f = 100 * (1 - 0.7 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - t) ** 2 * 0.4
    tik_ = _bant(_gur(rng, n), 1000, 6000) * np.exp(-np.arange(n) / SR * 90) * 0.5
    return (s + tik_) * 0.6


def fisek(rng, sure=1.3):
    n = int(sure * SR)
    t = _t(n)
    yuk = 0.65
    ust = t < yuk
    f = 900 + 1500 * (t / yuk)
    isl = np.sin(2 * np.pi * np.cumsum(f) / SR) * ust * np.minimum(1, t / 0.1) * 0.18
    d = np.maximum(t - yuk, 0)
    bum = (np.sin(2 * np.pi * 70 * d) * np.exp(-d * 7) * 0.7 +
           _bant(_gur(rng, n), 300, 6000) * np.exp(-d * 5) * 0.45) * (t >= yuk)
    return (isl + bum) * 0.6


def servo(rng, sure=0.35):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    f = 300 + 500 * np.sin(np.pi * t)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 + np.sin(2 * np.pi * np.cumsum(f * 2) / SR) * 0.2
    return muzik_uret.alcak_gecir(s, 2500) * np.sin(np.pi * t) * 0.35


def gumbur(rng, sure=2.0):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    g = muzik_uret.alcak_gecir(_gur(rng, n), 120)
    g = g / (np.abs(g).max() + 1e-9)
    alt = np.sin(2 * np.pi * 38 * np.arange(n) / SR) * 0.4
    zarf = np.minimum(1, t * 4) * np.minimum(1, (1 - t) * 3)
    return (g * 0.8 + alt) * zarf * (0.7 + 0.3 * np.sin(2 * np.pi * 7 * t * sure)) * 0.6


def flap(rng, sure=0.25):
    n = int(sure * SR)
    out = np.zeros(n)
    for k in range(4):
        bas = int(k * 0.05 * SR)
        m = min(600, n - bas)
        kk = np.arange(m) / SR
        out[bas:bas + m] += _bant(_gur(rng, m), 1500, 7000) * np.exp(-kk * 250) * 0.5
    return out * 0.6


def kalem(rng, sure=0.6):
    n = int(sure * SR)
    t = np.linspace(0, sure, n)
    g = _bant(_gur(rng, n), 2500, 8000)
    lfo = 0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * t))
    return g * lfo * np.sin(np.pi * t / sure) * 0.25



def duduk(rng, sure=0.6):
    n = int(sure * SR)
    t = _t(n)
    f = 2900 + 180 * np.sign(np.sin(2 * np.pi * 34 * t))   # topun içindeki bilye: hızlı titreşim
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + _bant(_gur(rng, n), 2500, 5000) * 0.15
    zarf = np.minimum(1, t / 0.02) * np.minimum(1, (sure - t) / 0.08)
    return s * zarf * 0.22


# ---------- uçak sesleri (Atahan, 1 Ocak 2027: "videoda uçak sesi yok ses efektlerini kullan") ----------
def _sekil(x, noktalar):
    """Spektrumu (Hz, kazanç) noktalarına göre biçimler (FFT)."""
    f = np.fft.rfftfreq(len(x), 1 / SR)
    hz, k = zip(*noktalar)
    y = np.fft.irfft(np.fft.rfft(x) * np.interp(f, hz, k), len(x))
    return y / (np.abs(y).max() or 1)


def _jet_govde(rng, n):
    gurleme_ = _sekil(_gur(rng, n), [(0, 0), (35, 1), (180, .8), (600, .12), (1500, 0)])
    hava = _sekil(_gur(rng, n), [(0, 0), (200, .1), (600, 1), (2500, .5), (7000, .1), (12000, 0)])
    cit = _sekil(_gur(rng, n) * (rng.random(n) > .992), [(0, 0), (800, 1), (5000, .6), (9000, 0)])
    salin = 1 + .18 * _sekil(_gur(rng, n), [(0, 1), (9, 1), (14, 0)])
    return (gurleme_ * .8 + hava * .45 + cit * .18) * salin


def _fan(f, n):
    faz = 2 * np.pi * np.cumsum(np.broadcast_to(f, n)) / SR
    return np.sin(faz) * .6 + np.sin(faz * 1.51) * .25 + np.sin(faz * 2.02) * .15


def _uclar(n, giris, cikis):
    t = _t(n)
    return np.clip(t / giris, 0, 1) * np.clip((t[-1] - t) / cikis, 0, 1)


def jet_motoru(rng, sure=4.0):
    n = int(sure * SR)
    return (_jet_govde(rng, n) + _fan(2300, n) * .05) * _uclar(n, .25, .35) * .42


def ucak_gecisi(rng, sure=2.4):
    """Yanından geçiş; en yakın an sürenin ortası (Doppler: ton düşer)."""
    n = int(sure * SR)
    d = _t(n) - sure / 2
    yakin = 1 / np.sqrt(1 + (d / (sure * .11)) ** 2)
    kayma = 1 - .28 * d / np.sqrt(d ** 2 + (sure * .09) ** 2)
    g = _jet_govde(rng, n)
    uzak = _sekil(g, [(0, 0), (40, 1), (300, .7), (900, .05), (2000, 0)])
    s = g * yakin ** 2 + uzak * (1 - yakin) * .5
    return (s * (.35 + .65 * yakin) + _fan(1900 * kayma, n) * .1 * yakin ** 2) * _uclar(n, .15, .3) * .6


def art_yakici(rng, sure=3.0):
    n = int(sure * SR)
    t = _t(n)
    vurus = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 2.5) + 35) / SR) * np.exp(-t * 4)
    s = np.tanh(_jet_govde(rng, n) * (1.2 + 1.3 * np.clip(t / .35, 0, 1)))
    return (s * np.clip(t / .18, 0, 1) + vurus * .8) * _uclar(n, .01, .4) * .45


def fuze(rng, sure=2.0):
    """Füze ateşleme: kısa patlayıcı başlangıç, uzaklaşan tıslama."""
    n = int(sure * SR)
    t = _t(n)
    tislama = _sekil(_gur(rng, n), [(0, 0), (500, .3), (1800, 1), (6000, .6), (11000, 0)])
    zarf = np.clip(t / .04, 0, 1) * np.exp(-t * 1.6)
    dip = _sekil(_gur(rng, n), [(0, 0), (40, 1), (250, .5), (700, 0)])
    return (tislama * zarf + dip * np.exp(-t * 2.2) * .8 + _fan(900 - 250 * t / sure, n) * .08 * zarf) * _uclar(n, .005, .25) * .55


def patlama(rng, sure=2.4):
    n = int(sure * SR)
    t = _t(n)
    vurus = _sekil(_gur(rng, n), [(0, 0), (30, 1), (900, .6), (4000, .1), (8000, 0)]) * np.exp(-t * 9)
    alt = np.sin(2 * np.pi * np.cumsum(25 + 40 * np.exp(-t * 3)) / SR) * np.exp(-t * 2.4)
    govde = _sekil(_gur(rng, n), [(0, 0), (25, 1), (150, .6), (500, 0)]) * np.exp(-t * 1.9)
    return np.tanh((vurus + alt + govde * .8) * 1.8) * _uclar(n, .003, .4) * .6


# ---------- uçak gemisi sesleri (1 Ocak 2027) ----------
def teker_ciglik(rng, sure=0.45):
    """Tekerleğin güverteye vurması: kısa lastik cıyaklaması."""
    n = int(sure * SR)
    t = _t(n)
    f = 1250 - 420 * t / sure + 60 * _sekil(_gur(rng, n), [(0, 1), (40, 1), (60, 0)])
    faz = 2 * np.pi * np.cumsum(f) / SR
    ton = np.sin(faz) * .5 + np.sin(faz * 2.03) * .3 + np.sin(faz * 3.01) * .15
    surt = _sekil(_gur(rng, n), [(0, 0), (700, .4), (1800, 1), (5000, .4), (9000, 0)])
    return (ton * (.6 + .4 * surt) + surt * .7) * np.exp(-t * 6) * _uclar(n, .006, .1) * .4


def halat(rng, sure=1.2):
    """Çelik halatın gerilmesi: metal çınlama yükselir, sonda gıcırdayıp durur."""
    n = int(sure * SR)
    t = _t(n)
    u = t / sure
    f = 85 + 190 * (1 - (1 - u) ** 2.2)
    faz = 2 * np.pi * np.cumsum(f) / SR
    tel = sum(np.sin(faz * k * (1 + .0009 * k * k)) / k ** .9 for k in range(1, 9))
    surt = _sekil(_gur(rng, n), [(0, 0), (900, .3), (2600, 1), (6000, .4), (10000, 0)])
    cin = sum(np.sin(2 * np.pi * h * t) * np.exp(-t * d) for h, d in ((1370, 9), (2210, 12), (3480, 16)))
    return (np.tanh(tel * .8) * .45 * (.5 + .5 * u) + surt * .45 * (1 - u) + cin * .25) * _uclar(n, .004, .3) * .5


def deniz(rng, sure=4.0):
    """Açık deniz: pruvada köpüren su ve alçak uğultu."""
    n = int(sure * SR)
    t = _t(n)
    kopuk = _sekil(_gur(rng, n), [(0, 0), (250, .5), (900, 1), (3500, .45), (9000, 0)])
    ugul = _sekil(_gur(rng, n), [(0, 0), (40, 1), (160, .6), (420, 0)])
    salin = .6 + .4 * np.sin(2 * np.pi * .42 * t + rng.random() * 6) ** 2
    return (kopuk * salin * .6 + ugul * .6) * _uclar(n, .2, .3) * .4


# ad -> (fonksiyon, süreli_mi)
SESLER = {
    "tink": (tink, False), "kagit": (kagit, False), "motor": (motor, True), "jet": (jet, True),
    "adim": (adim, False), "kapi": (kapi, False), "damga": (damga, False), "ruzgar": (ruzgar, True),
    "yagmur": (yagmur, True), "sek": (sek, False), "sut": (sut, False), "file": (file, False),
    "ping": (ping, False), "pop": (pop, False), "bip": (bip, False), "korna": (korna, False),
    "tikirti": (tikirti, True), "gurleme": (gurleme, True), "alkis": (alkis, True), "pat": (pat, False),
    "cizik": (cizik, False), "yukari": (yukari, False), "asagi": (asagi, False),
    "kasa": (kasa, False), "tiktak": (tiktak, True), "zil": (zil, False), "deklansor": (deklansor, False),
    "citirti": (citirti, True), "dalga": (dalga, True), "vizilti": (vizilti, True), "sonme": (sonme, False),
    "fisek": (fisek, False), "servo": (servo, False), "gumbur": (gumbur, True), "flap": (flap, False),
    "kalem": (kalem, False), "duduk": (duduk, False),
    "jet_motoru": (jet_motoru, True), "ucak_gecisi": (ucak_gecisi, True), "art_yakici": (art_yakici, True),
    "fuze": (fuze, True), "patlama": (patlama, True),
    "teker_ciglik": (teker_ciglik, True), "halat": (halat, True), "deniz": (deniz, True),
}


def uret(ad, rng, sure=None):
    """Bir ses efekti üretir. Süreli seslerde sure verilirse o uzunlukta olur."""
    f, sureli = SESLER[ad]
    s = f(rng, sure) if (sureli and sure) else f(rng)
    return np.asarray(s, dtype=np.float64)
