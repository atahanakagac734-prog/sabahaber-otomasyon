"""Roket motoru ateşleme: gövde, lüle, alev ve itki halkaları (soyut mühendislik çizimi, silah değil)."""
import math
import random

from sahneler import e, a, ease_in_out, ease_out, hazirlik, takip, BW, BH
from _ortak import yildizlar, parilti

BILGI = {"ad": "hibrit_motor",
         "anlatir": "Karanlıkta yatay duran roket motoru: gövde ışıkla dolar, kısa bir geri çekilmeden sonra ateşleme, lüleden alev ve itki halkaları, kıvılcımlar, gövde titreşir",
         "kullan": "roket/füze motoru geliştirme haberi, hibrit/yakıtlı itki sistemi, uzaya erişim motoru, motor test haberi",
         "kullanma": "patlama, kaza, saldırı haberi; motorun nasıl çalıştığını (yakıt türü) kaynakta yoksa anlatma",
         "yazi": "isteğe bağlı kısa etiket (en fazla 14 karakter), ör. 'HİBRİT MOTOR'",
         "odak": (0.72, 0.52)}

YONETIM = """Hareket: gövde ease-out ile soldan girer, ateşlemeden önce hafif geri çekilir (hazirlik), alev ease-in ile uzar, itki halkaları yavaşlayarak büyür.
Işık: tek parlak odak lülenin ağzındaki alev; gövde koyu gri, ışık sadece alev ve hale.
Kamera: sabit; sahneler.py yavaş yakınlaşma ekler.
Ses: ateşleme anında vizilti, ardından gurleme."""


def ciz(tv, lt, sure, yazi, r):
    yildizlar(tv, lt, 36, 5, 0, 200, 0.6)
    giris = ease_out(lt / 0.9)
    ates = max(0.0, min(1.0, (lt - 1.2) / 1.0))
    geri = hazirlik(min(1.0, max(0.0, (lt - 0.9) / 0.9)), geri=0.05) if lt < 1.8 else 1.0
    kx = (1 - giris) * -520 + (-14 * max(0.0, -geri) * 6 if lt < 1.4 else 0)
    titre = 2.2 * math.sin(lt * 70) * ates
    cy = 270 + titre
    # ateşleme ışığı hale (opak olmayan daireler önce çizilir, gövde üstüne biner)
    gx0, gx1 = 150 + kx, 560 + kx
    if ates > 0:
        fx = gx1 + 130
        for k2, (rr, c) in enumerate([(150, (90, 40, 20)), (112, (150, 70, 20)), (78, (230, 130, 30))]):
            tv.elips((fx - rr * ates * 0.9, cy - rr * ates * 0.8, fx + rr * ates * 0.9, cy + rr * ates * 0.8),
                     fill=a(c, 0.35 + 0.12 * k2))
    # lüle (koyu metal) ve gövde
    gx0, gx1 = 150 + kx, 560 + kx
    tv.poli([(gx1 - 10, cy - 56), (gx1 + 130, cy - 120), (gx1 + 130, cy + 120), (gx1 - 10, cy + 56)],
            fill=(88, 94, 108, 255))
    tv.poli([(gx1 + 6, cy - 46), (gx1 + 116, cy - 104), (gx1 + 116, cy + 104), (gx1 + 6, cy + 46)],
            fill=(52, 56, 68, 255))
    tv.dik((gx0, cy - 84, gx1, cy + 84), 22, fill=(200, 206, 218, 255))
    tv.dik((gx0, cy - 84, gx1, cy - 52), 18, fill=(228, 232, 240, 255))
    for k in range(4):
        x = gx0 + 70 + k * 105
        tv.dik((x, cy - 84, x + 10, cy + 84), 0, fill=(120, 128, 144, 255))
    tv.dik((gx0 + 30, cy + 20, gx0 + 150, cy + 44), 6, fill=(247, 147, 30, 255))   # turuncu şerit
    if ates > 0:
        fx = gx1 + 130
        # alev dilleri (ease-in ile uzar, titrer)
        rr_ = random.Random(int(lt * 24))
        uz = 340 * ease_out(ates)
        for kat, (boy, yuk, renk) in enumerate([(1.0, 62, (255, 120, 30)), (0.72, 44, (255, 190, 60)),
                                                (0.45, 26, (255, 245, 200))]):
            ub = uz * boy * (0.92 + 0.08 * rr_.random())
            tv.poli([(fx - 8, cy - yuk), (fx + ub * 0.55, cy - yuk * 0.55), (fx + ub, cy + rr_.uniform(-6, 6)),
                     (fx + ub * 0.55, cy + yuk * 0.55), (fx - 8, cy + yuk)], fill=a(renk, 0.95))
        # itki halkaları (soldan sağa genişleyen elmaslar)
        for k in range(5):
            f = ((lt * 1.1) + k / 5) % 1
            x = fx + 30 + 330 * f
            h = 26 + 30 * f
            tv.elips((x - 8, cy - h, x + 8, cy + h), outline=a((255, 220, 150), 0.7 * (1 - f)), width=3)
        # kıvılcımlar
        for k in range(16):
            f = ((lt * 1.6) + k / 16) % 1
            x = fx + 40 + 380 * f
            y = cy + math.sin(k * 5.3) * 80 * f
            s = 3.5 * (1 - f)
            tv.elips((x - s, y - s, x + s, y + s), fill=a((255, 210, 120), 0.9 * (1 - f)))
    # parıltı + etiket
    if ates > 0.6:
        parilti(tv, gx1 + 140, cy, 40 + 10 * math.sin(lt * 20), 0.9 * ates, (255, 250, 220))
    if yazi:
        p = e((lt - 1.8) / 0.4)
        if p > 0:
            tv.dik((gx0, 430, gx0 + 40 + 24 * len(yazi), 478), 14, fill=a((255, 150, 40), p))
            tv.yazi((gx0 + 20 + 12 * len(yazi), 454), yazi, 30, a((20, 20, 20), p))


def SES(sure):
    """Ateşleme vızıltısı ve motor gürlemesi."""
    return [(1.1, "vizilti", 0.4, 1.0), (1.2, "gurleme", 0.55, max(1.0, sure - 1.2))]
