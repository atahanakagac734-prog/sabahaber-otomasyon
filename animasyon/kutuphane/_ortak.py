"""Kütüphane sahnelerinin ortak çizim yardımcıları (15 Aralık 2026).

Adı "_" ile başladığı için sahne olarak yüklenmez; sahneler `from _ortak import ...` ile alır
(sahneler.py kütüphane klasörünü yola ekler). Hepsi Pillow + numpy, kredi harcamaz.
"""
import math
import random

from sahneler import a, BW, BH

TURUNCU = (255, 150, 40)
ALTIN = (255, 196, 46)
KOYU_ALTIN = (196, 132, 10)
BEYAZ = (245, 246, 248)
GRI = (200, 210, 235)
KOYU = (30, 36, 60)
KIRMIZI = (230, 60, 60)
YESIL = (80, 220, 120)
MAVI = (80, 180, 255)
LACIVERT = (40, 56, 100)


def dondur(cx, cy, aci):
    """(x, y) yerel noktayı cx, cy etrafında aci radyan döndürüp sahne koordinatına çeviren işlev."""
    ca, sa = math.cos(aci), math.sin(aci)

    def d(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    return d


def ok(tv, x, y, boy, yukari=True, renk=YESIL, alfa=1.0, en=None):
    """Kalın ok. (x, y) okun tabanının ortası; yukari=False ise aşağı bakar."""
    en = en or boy * 0.55
    s = -1 if yukari else 1
    gov = en * 0.42
    uc = y + s * boy
    bas = y + s * boy * 0.5
    tv.poli([(x - gov / 2, y), (x + gov / 2, y), (x + gov / 2, bas), (x + en / 2, bas), (x, uc),
             (x - en / 2, bas), (x - gov / 2, bas)], fill=a(renk, alfa))


def parilti(tv, x, y, r, alfa=1.0, renk=(255, 255, 255)):
    """Dört köşeli parıltı yıldızı."""
    k = r * 0.28
    tv.poli([(x, y - r), (x + k, y - k), (x + r, y), (x + k, y + k), (x, y + r), (x - k, y + k), (x - r, y),
             (x - k, y - k)], fill=a(renk, alfa))


def yildizlar(tv, lt, n=60, tohum=2, ust=0, alt=BH, alfa=0.85):
    rr = random.Random(tohum)
    for i in range(n):
        x, y = rr.uniform(0, BW), rr.uniform(ust, alt)
        s = rr.uniform(1.2, 3.4) * (0.6 + 0.4 * math.sin(lt * rr.uniform(2, 5) + i))
        tv.elips((x - s, y - s, x + s, y + s), fill=a((255, 255, 255), alfa))


def yuvarlak_kutu(tv, x0, y0, x1, y1, r, renk, alfa=1.0, kenar=None, kalinlik=0):
    if kenar:
        tv.dik((x0, y0, x1, y1), r, fill=a(renk, alfa), outline=a(kenar, alfa), width=kalinlik or 4)
    else:
        tv.dik((x0, y0, x1, y1), r, fill=a(renk, alfa))


def kayan_yazi(tv, x, y, eski, yeni, p, boyut, renk, h=None):
    """Döner tabela gibi: eski yazı yukarı kayıp kaybolur, yeni yazı alttan gelir. p 0..1."""
    h = h or boyut * 0.9
    if p < 1 and eski:
        tv.yazi((x, y - h * p), eski, boyut, a(renk, 1 - p))
    if p > 0:
        tv.yazi((x, y + h * (1 - p)), yeni, boyut, a(renk, p))


def golge(tv, x, y, w, alfa=0.35):
    """Nesnenin altına yumuşak elips gölge."""
    tv.elips((x - w, y - w * 0.12, x + w, y + w * 0.12), fill=(0, 0, 0, int(255 * alfa)))


def konfeti(tv, lt, t0, tohum=4, n=50, hiz=(120, 220)):
    renkler = [TURUNCU, MAVI, (255, 80, 120), YESIL, ALTIN]
    rr = random.Random(tohum)
    kon = [(rr.uniform(0, 0.6), rr.uniform(40, BW - 40), rr.uniform(*hiz)) for _ in range(n)]
    for i, (gec, x0, vy) in enumerate(kon):
        dt = lt - t0 - gec
        if dt < 0:
            continue
        x = x0 + 30 * math.sin(dt * 3 + i)
        y = -20 + dt * vy
        if y > BH:
            continue
        q = dt * 4 + i
        tv.poli([(x + 10 * math.cos(q), y + 6 * math.sin(q)), (x - 10 * math.cos(q), y - 6 * math.sin(q)),
                 (x - 10 * math.cos(q) + 4, y - 6 * math.sin(q) + 8), (x + 10 * math.cos(q) + 4, y + 6 * math.sin(q) + 8)],
                fill=renkler[i % 5] + (255,))


def insan(tv, cx, cy, s, renk, alfa=1.0, sol_kol=None, sag_kol=None):
    """Baş + gövde + bacak; kollar açı (radyan, 0 = yana, pi/2 = yukarı) verilirse çizilir. cy ayak hizası."""
    tv.elips((cx - 16 * s, cy - 118 * s, cx + 16 * s, cy - 86 * s), fill=a(renk, alfa))
    tv.dik((cx - 24 * s, cy - 82 * s, cx + 24 * s, cy - 30 * s), 12 * s, fill=a(renk, alfa))
    tv.cizgi([(cx - 10 * s, cy - 34 * s), (cx - 12 * s, cy)], 9 * s, fill=a(renk, alfa))
    tv.cizgi([(cx + 10 * s, cy - 34 * s), (cx + 12 * s, cy)], 9 * s, fill=a(renk, alfa))
    for kol, yon in ((sol_kol, -1), (sag_kol, 1)):
        if kol is None:
            continue
        omx, omy = cx + yon * 20 * s, cy - 74 * s
        tv.cizgi([(omx, omy), (omx + yon * 38 * s * math.cos(kol), omy - 38 * s * math.sin(kol))], 8 * s,
                 fill=a(renk, alfa))


def lira(tv, cx, cy, r, aci, alfa=1.0):
    """Dönen madeni lira (üstünde ₺)."""
    w = max(3, abs(math.cos(aci)) * r)
    tv.elips((cx - w, cy - r, cx + w, cy + r), fill=a(KOYU_ALTIN, alfa))
    w2 = max(2, w - r * 0.12)
    tv.elips((cx - w2, cy - r * 0.88, cx + w2, cy + r * 0.88), fill=a(ALTIN, alfa))
    if w > r * 0.5:
        tv.yazi((cx, cy), "₺", int(r * 1.1), a(KOYU_ALTIN, alfa))
