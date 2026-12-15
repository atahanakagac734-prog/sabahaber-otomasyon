"""Havai fişek: roketler ıslıkla yükselir, tepede yavaşlayıp patlar, kıvılcımlar yerçekimiyle süzülüp söner."""
import math
import random

from sahneler import a, ease_out, ease_in
from _ortak import BEYAZ, ALTIN, TURUNCU, MAVI

BILGI = {"ad": "havai_fisek",
         "anlatir": "Gece şehir silüeti üstünde fişekler iz bırakarak yükselir, tepede yavaşlayıp renkli küreler halinde patlar, kıvılcımlar yerçekimiyle aşağı süzülüp parıldayarak söner; patlamalar şehir pencerelerine yansır",
         "kullan": "yılbaşı kutlaması, Cumhuriyet Bayramı ve resmi kutlamalar, şampiyonluk kutlaması, festival açılışı",
         "kullanma": "patlama, saldırı ya da yangın haberleri, havai fişek kazaları",
         "yazi": "gökyüzünde: '2027', 'İYİ YILLAR' (en fazla 10)",
         "odak": (0.5, 0.35)}

YONETIM = """Hareket: fişek ease_out ile yükselir (tepede yavaşlar), patlama ease_out ile hızla açılıp yavaşlar,
kıvılcımlar yerçekimiyle aşağı kıvrılarak söner (sabit hız yok); yazı patlamadan sonra aşarak belirir.
Işık: tek odak en büyük patlama; şehir pencereleri patlama anında parlar. Kamera: yavaş yakınlaşma.
Ses: her fişekte yükselen ıslık ve patlama, sonda alkış."""

FISEKLER = [(0.0, 300, 150, (255, 120, 80)), (0.7, 640, 110, ALTIN), (1.4, 460, 190, MAVI), (2.2, 760, 170, (255, 90, 170)),
            (2.9, 220, 120, (120, 230, 140)), (3.6, 560, 140, ALTIN)]
YUKSELIS = 0.65


def ciz(tv, lt, sure, yazi, r):
    parlama = 0.0
    for i, (t0, x, y, renk) in enumerate(FISEKLER):
        dt = lt - t0
        if dt < 0:
            continue
        if dt < YUKSELIS:
            p = ease_out(dt / YUKSELIS)
            yy = 470 - (470 - y) * p
            tv.cizgi([(x, yy), (x, yy + 60 * (1 - p) + 10)], 4, fill=a((255, 220, 160), 1))
            tv.elips((x - 5, yy - 5, x + 5, yy + 5), fill=a(BEYAZ, 1))
            continue
        f = (dt - YUKSELIS) / 1.6
        if f > 1:
            continue
        parlama = max(parlama, 1 - f)
        rr = random.Random(i)
        rad = 175 * ease_out(min(1.0, f * 1.6))
        for k in range(26):
            t = k / 26 * 2 * math.pi + rr.uniform(-0.05, 0.05)
            dus = 90 * ease_in(f)
            px = x + rad * math.cos(t)
            py = y + rad * math.sin(t) + dus
            ix, iy = x + rad * 0.7 * math.cos(t), y + rad * 0.7 * math.sin(t) + dus * 0.8
            al = 1 - f
            tv.cizgi([(ix, iy), (px, py)], 7, fill=a(renk, al))
            if (k + int(lt * 12)) % 3:
                tv.elips((px - 6, py - 6, px + 6, py + 6), fill=a(BEYAZ, al))
        if f < 0.12:
            tv.elips((x - 40 * (1 - f * 8), y - 40 * (1 - f * 8), x + 40 * (1 - f * 8), y + 40 * (1 - f * 8)), fill=a(BEYAZ, 1))
    # şehir silüeti, pencereler patlamada parlar
    rr = random.Random(2)
    x = 0
    while x < 960:
        w = rr.uniform(50, 90)
        h = rr.uniform(60, 150)
        tv.dik((x, 520 - h, x + w - 6, 520), 3, fill=a((16, 20, 34), 1))
        for j in range(int(h / 30) - 1):
            if rr.random() < 0.6:
                c = tuple(int(60 + (255 - 60) * parlama * 0.8) if k < 2 else int(70 + 60 * parlama) for k in range(3))
                tv.dik((x + 12, 520 - h + 14 + j * 30, x + 22, 520 - h + 26 + j * 30), 2, fill=a(c, 1))
        x += w
    if yazi and lt > 1.2:
        g = ease_out((lt - 1.2) / 0.5)
        tv.yazi((480, 300), yazi[:10], int(60 + 20 * g), a(BEYAZ, g))


def SES(sure):
    return [(t0, "fisek", 0.55) for t0, _, _, _ in FISEKLER if t0 < sure] + [(1.5, "alkis", 0.3, max(1.0, sure - 1.5))]
