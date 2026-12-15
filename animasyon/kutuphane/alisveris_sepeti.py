"""Alışveriş sepetine ürünler düşer, sepet her seferinde sallanır, yanından uzayan fiş çıkar."""
import math

from sahneler import a, ease_in, ease_out, takip, asma
from _ortak import ok, golge, BEYAZ, GRI, TURUNCU, YESIL, KIRMIZI, MAVI

BILGI = {"ad": "alisveris_sepeti",
         "anlatir": "Market arabasına süt, ekmek, elma ve yağ şişesi sırayla düşer, araba her düşüşte yaylanır; yanından fiş uzar, sonunda yeşil ok yukarı",
         "kullan": "enflasyon verisi (TÜİK), market/gıda fiyatları, mutfak masrafı, gıda zammı",
         "kullanma": "indirim ve fiyat düşüşü (ok yukarı bakar), yatırım yorumu",
         "yazi": "isteğe bağlı, kaynaktaki oran: '%3,1' (en fazla 7); fişin üstünde görünür",
         "odak": (0.42, 0.6)}

YONETIM = """Hareket: ürünler ease_in ile düşer, araba her inişte aşağı yaylanıp sönerek sallanır (takip);
fiş ease_out ile uzar; ok geri çekilip fırlar. Işık: odak arabanın içi. Kamera: yavaş yakınlaşma.
Ses: her üründe pop, fişte kağıt, sonda kasa çilingi ve yükselen ton."""

URUNLER = [(330, MAVI, "sut"), (420, (230, 170, 90), "ekmek"), (500, KIRMIZI, "elma"), (380, YESIL, "sise")]


def _urun(tv, x, y, renk, tur):
    if tur == "sut":
        tv.dik((x - 26, y - 80, x + 26, y), 6, fill=a(BEYAZ, 1))
        tv.poli([(x - 26, y - 80), (x, y - 104), (x + 26, y - 80)], fill=a(renk, 1))
        tv.dik((x - 26, y - 50, x + 26, y - 26), 0, fill=a(renk, 1))
    elif tur == "ekmek":
        tv.elips((x - 60, y - 44, x + 60, y), fill=a(renk, 1))
        for k in range(3):
            tv.cizgi([(x - 30 + k * 26, y - 36), (x - 16 + k * 26, y - 16)], 4, fill=a((170, 110, 50), 1))
    elif tur == "elma":
        tv.elips((x - 30, y - 58, x + 30, y), fill=a(renk, 1))
        tv.cizgi([(x, y - 56), (x + 6, y - 74)], 5, fill=a((90, 60, 30), 1))
        tv.elips((x + 6, y - 80, x + 26, y - 66), fill=a(YESIL, 1))
    else:
        tv.dik((x - 20, y - 100, x + 20, y), 10, fill=a((240, 200, 60), 1))
        tv.dik((x - 9, y - 124, x + 9, y - 96), 3, fill=a(renk, 1))
        tv.dik((x - 20, y - 66, x + 20, y - 34), 0, fill=a(renk, 1))


def ciz(tv, lt, sure, yazi, r):
    golge(tv, 420, 482, 200, 0.3)
    yay = 0.0
    for i in range(4):
        yay += takip(lt, 0.2 + i * 0.4 + 0.4, 10, 6.0, 3.0)
    oy = abs(yay)
    tv.poli([(250, 300 + oy), (590, 300 + oy), (560, 420 + oy), (290, 420 + oy)], fill=a(GRI, 0.3))
    # ürünler: sepetin saydam içinin üstüne, tellerin altına çizilir
    for i, (x, renk, tur) in enumerate(URUNLER):
        t0 = 0.2 + i * 0.4
        q = (lt - t0) / 0.4
        if q <= 0:
            continue
        hedef = 400 + oy
        y = -40 + (hedef + 40) * ease_in(min(1.0, q))
        _urun(tv, x, y, renk, tur)
    # araba
    tv.poli([(250, 300 + oy), (590, 300 + oy), (560, 420 + oy), (290, 420 + oy)], outline=a(GRI, 1), width=6)
    for k in range(1, 6):
        x = 250 + k * 57
        tv.cizgi([(x, 300 + oy), (x - 8 + k * 2, 420 + oy)], 3, fill=a(GRI, 1))
    tv.cizgi([(270, 360 + oy), (575, 360 + oy)], 3, fill=a(GRI, 1))
    tv.cizgi([(250, 300 + oy), (210, 250 + oy), (175, 250 + oy)], 7, fill=a(GRI, 1))
    tv.cizgi([(290, 420 + oy), (300, 450), (560, 450)], 6, fill=a(GRI, 1))
    for wx in (320, 530):
        tv.elips((wx - 22, 450, wx + 22, 494), fill=a((40, 44, 60), 1), outline=a(GRI, 1), width=4)
    # fiş
    p = ease_out((lt - 1.9) / 1.2)
    if p > 0:
        h = 300 * p
        tv.dik((650, 470 - h, 790, 470), 4, fill=a(BEYAZ, 1))
        for k in range(int(h / 34)):
            y = 470 - h + 24 + k * 34
            tv.cizgi([(668, y), (740 - (k * 17) % 40, y)], 4, fill=a((150, 155, 170), 1))
        tv.dik((650, 470 - h, 790, 470 - h + 8), 0, fill=a((200, 200, 210), 1))
        if yazi and p > 0.6:
            tv.yazi((720, 470 - h - 40), yazi[:7], 46, a(TURUNCU, (p - 0.6) / 0.4))
    q = asma((lt - 2.8) / 0.6, 0.9)
    if lt > 2.8:
        ok(tv, 870 + takip(lt, 3.4, 10, 4, 2.5), 430 - 80 * q, 200 * max(0.3, q), True, YESIL)


def SES(sure):
    return [(0.2 + i * 0.4 + 0.4, "pop", 0.55) for i in range(4)] + \
        [(1.9, "kagit", 0.5), (2.3, "kagit", 0.4), (2.8, "kasa", 0.6), (2.9, "yukari", 0.5)]
