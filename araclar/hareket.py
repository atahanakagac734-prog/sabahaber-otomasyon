#!/usr/bin/env python3
"""
hareket.py - Animasyon yönetimi ilkeleri için ortak yardımcılar (Atahan'ın kuralı, 15 Aralık 2026).

Videodaki fikir: "Claude'a 'animasyon yap' dersen 1000 şeyi tahmin eder ve her seferinde en güvenli seçimi
yapar; ucuz görünen şey budur. Fark yönetmenliktir: hareket, ışık, kamera ve ses kodlamadan ÖNCE kararlaştırılır."
Bu dosya o kararları koda döker. Hepsi Python + numpy ile, kredi harcamadan.

1. HAREKET (Disney'in 1981 ilkeleri)
   - Hiçbir şey sabit hızda gitmez: başlarken yavaşlar, bitirirken yavaşlar (ease in / ease out).
   - Zıplamadan önce hafifçe geri çekilir (hazırlık, anticipation).
   - Gövde durduktan sonra parçalar bir süre daha hareket eder (takip, follow-through): kol, tabela, file, anten.
2. IŞIK: ekranda gözün gideceği TEK bir en parlak nokta (odak) olur; her yer eşit aydınlatılmaz
   (kenarlar kısılır, odakta sıcak bir ışık havuzu olur). Odak ana nesneyi izler.
3. KAMERA: yavaş ve yumuşak bir ilerleme (dolly in); vuruşa göre zıplayan zoom yok.
4. SES: her önemli hareketin kodla sentezlenmiş (telifsiz) bir sesi vardır (araclar/sahne_sesleri.py).

Kullanım: sahne dosyaları `from sahneler import ease_in_out, hazirlik, takip, ...` ile alır.
"""
import math

import numpy as np


def sinirla(x, lo=0.0, hi=1.0):
    return max(lo, min(hi, x))


def ease_out(x):
    """Hızlı başlar, yumuşak durur (kübik)."""
    x = sinirla(x)
    return 1 - (1 - x) ** 3


def ease_in(x):
    """Yavaş başlar, hızlanır (kübik)."""
    x = sinirla(x)
    return x ** 3


def ease_in_out(x):
    """Yavaş başlar, ortada hızlanır, yavaş biter (smootherstep)."""
    x = sinirla(x)
    return x * x * x * (x * (x * 6 - 15) + 10)


def asma(x, miktar=1.0):
    """Hedefi biraz aşıp geri yerine oturur (back-out). miktar 1.0 ≈ %10 aşım."""
    x = sinirla(x)
    c1 = 1.70158 * miktar
    c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def hazirlik(x, geri=0.08, asma_miktari=0.7, hazirlik_orani=0.22):
    """Hazırlık + hareket + aşım: önce hafifçe GERİ gider (negatif), sonra hızlanıp hedefi biraz aşar, yerine oturur.
    0..1 girer; çıkış -geri ile 1+aşım arasındadır. Zıplamadan, fırlamadan, yürümeye başlamadan önce kullanılır."""
    x = sinirla(x)
    a = hazirlik_orani
    if x < a:
        return -geri * ease_in_out(x / a)
    p = (x - a) / (1 - a)
    return -geri + (1 + geri) * asma(p, asma_miktari)


def takip(t, t0, genlik=1.0, sonum=4.0, frekans=2.5):
    """Takip hareketi (follow-through): gövde t0 anında durduktan sonra parça sönümlenerek sallanmaya devam eder.
    t0'dan önce 0 döner. Kol, tabela, anten, file gibi parçalar için."""
    if t <= t0:
        return 0.0
    d = t - t0
    return genlik * math.exp(-sonum * d) * math.sin(2 * math.pi * frekans * d)


def yay(t, t0, sertlik=14.0, sonum=5.0):
    """0'dan 1'e sönümlü yay (spring): t0'da başlar, hedefi aşıp titreyerek yerine oturur."""
    if t <= t0:
        return 0.0
    d = t - t0
    w = math.sqrt(max(sertlik, 0.1))
    return 1 - math.exp(-sonum * d) * (math.cos(w * d) + (sonum / w) * math.sin(w * d))


def sicrama(t, periyot, yukseklik=1.0):
    """Zıplayan nesnenin yüksekliği: yerçekimi parabolü, her inişte hafif ezilip hazırlanır. 0..yukseklik."""
    f = (t % periyot) / periyot
    return yukseklik * 4 * f * (1 - f)


# ---------------------------------------------------------------- ışık
_maske_onbellek = {}


def odak_maskesi(w, h, fx, fy, yaricap=0.62, en_koyu=0.52):
    """Odak noktasında 1.0, kenarlara doğru en_koyu'ya inen yumuşak çarpan maskesi (h, w) float32."""
    anahtar = (w, h, int(fx), int(fy), round(yaricap, 2), round(en_koyu, 2))
    m = _maske_onbellek.get(anahtar)
    if m is None:
        if len(_maske_onbellek) > 64:
            _maske_onbellek.clear()
        y, x = np.mgrid[0:h, 0:w].astype(np.float32)
        rx, ry = w * yaricap, h * yaricap * 1.15
        d = np.sqrt(((x - fx) / rx) ** 2 + ((y - fy) / ry) ** 2)
        g = np.clip(1 - d, 0, 1)
        g = g * g * (3 - 2 * g)  # yumuşak geçiş
        m = (en_koyu + (1 - en_koyu) * g).astype(np.float32)
        _maske_onbellek[anahtar] = m
    return m


def isik_havuzu(w, h, fx, fy, renk=(255, 196, 120), guc=0.55, yaricap=0.42):
    """Odağın ARKASINA konacak sıcak ışık havuzu: (h, w, 4) uint8 RGBA, ortası en parlak."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((x - fx) / (w * yaricap)) ** 2 + ((y - fy) / (h * yaricap * 1.2)) ** 2)
    g = np.clip(1 - d, 0, 1) ** 2
    out = np.zeros((h, w, 4), np.uint8)
    out[..., 0], out[..., 1], out[..., 2] = renk
    out[..., 3] = (g * 255 * guc).astype(np.uint8)
    return out


def kamera_olcegi(ilerleme, toplam=0.05):
    """Yavaş ve yumuşak ilerleme (dolly in): 1.0 -> 1.0+toplam, ease in-out. Vuruşa göre zıplamaz."""
    return 1.0 + toplam * ease_in_out(ilerleme)
