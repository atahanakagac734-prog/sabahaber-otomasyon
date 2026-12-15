"""Okul binası, yağan kar ve kapıda sallanan 'TATİL' tabelası."""
import math
import random

from sahneler import e, a, BW, yer_ciz

BILGI = {"ad": "okul_tatil",
         "anlatir": "Okul binası, üstüne kar yağıyor, kapıda sallanan tabela (varsayılan yazı: TATİL)",
         "kullan": "kar tatili, okulların tatil edilmesi, eğitime ara verilmesi, yarıyıl tatili",
         "kullanma": "okulda yaşanan olaylar, çocukların göründüğü haberler"}


def ciz(tv, lt, sure, yazi, r):
    yer_ciz(tv, 490, 0.5)
    # bina
    tv.dik((250, 170, 710, 490), 8, fill=(200, 90, 60, 255))
    tv.poli([(230, 175), (480, 60), (730, 175)], fill=(150, 60, 45, 255))
    tv.dik((440, 380, 520, 490), 6, fill=(70, 45, 30, 255))
    for k in range(4):
        for j in range(2):
            x, y = 285 + k * 110 - (30 if k >= 2 else 0) + (80 if k >= 2 else 0), 220 + j * 80
            tv.dik((x, y, x + 60, y + 50), 4, fill=(250, 225, 140, 255))
    tv.yazi((480, 130), "OKUL", 34, (255, 240, 220, 255))
    # tabela sallanır
    p = e((lt - 0.3) / 0.5)
    if p > 0:
        aci = 0.25 * math.sin(lt * 4) * math.exp(-lt * 0.6)
        cx, cy = 480 + 150 * math.sin(aci), 380 + 150 * (1 - math.cos(aci))
        tv.cizgi([(430, 300), (cx - 70, cy - 30)], 3, fill=a((230, 230, 230), p))
        tv.cizgi([(530, 300), (cx + 70, cy - 30)], 3, fill=a((230, 230, 230), p))
        tv.dik((cx - 110, cy - 34, cx + 110, cy + 34), 10, fill=a((255, 150, 40), p))
        tv.yazi((cx, cy + 2), (yazi or "TATİL")[:10], 40, a((30, 20, 10), p))
    # kar
    rr = random.Random(21)
    for i in range(60):
        s = rr.uniform(4, 10)
        y = (rr.uniform(0, 520) + lt * rr.uniform(70, 140)) % 520
        x = rr.uniform(0, BW) + 18 * math.sin(lt * 1.4 + i)
        tv.elips((x - s, y - s, x + s, y + s), fill=a((255, 255, 255), 0.9))


def SES(sure):
    """Hafif rüzgar ve tabela sallanırken zil."""
    return [(0.0, "ruzgar", 0.2, sure), (0.6, "zil", 0.35)]
