"""Takvim: duvar takviminin yaprakları birer birer koparak uçar, son sayfada tarih belirir ve daire içine alınır."""
import math
import random

from sahneler import a, ease_out, ease_in, ease_in_out, asma, takip
from _ortak import BEYAZ, GRI, KIRMIZI, KOYU, TURUNCU

BILGI = {"ad": "takvim",
         "anlatir": "Duvar takvimi sallanarak asılır, yaprakları birer birer kopup dönerek uçar, son sayfada kaynaktaki tarih belirir ve kırmızı kalemle daire içine alınır, yanında saat tik-taklar",
         "kullan": "son başvuru günü, yürürlüğe girme tarihi, resmi tatil ve bayram tatili, ödeme tarihi, saat uygulaması değişikliği, yılbaşı geri sayımı",
         "kullanma": "tarih kaynakta yoksa (uydurma tarih yazılmaz), sınav takvimi (sinav daha uygun)",
         "yazi": "kaynaktaki gün: '31' ya da '31 ARA' (en fazla 6); yoksa '!' gösterilir",
         "odak": (0.42, 0.45)}

YONETIM = """Hareket: takvim çivisine asılıp sönümlü sallanır (takip); yapraklar önce hafif kalkar (hazırlık),
koparken ease_in ile hızlanıp dönerek düşer; daire kalemle ease_in_out ile çizilir; saat ibresi tik-tak ile
atlar ve her atlamada titrer. Işık: tek odak son sayfadaki tarih. Kamera: yavaş yakınlaşma. Ses: her yaprakta
kağıt, dairede kalem, arka planda tik-tak."""


def ciz(tv, lt, sure, yazi, r):
    aci = takip(lt, 0.0, 0.12, 2.6, 1.3)
    cx, cy = 400, 70
    ca, sa = math.cos(aci), math.sin(aci)
    def d(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    tv.cizgi([(cx - 60, 30), d(0, 0), (cx + 60, 30)], 3, fill=a(GRI, 1))
    tv.elips((cx - 8, 22, cx + 8, 38), fill=a(GRI, 1))
    tv.poli([d(-170, 0), d(170, 0), d(170, 390), d(-170, 390)], fill=a(BEYAZ, 1))
    tv.poli([d(-170, 0), d(170, 0), d(170, 90), d(-170, 90)], fill=a(KIRMIZI, 1))
    for k in range(5):
        hx, hy = d(-120 + k * 60, 0)
        tv.elips((hx - 8, hy - 14, hx + 8, hy + 6), fill=a(KOYU, 1))
    # son sayfa
    gun = (yazi or "!")[:6]
    x, y = d(0, 240)
    tv.yazi((x, y), gun, 130 if len(gun) <= 2 else 74, a(KOYU, 1))
    # daire
    p = ease_in_out((lt - 2.1) / 0.7)
    if p > 0:
        pts = []
        for k in range(int(48 * p) + 1):
            t = -1.2 + k / 48 * 2 * math.pi * 1.05
            pts.append((x + 125 * math.cos(t), y + 85 * math.sin(t) + 4 * math.sin(t * 3)))
        if len(pts) > 1:
            tv.cizgi(pts, 7, fill=a(KIRMIZI, 1))
    # koparılan yapraklar (son sayfanın üstünde)
    rr = random.Random(5)
    for i in range(4):
        t0 = 0.4 + i * 0.4
        f = (lt - t0) / 0.8
        if f > 1:
            continue
        if f <= 0:
            pts = [d(-170, 90), d(170, 90), d(170, 390), d(-170, 390)]
            tv.poli(pts, fill=a((248, 248, 250), 1), outline=a(GRI, 1))
            x2, y2 = d(0, 240)
            tv.yazi((x2, y2), "", 100, a(GRI, 1))
            continue
        g = ease_in(f)
        don = g * (2.5 + i * 0.4) * (1 if i % 2 else -1)
        ox, oy = d(0, 240)
        ox += (300 + rr.uniform(0, 200)) * g * (1 if i % 2 else 0.6)
        oy += 380 * g - 120 * math.sin(math.pi * min(1.0, f * 1.6)) * (1 - g)
        c2, s2 = math.cos(don), math.sin(don)
        k = [(-170, -150), (170, -150), (170, 150), (-170, 150)]
        tv.poli([(ox + px * c2 - py * s2, oy + px * s2 + py * c2) for px, py in k], fill=a((248, 248, 250), 1),
                outline=a(GRI, 1))
    # saat
    sx, sy, sr = 790, 300, 90
    tv.elips((sx - sr, sy - sr, sx + sr, sy + sr), fill=a(BEYAZ, 1), outline=a(KOYU, 1), width=8)
    for k in range(12):
        t = k * math.pi / 6
        tv.cizgi([(sx + 70 * math.cos(t), sy + 70 * math.sin(t)), (sx + 80 * math.cos(t), sy + 80 * math.sin(t))], 4, fill=a(KOYU, 1))
    adim = int(lt / 0.5)
    tit = takip(lt, adim * 0.5, 0.06, 10, 4)
    t = -math.pi / 2 + adim * math.pi / 15 + tit
    tv.cizgi([(sx, sy), (sx + 70 * math.cos(t), sy + 70 * math.sin(t))], 4, fill=a(KIRMIZI, 1))
    tv.cizgi([(sx, sy), (sx + 45 * math.cos(-math.pi / 3), sy + 45 * math.sin(-math.pi / 3))], 8, fill=a(KOYU, 1))
    tv.elips((sx - 8, sy - 8, sx + 8, sy + 8), fill=a(KOYU, 1))


def SES(sure):
    return [(0.0, "tiktak", 0.3, sure)] + [(0.4 + i * 0.4, "kagit", 0.45) for i in range(4)] + [(2.1, "kalem", 0.5)]
