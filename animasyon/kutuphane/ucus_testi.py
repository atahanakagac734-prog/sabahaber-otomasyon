"""Uçuş testi: rampadan kalkan test aracı yay çizerek yükselir, telemetri noktaları ve yer istasyonu radarı."""
import math

from sahneler import e, a, ease_in_out, ease_out, hazirlik, takip, BW, BH
from _ortak import yildizlar, dondur, parilti, YESIL

BILGI = {"ad": "ucus_testi",
         "anlatir": "Gece gökyüzünde sol alttaki rampadan kalkan test aracı yay çizerek yükselir, arkasında iz ve telemetri noktaları kalır, yer istasyonunun radarı döner, sonda yeşil onay işareti belirir",
         "kullan": "roket/füze/uzay aracı uçuş testi haberi, başarılı test duyurusu, test atışı, uçuşlu test",
         "kullanma": "kaza, patlama, hedefe isabet ya da saldırı haberi; menzil/irtifa rakamı kaynakta yoksa rakam yazma",
         "yazi": "yok (yazı alınmaz)",
         "odak": (0.5, 0.35)}

YONETIM = """Hareket: kalkış ease-in ile yavaş başlar, yayın tepesinde yumuşar; kalkıştan önce kısa geri çekilme (hazirlik); iz noktaları yavaşça söner; onay işareti aşımla (asma) yerine oturur.
Işık: tek parlak odak aracın arkasındaki alev ve iz; yer istasyonu soluk yeşil.
Kamera: sabit, sahneler.py yavaş yakınlaşma ekler.
Ses: kalkışta gurleme, onay anında ping."""

BAS = (120, 440)
TEPE = (480, 110)
SON = (850, 330)


def yay(p):
    """0-1 ilerleme -> yay üstünde nokta ve teğet açısı (iki parçalı kuadratik eğri)."""
    x = BAS[0] + (SON[0] - BAS[0]) * p
    # parabol: tepe orta noktada
    t = p * 2 - 1
    y = TEPE[1] + (BAS[1] - TEPE[1]) * t * t
    dx = SON[0] - BAS[0]
    dy = (BAS[1] - TEPE[1]) * 2 * t * 2
    return x, y, math.atan2(dy, dx)


def ciz(tv, lt, sure, yazi, r):
    yildizlar(tv, lt, 44, 3, 0, 300, 0.7)
    # zemin ve rampa
    tv.dik((0, 470, BW, BH), 0, fill=(36, 44, 62, 255))
    tv.dik((BAS[0] - 50, 452, BAS[0] + 50, 472), 4, fill=(110, 118, 136, 255))
    # yer istasyonu radarı (sağ alt)
    cx, cy = 830, 462
    tv.dik((cx - 34, cy - 10, cx + 34, cy + 10), 3, fill=(70, 80, 100, 255))
    ang = lt * 2.2
    tv.poli([(cx, cy - 10), (cx + 70 * math.cos(ang) - 5, cy - 10 - 40 * abs(math.sin(ang))),
             (cx + 70 * math.cos(ang) + 5, cy - 10 - 40 * abs(math.sin(ang)))], fill=a(YESIL, 0.9))
    uc = max(0.0, min(1.0, (lt - 0.8) / max(1.0, sure - 0.8 - 0.9)))
    p = ease_in_out(uc) * 0.9 + 0.0
    kalk = hazirlik(min(1.0, max(0.0, lt / 0.7)), geri=0.04)
    # iz noktaları (sönen)
    n = 30
    for k in range(n):
        pk = p * k / n
        if pk <= 0:
            continue
        x, y, _ = yay(pk)
        f = k / n
        s = 2.2 + 3.2 * f
        tv.elips((x - s, y - s, x + s, y + s), fill=a((255, 190, 90), 0.15 + 0.7 * f))
    # telemetri halkaları (yayın üstünde sabit noktalar, araç geçince yanar)
    for k in range(1, 8):
        pk = k / 8 * 0.9
        x, y, _ = yay(pk)
        yan = 1.0 if p >= pk else 0.0
        tv.elips((x - 7, y - 7, x + 7, y + 7), outline=a(YESIL if yan else (90, 110, 140), 1.0), width=3)
        if yan:
            tv.elips((x - 3, y - 3, x + 3, y + 3), fill=a(YESIL, 1.0))
    # araç
    if lt > 0.4:
        x, y, ac = yay(p)
        if lt < 0.8:   # kalkış öncesi küçük geri çekilme/titreme
            x += 3 * math.sin(lt * 90)
        d = dondur(x, y + (1 - ease_out(min(1.0, lt / 0.8))) * 0, ac)
        alev = 24 + 14 * math.sin(lt * 40)
        tv.poli([d(-34, -9), d(-34 - alev, 0), d(-34, 9)], fill=(255, 160, 50, 255))
        tv.poli([d(-34, -5), d(-34 - alev * 0.55, 0), d(-34, 5)], fill=(255, 245, 210, 255))
        tv.poli([d(-30, -13), d(26, -13), d(46, 0), d(26, 13), d(-30, 13)], fill=(238, 240, 246, 255))
        tv.poli([d(-30, -13), d(-44, -26), d(-14, -13)], fill=(220, 60, 60, 255))
        tv.poli([d(-30, 13), d(-44, 26), d(-14, 13)], fill=(220, 60, 60, 255))
        tv.poli([d(26, -13), d(46, 0), d(26, 13)], fill=(220, 60, 60, 255))
    # onay işareti
    t0 = sure - 0.9
    if lt > t0:
        q = (lt - t0) / 0.5
        k = min(1.0, q)
        yar = 46 * (0.6 + 0.4 * (1 + 0.5 * math.sin(min(q, 2) * 3)) * ease_out(k))
        tv.elips((480 - yar, 250 - yar, 480 + yar, 250 + yar), fill=a(YESIL, 0.95))
        tv.cizgi([(458, 250), (474, 268), (506, 232)], 10, fill=(255, 255, 255, 255))


def SES(sure):
    """Kalkış gürlemesi, tepe noktasında telemetri bip'i, sonda onay ping'i."""
    return [(0.5, "gurleme", 0.5, max(1.0, sure * 0.6)), (sure * 0.5, "bip", 0.25), (max(0.5, sure - 0.9), "ping", 0.5)]
