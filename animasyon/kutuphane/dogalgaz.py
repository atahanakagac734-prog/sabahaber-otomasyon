"""Doğalgaz: ocağın mavi alevi tutuşur, gaz sayacının rakamları döner, borudan alev ikonuna akış."""
import math

from sahneler import a, ease_out, asma, takip, ease_in_out
from _ortak import golge, kayan_yazi, BEYAZ, GRI, TURUNCU, KOYU, MAVI

BILGI = {"ad": "dogalgaz",
         "anlatir": "Ocak gözü tık sesiyle tutuşur ve mavi alevler titreyerek büyür; yanda sarı gaz sayacının çarkları döner, borudaki atımlar ocağa akar; sayacın penceresinde kaynaktaki tarife (yazı) belirir",
         "kullan": "doğalgaz zammı ya da indirimi (BOTAŞ tarifesi, yön için zam_etiketi/indirim_etiketi ile birlikte), kış tüketimi, doğalgaz aboneliği, yeni doğalgaz bağlantısı",
         "kullanma": "gaz kaçağı/patlama haberleri, enerji krizi paniği",
         "yazi": "sayaç penceresinde: '%25', '9,87 ₺' (en fazla 8); yoksa m³",
         "odak": (0.35, 0.5)}

YONETIM = """Hareket: kıvılcım iki kez çakar (hazırlık), alevler ease_out ile büyür ve düzensiz titrer; sayaç
çarkları ease_in_out ile döner; borudaki atımlar hızlanıp yavaşlar; sayaç penceresi yazıya kayarak geçer.
Işık: tek odak mavi alev. Kamera: yavaş yakınlaşma. Ses: çakmakta iki tık, tutuşmada pof (pat), alevde hafif
uğultu, sayaçta flap."""


def ciz(tv, lt, sure, yazi, r):
    golge(tv, 330, 486, 260, 0.35)
    # ocak
    tv.dik((80, 380, 580, 470), 14, fill=a((60, 64, 80), 1))
    tv.dik((80, 370, 580, 392), 8, fill=a(GRI, 1))
    cx, cy = 330, 360
    tv.elips((cx - 110, cy - 22, cx + 110, cy + 22), fill=a((40, 40, 48), 1))
    tv.elips((cx - 70, cy - 14, cx + 70, cy + 14), fill=a((80, 80, 90), 1))
    # kıvılcımlar
    for t0 in (0.3, 0.6):
        if t0 < lt < t0 + 0.1:
            for k in range(6):
                t = k * math.pi / 3
                tv.cizgi([(cx + 80 * math.cos(t) * 0.5, cy), (cx + 120 * math.cos(t), cy - 40 * abs(math.sin(t)) - 20)], 4,
                         fill=a((255, 240, 180), 1))
    b = ease_out((lt - 0.7) / 0.5)
    if b > 0:
        for k in range(12):
            t = k / 12 * 2 * math.pi
            x = cx + 82 * math.cos(t)
            y = cy + 16 * math.sin(t)
            h = (50 + 18 * math.sin(lt * (13 + k) + k)) * b
            tv.poli([(x - 12, y), (x, y - h), (x + 12, y)], fill=a((60, 120, 255), 1))
            tv.poli([(x - 6, y), (x, y - h * 0.55), (x + 6, y)], fill=a((170, 210, 255), 1))
    # boru
    tv.cizgi([(580, 420), (680, 420), (680, 330)], 16, fill=a(GRI, 1))
    if lt > 1.0:
        for k in range(3):
            f = ease_in_out(((lt - 1.0) * 0.7 + k / 3) % 1)
            if f < 0.5:
                x, y = 680, 330 + 90 * (f / 0.5)
            else:
                x, y = 680 - 100 * ((f - 0.5) / 0.5), 420
            tv.elips((x - 7, y - 7, x + 7, y + 7), fill=a((255, 220, 80), 1))
    # sayaç
    q = asma((lt - 0.2) / 0.5, 0.7)
    sy = 400 * (1 - q)
    tv.dik((620, 90 + sy, 880, 330 + sy), 20, fill=a((240, 200, 60), 1))
    tv.dik((650, 130 + sy, 850, 200 + sy), 10, fill=a(KOYU, 1))
    if lt < 2.0:
        for k in range(5):
            don = lt * (3 + k * 1.7)
            y = 165 + sy + 12 * math.sin(don)
            tv.yazi((675 + k * 37, y), str(int(don) % 10), 34, a(BEYAZ, max(0.2, math.cos(don))))
    else:
        kayan_yazi(tv, 750, 165 + sy, "", (yazi or "m³")[:8], ease_out((lt - 2.0) / 0.35), 46, (255, 230, 120))
    for k in range(2):
        x = 700 + k * 100
        aci = lt * (2 + k)
        tv.elips((x - 30, 230 + sy, x + 30, 290 + sy), fill=a((200, 160, 40), 1))
        tv.cizgi([(x, 260 + sy), (x + 26 * math.cos(aci), 260 + sy + 26 * math.sin(aci))], 5, fill=a(KOYU, 1))


def SES(sure):
    return [(0.3, "tink", 0.4), (0.6, "tink", 0.4), (0.7, "pat", 0.45), (0.75, "ruzgar", 0.2, max(1.0, sure - 0.8)),
            (0.25, "kapi", 0.3), (2.0, "flap", 0.5)]
