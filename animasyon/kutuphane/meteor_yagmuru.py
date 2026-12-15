"""Gece gökyüzünde kayan yıldızlar çizgi bırakarak geçer, ufukta tepeler, yanıp sönen yıldızlar, dolunay."""
import math
import random

from sahneler import a, ease_in, ease_out
from _ortak import yildizlar, parilti, BEYAZ, ALTIN

BILGI = {"ad": "meteor_yagmuru",
         "anlatir": "Lacivert gece gökyüzü, ufukta koyu tepe silüeti ve parlayan ay; farklı açılardan kayan yıldızlar hızlanarak parlak iz bırakıp söner, yıldızlar göz kırpar",
         "kullan": "meteor yağmuru (Perseid, Geminid), kayan yıldız, dolunay/süper ay, gezegen gözlemi, gökyüzü olayı",
         "kullanma": "göktaşı çarpması ya da felaket senaryosu, roket/uzay görevi (roket, uydu)",
         "yazi": "yok",
         "odak": (0.55, 0.35)}

YONETIM = """Hareket: her meteor ease_in ile hızlanarak girer, iz ease_out ile söner (sabit hız yok); ay çok yavaş
yükselir; yıldızlar farklı hızlarda göz kırpar. Işık: tek odak ayın çevresi ve meteorların geçtiği gök.
Kamera: yavaş yakınlaşma. Ses: her meteorda ince süpürme (cızık), hafif gece rüzgarı."""

METEORLAR = [(0.3, 700, 40, 0.5), (1.0, 300, 20, 0.6), (1.6, 860, 90, 0.45), (2.2, 520, 10, 0.55), (2.9, 200, 60, 0.5),
             (3.5, 760, 30, 0.6), (4.1, 420, 50, 0.5)]


def ciz(tv, lt, sure, yazi, r):
    yildizlar(tv, lt, 90, 8, 0, 400)
    # ay
    ay = 120 - 20 * ease_out(lt / 5)
    tv.elips((690 - 70, ay - 70, 690 + 70, ay + 70), fill=a((250, 245, 220), 1))
    tv.elips((690 - 30, ay - 30, 690 - 6, ay - 6), fill=a((230, 225, 200), 1))
    tv.elips((690 + 14, ay + 10, 690 + 40, ay + 36), fill=a((230, 225, 200), 1))
    # meteorlar
    for t0, x0, y0, sure_m in METEORLAR:
        f = (lt - t0) / sure_m
        if 0 < f < 1.6:
            g = ease_in(min(1.0, f))
            uz = 380
            x = x0 - uz * g
            y = y0 + uz * 0.6 * g
            iz = min(1.0, f) * 300
            son = 1 - max(0.0, (f - 1) / 0.6)
            pts = [(x + iz * k / 6, y - iz * 0.6 * k / 6) for k in range(7)]
            for k in range(6):
                tv.cizgi([pts[k], pts[k + 1]], 10 - k * 1.4, fill=a((255, 250, 220), son * (1 - k / 6)))
            if f < 1:
                parilti(tv, x, y, 24, 1, (255, 250, 230))
    # tepeler
    pts = [(0, 520), (0, 420)]
    for x in range(0, 961, 40):
        pts.append((x, 430 - 50 * math.sin(x / 170) - 25 * math.sin(x / 70 + 1)))
    pts.append((960, 520))
    tv.poli(pts, fill=a((14, 18, 32), 1))


def SES(sure):
    return [(0.0, "ruzgar", 0.2, sure)] + [(t0, "cizik", 0.4) for t0, _, _, _ in METEORLAR if t0 < sure]
