"""Sevimli robot aşağıdan çıkar, anteni sallanır, gözlerini kırpar, kolunu kaldırıp el sallar."""
import math

from sahneler import a, asma, ease_out, takip, ease_in_out
from _ortak import golge, BEYAZ, GRI, TURUNCU, MAVI, KOYU

BILGI = {"ad": "robot",
         "anlatir": "Gri gövdeli sevimli robot aşağıdan yükselip aşarak oturur, anteni sallanır ve ucundaki ışık yanıp söner, gözleri kırpar, göğüs ışığı dolar, kolunu kaldırıp el sallar",
         "kullan": "robotik, insansı robot, fabrika otomasyonu, robot yarışması, teknoloji fuarı, öğrencilerin robot projesi",
         "kullanma": "işsizlik/korku dili ('robotlar işimizi alacak'), askeri robot ve silahlı dron",
         "yazi": "yok",
         "odak": (0.5, 0.42)}

YONETIM = """Hareket: robot aşağıdan yükselip aşar (asma); gövde durunca anten sönümlü sallanır (takip);
kol kaldırmadan önce hafif aşağı iner (hazırlık), sonra el sallama ease_in_out ile; göz kırpma hızlı kapan,
yavaş açıl. Işık: tek odak robotun yüzü. Kamera: yavaş yakınlaşma. Ses: yükselişte servo, antende tink,
el sallarken servo, göğüs ışığında bip."""


def ciz(tv, lt, sure, yazi, r):
    p = asma(lt / 0.7, 0.7)
    oy = 420 * (1 - p)
    cx = 480
    golge(tv, cx, 480, 150, 0.35)
    # gövde ve bacaklar
    tv.dik((cx - 70, 400 + oy, cx - 30, 480), 10, fill=a((150, 160, 185), 1))
    tv.dik((cx + 30, 400 + oy, cx + 70, 480), 10, fill=a((150, 160, 185), 1))
    tv.dik((cx - 120, 250 + oy, cx + 120, 420 + oy), 30, fill=a(GRI, 1))
    dol = ease_out((lt - 1.0) / 1.0)
    tv.dik((cx - 50, 300 + oy, cx + 50, 330 + oy), 10, fill=a(KOYU, 1))
    if dol > 0:
        tv.dik((cx - 46, 304 + oy, cx - 46 + 92 * dol, 326 + oy), 8, fill=a((90, 230, 140), 1))
    for k in range(3):
        tv.elips((cx - 40 + k * 40 - 8, 360 + oy, cx - 40 + k * 40 + 8, 376 + oy), fill=a(TURUNCU, 1))
    # sol kol sabit
    tv.cizgi([(cx - 120, 280 + oy), (cx - 160, 360 + oy)], 22, fill=a((150, 160, 185), 1))
    tv.elips((cx - 182, 350 + oy, cx - 138, 394 + oy), fill=a((150, 160, 185), 1))
    # sağ kol: hazırlık (aşağı) sonra el sallama
    if lt < 1.2:
        kol = -0.9 - 0.2 * math.sin(math.pi * max(0.0, (lt - 0.9) / 0.3)) * (lt > 0.9)
    else:
        kol = -1.1 + 2.3 * ease_out((lt - 1.2) / 0.4) + (0.35 * math.sin((lt - 1.6) * 9) if lt > 1.6 else 0)
    ox, oyy = cx + 120, 280 + oy
    ex, ey = ox + 90 * math.cos(kol), oyy - 90 * math.sin(kol)
    tv.cizgi([(ox, oyy), (ex, ey)], 22, fill=a((150, 160, 185), 1))
    tv.elips((ex - 24, ey - 24, ex + 24, ey + 24), fill=a((150, 160, 185), 1))
    # baş
    tv.dik((cx - 100, 110 + oy, cx + 100, 240 + oy), 36, fill=a(BEYAZ, 1))
    tv.dik((cx - 80, 130 + oy, cx + 80, 220 + oy), 28, fill=a((30, 40, 70), 1))
    kirp = 1.0
    for t0 in (1.5, 3.2):
        if t0 < lt < t0 + 0.25:
            u = (lt - t0) / 0.25
            kirp = 1 - math.sin(math.pi * u) if u < 0.4 else ease_in_out(u)
    for s in (-1, 1):
        gx = cx + s * 38
        h = 22 * max(0.12, kirp)
        tv.elips((gx - 20, 175 + oy - h, gx + 20, 175 + oy + h), fill=a((120, 220, 255), 1))
    tv.dik((cx - 30, 200 + oy, cx + 30, 208 + oy), 4, fill=a((120, 220, 255), 1))
    # anten: gövde durduktan sonra sallanır
    aci = takip(lt, 0.55, 0.45, 3.0, 2.0)
    ux, uy = cx + 70 * math.sin(aci), 110 + oy - 70 * math.cos(aci)
    tv.cizgi([(cx, 110 + oy), (ux, uy)], 6, fill=a(GRI, 1))
    yan = 0.4 + 0.6 * (math.sin(lt * 8) > 0)
    tv.elips((ux - 14, uy - 14, ux + 14, uy + 14), fill=a(TURUNCU if yan > 0.5 else (200, 110, 30), 1))


def SES(sure):
    out = [(0.0, "servo", 0.5), (0.6, "tink", 0.35), (1.0, "bip", 0.3), (1.2, "servo", 0.5)]
    t = 1.6
    while t < sure - 0.3:
        out.append((t, "servo", 0.25))
        t += 0.7
    return out
