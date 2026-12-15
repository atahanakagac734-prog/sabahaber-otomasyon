"""Fırlayan roket, duman ve yıldızlar."""
import math
import random

from sahneler import e, a, BW

BILGI = {"ad": "roket",
         "anlatir": "Yıldızlı gökyüzünde rampadan fırlayan roket, arkasında alev ve duman bulutları",
         "kullan": "uzay görevi, roket fırlatma, uydu, uzay keşfi, bilim haberi",
         "kullanma": "füze/silah haberleri, kaza ve patlamalar"}


def ciz(tv, lt, sure, yazi, r):
    rr = random.Random(2)
    for i in range(50):
        x, y = rr.uniform(0, BW), rr.uniform(0, 460)
        s = rr.uniform(1.5, 4) * (0.6 + 0.4 * math.sin(lt * 4 + i))
        tv.elips((x - s, y - s, x + s, y + s), fill=a((255, 255, 255), 0.8))
    tv.dik((380, 470, 580, 500), 4, fill=(90, 100, 120, 255))
    p = max(0.0, min(1.0, (lt - 0.4) / max(1.0, sure - 0.4)))
    y = 460 - 640 * p ** 2
    titre = 3 * math.sin(lt * 60) if lt > 0.2 else 0
    x = 480 + titre
    for k in range(10):
        f = (lt * 2 + k / 10) % 1
        dx = 160 * f * (1 if k % 2 else -1)
        tv.elips((480 + dx - 50 * f - 20, 480 - 20 * f - 20, 480 + dx + 50 * f + 20, 480 + 20 * f + 20),
                 fill=a((200, 200, 210), 0.6 * (1 - f)))
    tv.poli([(x - 18, y), (x, y + 60 + 30 * math.sin(lt * 30)), (x + 18, y)], fill=(255, 150, 40, 255))
    tv.dik((x - 30, y - 150, x + 30, y), 10, fill=(240, 242, 248, 255))
    tv.poli([(x - 30, y - 150), (x, y - 210), (x + 30, y - 150)], fill=(220, 38, 38, 255))
    tv.poli([(x - 30, y - 40), (x - 60, y + 5), (x - 30, y)], fill=(220, 38, 38, 255))
    tv.poli([(x + 30, y - 40), (x + 60, y + 5), (x + 30, y)], fill=(220, 38, 38, 255))
    tv.elips((x - 14, y - 120, x + 14, y - 92), fill=(80, 180, 255, 255))


def SES(sure):
    """Fırlatma gürültüsü."""
    return [(0.2, "gurleme", 0.6, max(1.0, sure - 0.2))]
