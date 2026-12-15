"""Yolda bariyer, yanıp sönen uyarı lambası ve yavaşlayan araçlar."""
import math

from sahneler import e, a, BW

BILGI = {"ad": "yol_kapali",
         "anlatir": "Yolun ortasında kırmızı-beyaz bariyer, yanıp sönen turuncu lamba, araçlar yavaşlayıp durur (yazı: YOL KAPALI vb.)",
         "kullan": "yolların ulaşıma kapanması, kar/yol çalışması nedeniyle trafik düzenlemesi, köprü kapanması",
         "kullanma": "trafik kazaları"}


def _araba(tv, x, y, renk):
    tv.dik((x - 80, y - 40, x + 80, y), 14, fill=renk + (255,))
    tv.dik((x - 50, y - 70, x + 40, y - 38), 12, fill=renk + (255,))
    tv.dik((x - 40, y - 64, x + 30, y - 42), 6, fill=(170, 210, 240, 255))
    for wx in (x - 50, x + 50):
        tv.elips((wx - 20, y - 20, wx + 20, y + 20), fill=(30, 30, 35, 255))


def ciz(tv, lt, sure, yazi, r):
    tv.dik((0, 430, BW, 520), 0, fill=(70, 72, 80, 255))
    for k in range(8):
        x = k * 130
        tv.dik((x, 472, x + 70, 480), 0, fill=(240, 240, 240, 200))
    # bariyer
    tv.dik((560, 300, 600, 480), 4, fill=(220, 220, 225, 255))
    tv.dik((820, 300, 860, 480), 4, fill=(220, 220, 225, 255))
    for k in range(8):
        tv.dik((540 + k * 42, 330, 540 + k * 42 + 42, 380), 0,
               fill=((220, 38, 38) if k % 2 else (245, 245, 245)) + (255,))
    yan = 0.5 + 0.5 * math.sin(lt * 8)
    tv.elips((560, 260, 600, 300), fill=a((255, 150, 40), 0.4 + 0.6 * yan))
    tv.elips((820, 260, 860, 300), fill=a((255, 150, 40), 1 - 0.6 * yan))
    for i, renk in enumerate([(80, 140, 220), (240, 200, 60)]):
        hedef = 440 - i * 200
        p = e((lt - i * 0.4) / 1.4)
        _araba(tv, -200 + (hedef + 200) * p, 462, renk)
    tv.yazi((700, 210), (yazi or "YOL KAPALI")[:12], 44, a((255, 255, 255), e((lt - 1.0) / 0.4)))


def SES(sure):
    """Uyarı lambası bip'leri, araçlar dururken motor, yazıda damga."""
    return [(0.0, "motor", 0.3, 1.4)] + [(0.2 + k * 0.4, "bip", 0.2) for k in range(int(sure / 0.4))] + [(1.0, "damga", 0.4)]
