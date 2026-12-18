"""Konfeti: iki top geri tepip renkli konfeti fırlatır, arkada gökyüzünde küçük havai fişekler patlar, konfeti yavaşça süzülür."""
import math
import random

from sahneler import a, ease_out, ease_in_out
from _ortak import BEYAZ, ALTIN, TURUNCU, MAVI, YESIL, KOYU, GRI

BILGI = {"ad": "konfeti",
         "anlatir": "Alt köşelerdeki iki konfeti topu geri tepip renkli kağıt şeritleri havaya fırlatır; şeritler sürtünmeyle yavaşlayıp dönerek süzülür, arkada gökyüzünde küçük havai fişekler patlar, ortada kısa bir kutlama yazısı belirir",
         "kullan": "güzel haber ve kutlama: indirim, ücretsiz hizmet, müjde, başarı, şampiyonluk, açılış, kutlama haberi (para ya da ulaşım sahnesiyle birlikte olabilir)",
         "kullanma": "acı, kaza, kayıp, tartışmalı ya da siyasi haberler; zam ve olumsuz fiyat haberleri",
         "yazi": "ortada: 'MÜJDE', '200 TL', 'KUTLAMA' (en fazla 8)",
         "odak": (0.5, 0.4)}

YONETIM = """Hareket: toplar önce hafif geri çekilir (anticipation), sonra tepme ile atar; konfeti sürtünmeyle ease_out gibi
yavaşlar, sonra yerçekimi ve havada sallanarak süzülür (sabit hız yok); yazı patlamadan sonra aşarak belirir.
Işık: tek odak ortadaki yazı ve en büyük patlama; vinyet ve ışık havuzu sahneler.ciz ile gelir.
Kamera: yavaş yakınlaşma (otomatik). Ses: her atışta pop ve fisek, konfeti süzülürken alkış."""

RENKLER = [TURUNCU, MAVI, (255, 80, 120), YESIL, ALTIN, BEYAZ, (170, 110, 255)]
ATISLAR = [(0.35, -1), (0.35, 1), (1.7, -1), (1.7, 1)]   # (an, taraf: -1 sol, +1 sağ)
FISEKLER = [(0.0, 250, 120, ALTIN), (0.9, 700, 90, (255, 90, 170)), (1.8, 480, 140, MAVI), (2.6, 200, 160, YESIL), (3.2, 760, 130, TURUNCU)]
N = 46


def _parcacik(i, taraf, dt):
    """Atıştan dt sn sonra i. konfeti şeridinin (x, y, dönüş fazı) değeri; sürtünmeli fırlama + yavaş düşüş."""
    rr = random.Random(i * 7 + (3 if taraf > 0 else 0))
    aci = math.radians(rr.uniform(-82, -38))        # yukarı ve ortaya doğru
    hiz = rr.uniform(800, 1500)
    vx = -taraf * hiz * abs(math.cos(aci))
    vy = hiz * math.sin(aci)
    k = rr.uniform(1.3, 2.0)                        # sürtünme
    son_vy = rr.uniform(60, 110)                    # süzülme hızı
    f = (1 - math.exp(-k * dt)) / k
    x0 = 40 if taraf < 0 else 920
    x = x0 + vx * f + 18 * math.sin(dt * 3 + i) * min(1.0, dt)
    y = 500 + (vy - son_vy) * f + son_vy * dt
    return x, y, dt * rr.uniform(3, 6) + i, RENKLER[i % len(RENKLER)]


def _top(tv, taraf, lt, t0):
    """Konfeti topu: atıştan hemen önce geri çekilir, atınca tepme ile sönümlü geri oturur."""
    dt = lt - t0
    geri = 0.0
    if -0.25 < dt < 0:
        geri = ease_out((dt + 0.25) / 0.25) * 12
    elif dt >= 0:
        geri = 12 * math.exp(-dt * 5) * math.cos(dt * 14)
    cx = 40 if taraf < 0 else 920
    yon = -taraf
    tv.poli([(cx - 34 * yon, 520), (cx + 6 * yon, 520), (cx + 40 * yon + geri * yon, 440), (cx + 4 * yon + geri * yon, 430)],
            fill=a((236, 120, 40), 1))
    tv.poli([(cx - 30 * yon, 520), (cx - 10 * yon, 520), (cx + 10 * yon, 470), (cx - 4 * yon, 468)], fill=a((255, 190, 90), 1))
    tv.elips((cx + 4 * yon + geri * yon - 20, 424, cx + 40 * yon + geri * yon + 8, 448), fill=a(KOYU, 1))


def ciz(tv, lt, sure, yazi, r):
    parlama = 0.0
    # arka gökyüzü: küçük havai fişekler
    for i, (t0, x, y, renk) in enumerate(FISEKLER):
        dt = lt - t0
        if dt < 0:
            continue
        yuk = 0.5
        if dt < yuk:
            p = ease_out(dt / yuk)
            yy = 330 - (330 - y) * p
            tv.cizgi([(x, yy), (x, yy + 40 * (1 - p) + 8)], 3, fill=a((255, 220, 160), 1))
            continue
        f = (dt - yuk) / 1.3
        if f > 1:
            continue
        parlama = max(parlama, 1 - f)
        rad = 120 * ease_out(min(1.0, f * 1.6))
        for k in range(18):
            t = k / 18 * 2 * math.pi
            dus = 50 * f * f
            px, py = x + rad * math.cos(t), y + rad * math.sin(t) + dus
            ix, iy = x + rad * 0.7 * math.cos(t), y + rad * 0.7 * math.sin(t) + dus * 0.8
            tv.cizgi([(ix, iy), (px, py)], 5, fill=a(renk, 1 - f))
            tv.elips((px - 4, py - 4, px + 4, py + 4), fill=a(BEYAZ, 1 - f))
        if f < 0.1:
            e = 30 * (1 - f * 10)
            tv.elips((x - e, y - e, x + e, y + e), fill=a(BEYAZ, 1))
    # yazı konfetinin arkasında kalır
    if yazi and lt > 0.9:
        g = ease_out((lt - 0.9) / 0.5)
        tv.yazi((480, 250), yazi[:8], int(70 + 24 * g), a(BEYAZ, g))
    # toplar ve konfeti
    for t0, taraf in ATISLAR:
        if t0 < lt + 0.3:
            _top(tv, taraf, lt, t0)
    for t0, taraf in ATISLAR:
        dt = lt - t0
        if dt < 0:
            continue
        for i in range(N):
            x, y, q, renk = _parcacik(i, taraf, dt)
            if y > 540:
                continue
            c, s = math.cos(q), math.sin(q)
            tv.poli([(x + 11 * c, y + 6 * s), (x - 11 * c, y - 6 * s), (x - 11 * c + 4, y - 6 * s + 9), (x + 11 * c + 4, y + 6 * s + 9)],
                    fill=a(renk, 1))


def SES(sure):
    out = []
    for t0, _ in ATISLAR:
        if t0 < sure:
            out += [(t0, "pop", 0.7), (t0 + 0.02, "fisek", 0.35)]
    out += [(t0 + 0.5, "pop", 0.3) for t0, _, _, _ in FISEKLER if t0 + 0.5 < sure]
    out.append((0.9, "alkis", 0.35, max(1.0, sure - 0.9)))
    return out
