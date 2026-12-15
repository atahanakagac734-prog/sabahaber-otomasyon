"""Sağlık: monitörde EKG çizgisi akar, her atımda kalp simgesi büyüyüp küçülür ve bip sesi gelir."""
import math

from sahneler import a, asma, ease_out
from _ortak import golge, BEYAZ, GRI, KIRMIZI, KOYU, YESIL

BILGI = {"ad": "ekg",
         "anlatir": "Hastane monitörü aşağıdan gelip oturur, ekranda yeşil EKG çizgisi düzenli atımlarla akar, yanda kırmızı kalp simgesi her atımda büyüyüp küçülür, köşede artı işareti",
         "kullan": "sağlık sistemi haberi (hastane açılışı, randevu sistemi, sağlık personeli düzenlemesi), Sağlık Bakanlığı resmi duyurusu, tıpta başarılı ameliyat haberi",
         "kullanma": "hastalık/ilaç iddiaları, salgın paniği, ölüm haberleri, ünlülerin sağlık durumu söylentisi",
         "yazi": "yok",
         "odak": (0.42, 0.45)}

YONETIM = """Hareket: monitör aşağıdan aşarak oturur (asma); çizgi düzenli ama her atımda sivri bir tepe; kalp
her atımda hızla büyür, yavaş küçülür (ease_out) ve biraz titreşir. Işık: tek odak çizginin ucu (parlak nokta).
Kamera: yavaş yakınlaşma. Ses: her atımda monitör bip'i."""

ATIM = 0.85


def _ekg(t):
    f = (t % ATIM) / ATIM
    if 0.30 < f < 0.34:
        return -20 * math.sin(math.pi * (f - 0.30) / 0.04)
    if 0.36 < f < 0.40:
        return 120 * math.sin(math.pi * (f - 0.36) / 0.04)
    if 0.40 < f < 0.44:
        return -50 * math.sin(math.pi * (f - 0.40) / 0.04)
    if 0.55 < f < 0.68:
        return 18 * math.sin(math.pi * (f - 0.55) / 0.13)
    return 0


def ciz(tv, lt, sure, yazi, r):
    p = asma(lt / 0.6, 0.6)
    oy = 400 * (1 - p)
    golge(tv, 400, 488, 260, 0.35)
    tv.dik((110, 90 + oy, 690, 440 + oy), 26, fill=a(GRI, 1))
    tv.dik((140, 120 + oy, 660, 400 + oy), 14, fill=a((12, 22, 26), 1))
    for k in range(1, 6):
        tv.cizgi([(140, 120 + oy + k * 46), (660, 120 + oy + k * 46)], 1, fill=a((25, 55, 45), 1))
    for k in range(1, 11):
        tv.cizgi([(140 + k * 52, 120 + oy), (140 + k * 52, 400 + oy)], 1, fill=a((25, 55, 45), 1))
    tv.dik((380, 440 + oy, 420, 480), 4, fill=a(GRI, 1))
    if lt > 0.5:
        ux = 600
        pts = []
        for k in range(160):
            tk = lt - k * 0.012
            if tk < 0.5:
                break
            x = ux - (lt - tk) * 380
            if x < 150:
                break
            pts.append((x, 280 + oy - _ekg(tk)))
        if len(pts) > 1:
            tv.cizgi(pts, 5, fill=a(YESIL, 1))
            x, y = pts[0]
            tv.elips((x - 9, y - 9, x + 9, y + 9), fill=a((220, 255, 220), 1))
    # kalp
    f = ((lt - 0.5) % ATIM) / ATIM if lt > 0.5 else 1
    s = 1 + 0.25 * (math.exp(-max(0.0, f - 0.37) * 12) if f > 0.36 else 0)
    cx, cy = 820, 230
    rr = 46 * s * ease_out((lt - 0.3) / 0.4)
    if rr > 1:
        tv.elips((cx - rr * 1.9, cy - rr * 1.2, cx, cy + rr * 0.6), fill=a(KIRMIZI, 1))
        tv.elips((cx, cy - rr * 1.2, cx + rr * 1.9, cy + rr * 0.6), fill=a(KIRMIZI, 1))
        tv.poli([(cx - rr * 1.85, cy - rr * 0.1), (cx + rr * 1.85, cy - rr * 0.1), (cx, cy + rr * 2.0)], fill=a(KIRMIZI, 1))
    tv.dik((630, 130 + oy, 650, 180 + oy), 3, fill=a(KIRMIZI, 1))
    tv.dik((615, 145 + oy, 665, 165 + oy), 3, fill=a(KIRMIZI, 1))


def SES(sure):
    out = []
    t = 0.5 + 0.37 * ATIM
    while t < sure:
        out.append((t, "bip", 0.4))
        t += ATIM
    return out
