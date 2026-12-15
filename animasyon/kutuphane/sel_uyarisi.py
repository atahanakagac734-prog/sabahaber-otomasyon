"""Su seviye cetveli: yağmur yağar, su dalgalanarak yükselir, uyarı üçgeni yanıp söner."""
import math
import random

from sahneler import a, ease_in_out, ease_out, asma, takip
from _ortak import BEYAZ, GRI, TURUNCU, KIRMIZI, KOYU, MAVI

BILGI = {"ad": "sel_uyarisi",
         "anlatir": "Kırmızı-beyaz su seviye cetveli; yağmur yağar, su dalgalanarak yükselip kırmızı çizgiye yaklaşır, yanda uyarı üçgeni yanıp söner ve sallanır. Ev, araba ya da insan çizmez",
         "kullan": "sel ve su baskını uyarısı (meteoroloji/AFAD turuncu-kırmızı kod), baraj doluluğunun yükselmesi, dere taşkın riski",
         "kullanma": "can kaybı olan sel felaketi, devam eden kurtarma çalışmaları, kuraklık (seviye düşüşü anlatmaz)",
         "yazi": "uyarı kutusunda: 'TURUNCU KOD', '%85' (en fazla 11)",
         "odak": (0.45, 0.55)}

YONETIM = """Hareket: su seviyesi ease_in_out ile yükselir, yüzeyde iki farklı hızda dalga; üçgen aşağı düşüp
aşarak oturur (asma), durunca sallanır (takip). Işık: tek odak su yüzeyinin cetvele değdiği nokta.
Kamera: yavaş yakınlaşma. Ses: sürekli yağmur, su yükselirken dalga, üçgen her yanıp sönmede bip."""


def ciz(tv, lt, sure, yazi, r):
    rr = random.Random(3)
    for i in range(45):
        x = rr.uniform(60, 900)
        y = 40 + (rr.uniform(0, 420) + lt * 900) % 420
        tv.cizgi([(x, y), (x - 4, y + 20)], 3, fill=a((150, 190, 255), 0.7))
    # cetvel
    cx = 420
    tv.dik((cx - 40, 60, cx + 40, 480), 6, fill=a(BEYAZ, 1))
    for k in range(10):
        y = 470 - k * 41
        tv.dik((cx - 40, y - 41, cx + 40, y - 20), 0, fill=a(KIRMIZI if k >= 7 else (60, 120, 200), 1))
        tv.cizgi([(cx + 40, y - 20), (cx + 60, y - 20)], 3, fill=a(BEYAZ, 1))
    tv.cizgi([(cx - 80, 183), (cx + 80, 183)], 5, fill=a(KIRMIZI, 1))
    # su
    seviye = 460 - 250 * ease_in_out(lt / max(2.5, sure * 0.8))
    pts = [(0, 520)]
    for x in range(0, 961, 24):
        pts.append((x, seviye + 8 * math.sin(x / 50 + lt * 3) + 5 * math.sin(x / 23 - lt * 5)))
    pts.append((960, 520))
    tv.poli(pts, fill=a((50, 110, 190), 1))
    tv.cizgi(pts[1:-1], 4, fill=a((150, 200, 255), 1))
    # uyarı üçgeni
    q = asma((lt - 0.6) / 0.5, 0.9)
    if lt > 0.6:
        aci = takip(lt, 1.1, 0.15, 3.0, 1.6)
        ux, uy = 720, -200 + 450 * q
        ca, sa = math.cos(aci), math.sin(aci)
        def d(x, y):
            return (ux + x * ca - y * sa, uy + x * sa + y * ca)
        yan = 0.55 + 0.45 * (math.sin(lt * 7) > 0)
        tv.poli([d(0, -130), d(130, 90), d(-130, 90)], fill=a(TURUNCU, 1))
        tv.poli([d(0, -95), d(100, 72), d(-100, 72)], fill=a((255, 210, 80) if yan > 0.8 else TURUNCU, 1))
        x, y = d(0, 15)
        tv.yazi((x, y), "!", 110, a(KOYU, 1))
        if yazi:
            g = ease_out((lt - 1.4) / 0.4)
            if g > 0:
                w = 22 * len(yazi[:11]) + 40
                tv.dik((ux - w / 2, uy + 120, ux + w / 2, uy + 180), 14, fill=a(KOYU, g), outline=a(TURUNCU, g), width=3)
                tv.yazi((ux, uy + 150), yazi[:11], 36, a(BEYAZ, g))


def SES(sure):
    out = [(0.0, "yagmur", 0.4, sure), (0.3, "dalga", 0.4, max(1.0, sure - 0.6)), (1.05, "kapi", 0.35)]
    t = 1.2
    while t < sure - 0.2:
        out.append((t, "bip", 0.25))
        t += 0.9
    return out
