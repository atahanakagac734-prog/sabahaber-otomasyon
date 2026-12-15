"""Sinema: kırmızı perde iki yana açılır, klaket çarpar, beyaz perdede film şeridi akar, patlamış mısır zıplar."""
import math

from sahneler import a, ease_in_out, ease_out, hazirlik, takip, asma
from _ortak import BEYAZ, GRI, KOYU, ALTIN, KIRMIZI, TURUNCU

BILGI = {"ad": "sinema",
         "anlatir": "Kadife kırmızı perde ortadan iki yana açılır, arkasındaki parlak perdede film şeridi kareleri kayar, önde klaket önce hafif açılıp sertçe kapanır, yanda mısır kutusundan mısırlar zıplar",
         "kullan": "yeni film/dizi vizyonu, gişe rekoru, film festivali, dizi sezon finali, sinema bileti fiyatı, ünlü oyuncunun yeni projesi",
         "kullanma": "ödül töreni kırmızı halısı (kirmizi_hali), vefat haberleri, filmdeki şiddet sahneleri",
         "yazi": "klakette: kısa ad ya da 'VİZYON' (en fazla 8)",
         "odak": (0.5, 0.42)}

YONETIM = """Hareket: perde ease_in_out ile açılır, kenarları durduktan sonra dalgalanır (takip); klaket önce
biraz daha açılır (hazırlık) sonra hızla kapanır ve titrer; film kareleri sola akar; mısırlar yerçekimiyle
zıplar. Işık: tek odak beyaz perde. Kamera: yavaş yakınlaşma. Ses: perdede kumaş hışırtısı, klakette sert
tık, mısırda pop."""


def ciz(tv, lt, sure, yazi, r):
    # beyaz perde ve film şeridi
    tv.dik((150, 60, 810, 380), 6, fill=a((235, 238, 245), 1))
    tv.dik((150, 170, 810, 280), 0, fill=a((30, 30, 36), 1))
    kay = (lt * 120) % 120
    for k in range(-1, 8):
        x = 150 + k * 120 - kay
        if x > 810 or x + 100 < 150:
            continue
        x0, x1 = max(150, x + 10), min(810, x + 110)
        if x1 > x0:
            tv.dik((x0, 186, x1, 264), 4, fill=a((100, 150, 200) if k % 2 else (230, 150, 70), 1))
        for j in range(4):
            hx = x + 10 + j * 28
            if 150 < hx < 800:
                tv.dik((hx, 174, hx + 12, 182), 2, fill=a(BEYAZ, 1))
                tv.dik((hx, 268, hx + 12, 276), 2, fill=a(BEYAZ, 1))
    # perde
    p = ease_in_out((lt - 0.2) / 1.2)
    dal = takip(lt, 1.4, 12, 3.0, 1.5)
    for s in (-1, 1):
        ic = 480 + s * (330 * p + 4) + s * dal * 0.5
        dis = 480 + s * 500
        pts = [(ic, 30)]
        for k in range(9):
            y = 30 + k * 52
            pts.append((ic + s * 14 * math.sin(k * 1.1 + lt * 2) + s * dal * (k / 8), y))
        pts += [(dis, 470), (dis, 30)]
        tv.poli(pts, fill=a((170, 20, 40), 1))
        for k in range(1, 4):
            x = ic + (dis - ic) * k / 4
            tv.cizgi([(x, 30), (x + s * 6, 470)], 3, fill=a((130, 10, 30), 1))
    tv.dik((100, 10, 860, 44), 8, fill=a((140, 15, 35), 1))
    # klaket
    cx, cy = 250, 410
    h = hazirlik((lt - 1.3) / 0.45, 0.4, 0.2)
    ac = 0.5 * (1 - max(0.0, min(1.0, h)))
    if lt < 1.3:
        ac = 0.5
    ac += takip(lt, 1.75, 0.05, 8, 5)
    tv.dik((cx - 100, cy, cx + 100, cy + 100), 6, fill=a(KOYU, 1))
    tv.yazi((cx, cy + 50), (yazi or "")[:8], 28, a(BEYAZ, 1))
    ca, sa = math.cos(-ac), math.sin(-ac)
    def d(x, y):
        return (cx - 100 + x * ca - y * sa, cy + x * sa + y * ca)
    tv.poli([d(0, -30), d(200, -30), d(200, 0), d(0, 0)], fill=a(BEYAZ, 1))
    for k in range(5):
        tv.poli([d(k * 40 + 6, -30), d(k * 40 + 26, -30), d(k * 40 + 14, 0), d(k * 40 - 6, 0)], fill=a(KOYU, 1))
    # mısır kutusu
    mx = 720
    for k in range(5):
        t0 = 1.8 + k * 0.35
        f = (lt - t0) / 0.7
        if 0 < f < 1:
            x = mx - 40 + k * 22 + 40 * f * (1 if k % 2 else -1)
            y = 380 - 160 * math.sin(math.pi * f)
            tv.elips((x - 14, y - 12, x + 14, y + 12), fill=a((255, 245, 200), 1))
    for k in range(7):
        tv.elips((mx - 66 + k * 22 - 14, 372 - (k % 2) * 8, mx - 66 + k * 22 + 14, 396 - (k % 2) * 8), fill=a((255, 240, 190), 1))
    tv.poli([(mx - 80, 390), (mx + 80, 390), (mx + 60, 500), (mx - 60, 500)], fill=a(BEYAZ, 1))
    for k in range(4):
        tv.poli([(mx - 70 + k * 40, 390), (mx - 50 + k * 40, 390), (mx - 42 + k * 34, 500), (mx - 56 + k * 34, 500)], fill=a(KIRMIZI, 1))


def SES(sure):
    return [(0.2, "ruzgar", 0.25, 1.2), (1.72, "damga", 0.45), (1.75, "pat", 0.35)] + \
        [(1.8 + k * 0.35, "pop", 0.4) for k in range(5)]
