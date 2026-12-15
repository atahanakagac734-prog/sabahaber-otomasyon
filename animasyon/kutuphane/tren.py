"""Raylarda geçen yolcu treni."""
import math

from sahneler import e, a, BW

BILGI = {"ad": "tren",
         "anlatir": "Raylar üstünde soldan sağa geçen turuncu-beyaz yolcu treni, tekerlekler döner, hız çizgileri",
         "kullan": "tren seferleri, yeni demiryolu hattı, Doğu Ekspresi, metro/raylı sistem açılışı",
         "kullanma": "tren kazaları"}


def ciz(tv, lt, sure, yazi, r):
    tv.dik((0, 470, BW, 478), 0, fill=(150, 150, 160, 255))
    for k in range(20):
        x = (k * 60 - lt * 200) % (BW + 60) - 30
        tv.dik((x, 478, x + 30, 490), 2, fill=(110, 80, 50, 255))
    p = (lt % 3.2) / 3.2
    x0 = -900 + (BW + 1000) * p
    for v in range(3):
        x = x0 + v * 300
        tv.dik((x, 300, x + 280, 460), 22 if v == 2 else 12, fill=(240, 242, 248, 255))
        tv.dik((x, 405, x + 280, 425), 0, fill=(255, 150, 40, 255))
        for w in range(4):
            tv.dik((x + 20 + w * 64, 325, x + 70 + w * 64, 370), 6, fill=(60, 90, 140, 255))
        for wx in (x + 50, x + 230):
            tv.elips((wx - 26, 440, wx + 26, 492), fill=(40, 40, 45, 255))
            aci = lt * 12
            tv.cizgi([(wx - 20 * math.cos(aci), 466 - 20 * math.sin(aci)),
                      (wx + 20 * math.cos(aci), 466 + 20 * math.sin(aci))], 4, fill=(150, 150, 160, 255))
    for h in range(5):
        yy = 320 + h * 28
        tv.cizgi([(x0 - 40 - h * 20, yy), (x0 - 240 - h * 30, yy)], 4, fill=a((255, 255, 255), 0.4))


def SES(sure):
    """Raylarda tıkırtı ve korna."""
    return [(0.0, "tikirti", 0.45, sure), (0.3, "korna", 0.4)]
