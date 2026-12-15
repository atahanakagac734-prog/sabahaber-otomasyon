"""Işıkları dönen sahne ve el sallayan kalabalık silüeti."""
import math
import random

from sahneler import e, a, BW

BILGI = {"ad": "konser",
         "anlatir": "Renkli spot ışıkları dönen konser sahnesi, ön planda el sallayan kalabalık silüeti, notalar uçuşur",
         "kullan": "konser, festival, ünlü sanatçı haberi, albüm/şarkı, ödül töreni sahnesi",
         "kullanma": "vefat haberleri (sessiz ve sade kalmalı)"}


def ciz(tv, lt, sure, yazi, r):
    tv.dik((120, 300, 840, 340), 6, fill=(60, 60, 80, 255))
    renkler = [(255, 150, 40), (80, 200, 255), (255, 80, 160)]
    for k in range(3):
        aci = math.sin(lt * 1.6 + k * 2) * 0.5
        x0 = 220 + k * 260
        x1, x2 = x0 + 420 * math.sin(aci) - 90, x0 + 420 * math.sin(aci) + 90
        tv.poli([(x0, 0), (x1, 320), (x2, 320)], fill=a(renkler[k], 0.25))
        tv.elips((x0 - 16, -10, x0 + 16, 20), fill=renkler[k] + (255,))
    tv.elips((455, 220, 505, 270), fill=(30, 30, 40, 255))
    tv.dik((450, 268, 510, 330), 14, fill=(30, 30, 40, 255))
    rr = random.Random(8)
    for i in range(18):
        x = 30 + i * 52
        zip_ = 8 * abs(math.sin(lt * 5 + i))
        tv.elips((x - 22, 400 - zip_, x + 22, 444 - zip_), fill=(15, 15, 25, 255))
        tv.dik((x - 30, 440 - zip_, x + 30, 520), 16, fill=(15, 15, 25, 255))
        if i % 3 == 0:
            tv.cizgi([(x + 20, 450 - zip_), (x + 40, 370 - zip_ * 2)], 10, fill=(15, 15, 25, 255))
    for i in range(5):
        f = (lt * 0.5 + i / 5) % 1
        x = 200 + i * 150 + 30 * math.sin(lt * 2 + i)
        y = 300 - 260 * f
        tv.elips((x - 16, y - 10, x + 8, y + 10), fill=a((255, 255, 255), 1 - f))
        tv.cizgi([(x + 6, y), (x + 6, y - 50), (x + 26, y - 38)], 5, fill=a((255, 255, 255), 1 - f))


def SES(sure):
    """Kalabalık sesi ve uçan notalarda pop (15 Aralık 2026: eski kütüphane sahnelerine ses eklendi)."""
    return [(0.0, "alkis", 0.35, sure)] + [(0.4 + k * 0.5, "pop", 0.25) for k in range(int(sure / 0.5))]
