"""Voleybol: oyuncu çömelip sıçrar, kolunu savurup smaç vurur, top fileyi aşıp karşı sahaya çarpar."""
import math

from sahneler import a, ease_out, ease_in, hazirlik, takip
from _ortak import golge, insan, BEYAZ, GRI, TURUNCU, ALTIN, MAVI

BILGI = {"ad": "voleybol",
         "anlatir": "Yandan görünen voleybol sahası ve yüksek file; oyuncu silüeti çömelip sıçrar, kolunu savurup smaç vurur, sarı-mavi top fileyi aşıp karşı sahaya çarpar, çarptığı yerde halka açılır",
         "kullan": "voleybol haberleri (Filenin Sultanları/Efeleri, kulüp voleybolu, CEV/FIVB turnuvaları, şampiyonluk)",
         "kullanma": "plaj voleybolu dışı başka spor, sakatlık haberi",
         "yazi": "yok",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: oyuncu önce çömelir (hazırlık), ease_out ile sıçrar, tepede kol geri gidip hızla iner
(smaç), iniş yerçekimiyle hızlanır, yere değince dizler bükülür; top ease_in ile hızlanarak iner, çarpınca
halka. Döngü 2,4 sn. Işık: tek odak filenin tepesi. Kamera: yavaş yakınlaşma. Ses: smaçta vuruş, yerde sekme,
arada kısa alkış."""

DONGU = 2.4


def ciz(tv, lt, sure, yazi, r):
    tv.dik((0, 450, 960, 520), 0, fill=a((230, 140, 60), 1))
    tv.dik((0, 446, 960, 454), 0, fill=a(BEYAZ, 1))
    tv.dik((470, 180, 482, 450), 3, fill=a(GRI, 1))
    tv.dik((440, 200, 520, 300), 0, fill=a((30, 34, 50), 1))
    for k in range(7):
        tv.cizgi([(440, 204 + k * 14), (520, 204 + k * 14)], 2, fill=a((210, 215, 230), 1))
    for k in range(6):
        tv.cizgi([(440 + k * 16, 200), (440 + k * 16, 300)], 2, fill=a((210, 215, 230), 1))
    tv.dik((436, 192, 524, 204), 3, fill=a(BEYAZ, 1))
    t = lt % DONGU
    # oyuncu: çömel - sıçra - smaç - in
    if t < 0.35:
        y = 450
        cok = 18 * math.sin(math.pi * t / 0.35)
    elif t < 0.85:
        y = 450 - 140 * ease_out((t - 0.35) / 0.5)
        cok = 0
    elif t < 1.35:
        y = 310 + 140 * ease_in((t - 0.85) / 0.5)
        cok = 0
    else:
        y = 450
        cok = 14 * math.exp(-(t - 1.35) * 6)
    kol = 2.0 if t < 0.8 else (2.0 - 2.3 * ease_out((t - 0.8) / 0.12) if t < 0.92 else -0.3 + takip(t, 0.92, 0.4, 4, 2))
    golge(tv, 300, 452, 50 * (1 - (450 - y) / 400), 0.3)
    insan(tv, 300, y + cok, 1.7, GRI, 1.0, sol_kol=2.2, sag_kol=kol)
    # top
    vur = 0.85
    if t < vur:
        bx, by = 398, 20 + 154 * ease_in(t / vur)
    else:
        f = (t - vur) / 0.45
        if f < 1:
            bx = 398 + 342 * f
            by = 174 + 276 * ease_in(f)
        else:
            g = min(1.0, (t - vur - 0.45) / 0.8)
            bx = 740 + 180 * g
            by = 430 - 100 * math.sin(math.pi * g) * (1 - g * 0.3)
            h = min(1.0, (t - vur - 0.45) / 0.5)
            w = 30 + 90 * ease_out(h)
            tv.elips((740 - w, 450 - w * 0.15, 740 + w, 450 + w * 0.15), outline=a(BEYAZ, 1 - h), width=4)
    tv.elips((bx - 26, by - 26, bx + 26, by + 26), fill=a(ALTIN, 1))
    tv.cizgi([(bx - 26, by), (bx + 26, by)], 6, fill=a(MAVI, 1))
    tv.cizgi([(bx, by - 26), (bx - 8, by + 26)], 5, fill=a(MAVI, 1))


def SES(sure):
    out = []
    t = 0.0
    while t < sure:
        out += [(t + 0.86, "sut", 0.7), (t + 1.3, "sek", 0.55)]
        t += DONGU
    return out + [(1.5, "alkis", 0.3, 1.2)]
