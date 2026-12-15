"""Otobüs durağa yavaşlayarak gelir, öne eğilip durur, kapıları açılıp kapanır, hızlanarak gider."""
import math

from sahneler import a, ease_out, ease_in, ease_in_out, takip
from _ortak import golge, BEYAZ, GRI, TURUNCU, KOYU, MAVI

BILGI = {"ad": "otobus",
         "anlatir": "Şehir otobüsü soldan yavaşlayarak gelir, frenle hafif öne eğilip geri oturur, durakta kapıları açılır ve kapanır, sonra hızlanarak sağdan çıkar; durak tabelası ve tekerlekler döner",
         "kullan": "toplu taşıma ücreti/zammı, ücretsiz ulaşım, yeni otobüs hattı, sefer saatleri, toplu taşıma düzenlemesi, şehirler arası otobüs bileti",
         "kullanma": "trafik kazası, şoför kavgası gibi olaylar, grev haberinde durmayan otobüs yanlış anlatır",
         "yazi": "durak tabelasında: 'DURAK', '₺27' (en fazla 6); yoksa DURAK",
         "odak": (0.5, 0.55)}

YONETIM = """Hareket: otobüs ease_out ile yavaşlayarak gelir, durunca gövde öne eğilip sönümlü geri oturur
(takip); kapılar ease_in_out ile açılır/kapanır; çıkışta ease_in ile hızlanır. Işık: tek odak kapılar.
Kamera: yavaş yakınlaşma. Ses: gelişte motor, durunca kapı tıslaması (file) ve kapı, gidişte motor."""


def _otobus(tv, x, y, egim, kapi):
    ca, sa = math.cos(egim), math.sin(egim)
    def d(px, py):
        return (x + px * ca - py * sa, y + px * sa + py * ca)
    tv.poli([d(-260, -200), d(250, -200), d(270, -170), d(270, -20), d(-260, -20)], fill=a(TURUNCU, 1))
    tv.poli([d(-260, -60), d(270, -60), d(270, -20), d(-260, -20)], fill=a((220, 110, 20), 1))
    for k in range(4):
        px = -240 + k * 95
        tv.poli([d(px, -180), d(px + 80, -180), d(px + 80, -110), d(px, -110)], fill=a((150, 200, 235), 1))
    tv.poli([d(200, -180), d(262, -180), d(262, -100), d(200, -100)], fill=a((150, 200, 235), 1))
    # kapı (ortada, iki kanat)
    kx = 140
    tv.poli([d(kx - 50, -180), d(kx + 50, -180), d(kx + 50, -24), d(kx - 50, -24)], fill=a((30, 40, 60), 1))
    acik = 46 * kapi
    tv.poli([d(kx - 50, -180), d(kx - 4 - acik, -180), d(kx - 4 - acik, -24), d(kx - 50, -24)], fill=a((150, 200, 235), 1))
    tv.poli([d(kx + 4 + acik, -180), d(kx + 50, -180), d(kx + 50, -24), d(kx + 4 + acik, -24)], fill=a((150, 200, 235), 1))
    tv.poli([d(255, -60), d(270, -60), d(270, -40), d(255, -40)], fill=a((255, 240, 160), 1))


def ciz(tv, lt, sure, yazi, r):
    tv.dik((0, 470, 960, 520), 0, fill=a((70, 72, 84), 1))
    for k in range(7):
        tv.dik((k * 150 + 20, 492, k * 150 + 100, 498), 0, fill=a(BEYAZ, 1))
    # durak tabelası
    tv.dik((846, 200, 856, 470), 3, fill=a(GRI, 1))
    tv.dik((790, 150, 912, 220), 14, fill=a(MAVI, 1))
    tv.yazi((851, 185), (yazi or "DURAK")[:6], 32, a(BEYAZ, 1))
    gel, bekle, git = 1.3, 1.5, 1.3
    if lt < gel:
        x = -300 + 760 * ease_out(lt / gel)
        egim = 0
    elif lt < gel + bekle:
        x = 460
        egim = takip(lt, gel, 0.04, 3.0, 1.4)
    else:
        x = 460 + 1000 * ease_in((lt - gel - bekle) / git)
        egim = -0.015 * math.sin(math.pi * min(1.0, (lt - gel - bekle) / 0.4))
    kapi = 0.0
    if gel + 0.2 < lt < gel + bekle:
        u = (lt - gel - 0.2) / (bekle - 0.2)
        kapi = ease_in_out(min(1.0, u / 0.3)) * (1 - ease_in_out(max(0.0, (u - 0.7) / 0.3)))
    golge(tv, x, 472, 280, 0.35)
    _otobus(tv, x, 450, egim, kapi)
    don = lt * 6 if lt < gel else (0 if lt < gel + bekle else lt * 8)
    for wx in (x - 170, x + 170):
        tv.elips((wx - 40, 410, wx + 40, 490), fill=a((30, 30, 36), 1))
        tv.elips((wx - 16, 434, wx + 16, 466), fill=a(GRI, 1))
        tv.cizgi([(wx, 450), (wx + 16 * math.cos(-don), 450 + 16 * math.sin(-don))], 4, fill=a((30, 30, 36), 1))


def SES(sure):
    return [(0.0, "motor", 0.45, 1.3), (1.4, "file", 0.5), (1.5, "kapi", 0.3), (2.5, "file", 0.45),
            (2.8, "motor", 0.5, 1.3)]
