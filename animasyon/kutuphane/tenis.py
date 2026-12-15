"""Tenis: raket geri çekilip vurur, top fileyi aşarak kavis çizer, karşı tarafta sekip uzaklaşır."""
import math

from sahneler import a, ease_out, ease_in, ease_in_out, takip
from _ortak import golge, insan, BEYAZ, GRI

BILGI = {"ad": "tenis",
         "anlatir": "Yandan görünen mavi kort ve file; solda oyuncu silüeti raketi geri çekilip savrulur ve topa vurur, sarı top fileyi aşarak kavis çizer, karşı kortta ezilerek seker ve uzaklaşır, raket vuruştan sonra salınır",
         "kullan": "tenis turnuvası, Grand Slam, Türk tenisçinin galibiyeti/şampiyonluğu, sıralama rekoru",
         "kullanma": "masa tenisi/badminton (farklı spor), sakatlık haberi",
         "yazi": "yok",
         "odak": (0.5, 0.5)}

YONETIM = """Hareket: raket önce geri çekilir (hazırlık), hızla savrulur, vuruştan sonra salınım devam eder
(takip); top ease_out ile hız kaybeden bir kavis çizer, yere değince ezilir ve seker. Döngü 2,2 sn.
Işık: tek odak filenin üstü. Kamera: yavaş yakınlaşma. Ses: vuruşta raket sesi, sekmede top sesi."""

DONGU = 2.2


def ciz(tv, lt, sure, yazi, r):
    # yandan görünüş: kort zemini, ortada file
    tv.dik((0, 440, 960, 520), 0, fill=a((50, 110, 180), 1))
    tv.dik((0, 436, 960, 444), 0, fill=a(BEYAZ, 1))
    tv.dik((474, 300, 486, 440), 3, fill=a(GRI, 1))
    for k in range(8):
        tv.cizgi([(486, 316 + k * 15), (486 + 0, 316 + k * 15)], 1, fill=a(BEYAZ, 1))
    tv.dik((440, 310, 520, 440), 4, fill=a((230, 234, 242), 0.25))
    for k in range(9):
        tv.cizgi([(440, 314 + k * 14), (520, 314 + k * 14)], 2, fill=a((220, 225, 235), 1))
    for k in range(6):
        tv.cizgi([(440 + k * 16, 310), (440 + k * 16, 440)], 2, fill=a((220, 225, 235), 1))
    tv.dik((436, 302, 524, 314), 3, fill=a(BEYAZ, 1))
    t = lt % DONGU
    # oyuncu silüeti ve raket (geri çekilir, savurur, salınım sürer)
    if t < 0.3:      # hazırlık: raket biraz daha geri/aşağı iner
        aci = -1.2 - 0.35 * ease_in_out(t / 0.3)
    elif t < 0.5:    # savuruş: hızlanarak topa gelir
        aci = -1.55 + 1.75 * ease_in((t - 0.3) / 0.2)
    elif t < 0.8:    # vuruştan sonra yavaşlayarak yukarı devam eder
        aci = 0.2 + 0.9 * ease_out((t - 0.5) / 0.3)
    else:            # takip salınımı, sonra yavaşça başa döner
        aci = 1.1 + takip(t, 0.8, 0.25, 4.0, 2.0) - 2.3 * ease_in_out((t - 1.4) / 0.8)
    insan(tv, 120, 440, 2.4, GRI)
    px, py = 160, 270
    el = (px + 70 * math.cos(aci), py - 70 * math.sin(aci))
    tv.cizgi([(px - 10, py + 10), el], 16, fill=a(GRI, 1))
    ux, uy = el[0] + 110 * math.cos(aci), el[1] - 110 * math.sin(aci)
    tv.cizgi([el, ((el[0] + ux) / 2, (el[1] + uy) / 2)], 10, fill=a((40, 44, 60), 1))
    tv.elips((ux - 46, uy - 46, ux + 46, uy + 46), outline=a((230, 80, 60), 1), width=9)
    for k in range(-2, 3):
        tv.cizgi([(ux + k * 15, uy - 38), (ux + k * 15, uy + 38)], 2, fill=a(BEYAZ, 1))
    # top
    vur = 0.5
    if t < vur:
        bx, by = 337, 40 + 194 * ease_in(t / vur)
    else:
        f = ease_out((t - vur) / 0.95)
        if f < 1:
            bx = 337 + 463 * f
            by = 234 - 170 * math.sin(math.pi * f) + 186 * f
        else:
            g = min(1.0, (t - vur - 0.95) / 0.7)
            bx = 790 + 200 * g
            by = 420 - 140 * math.sin(math.pi * g)
    ez = 0.65 if vur + 0.9 < t < vur + 1.02 else 1.0
    golge(tv, bx, 442, 24, 0.3)
    tv.elips((bx - 22 / ez ** 0.5, by - 22 * ez, bx + 22 / ez ** 0.5, by + 22 * ez), fill=a((220, 240, 60), 1))
    tv.cizgi([(bx - 15, by - 10), (bx + 15, by + 10)], 3, fill=a(BEYAZ, 1))


def SES(sure):
    out = []
    t = 0.0
    while t < sure:
        out += [(t + 0.5, "sut", 0.55), (t + 1.45, "sek", 0.5)]
        t += DONGU
    return out
