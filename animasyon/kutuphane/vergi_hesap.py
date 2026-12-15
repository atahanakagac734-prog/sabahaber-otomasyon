"""Hesap makinesi: tuşlara sırayla basılır, ekranda yazı belirir, üstünden fiş uzar."""
import math

from sahneler import a, ease_out, asma, takip
from _ortak import golge, BEYAZ, GRI, TURUNCU, KOYU

BILGI = {"ad": "vergi_hesap",
         "anlatir": "Büyük hesap makinesi aşağıdan gelip oturur, tuşlar sırayla basılıp parlar, ekranda yazı belirir, makinenin üstünden fiş/makbuz uzar",
         "kullan": "vergi düzenlemesi, harç, KDV/ÖTV oranı, emlak vergisi, değerli konut vergisi, fatura hesaplama",
         "kullanma": "vergi kaçakçılığı ya da soruşturma, kişiye özel borç haberi",
         "yazi": "isteğe bağlı, ekranda görünür: kaynaktaki oran ya da tutar, '%20' (en fazla 9); yoksa 'VERGİ'",
         "odak": (0.45, 0.4)}

YONETIM = """Hareket: makine aşağıdan yükselip aşarak oturur (asma); her tuş basılınca aşağı iner ve yaylanarak
çıkar (takip); fiş ease_out ile uzar, ucu hafif kıvrılır. Işık: tek odak ekran. Kamera: yavaş yakınlaşma.
Ses: her tuşta bip, fişte kağıt, sonda kasa."""

BASIS = [(1, 2), (0, 1), (2, 0), (1, 1), (3, 3), (0, 3)]   # (sütun, satır) basılan tuşlar


def ciz(tv, lt, sure, yazi, r):
    p = asma(lt / 0.6, 0.6)
    oy = 400 * (1 - p)
    golge(tv, 430, 488, 190, 0.35)
    x0, y0, x1, y1 = 290, 120 + oy, 570, 490 + oy
    # fiş (makinenin arkasından yukarı uzar)
    f = ease_out((lt - 2.2) / 1.0)
    if f > 0:
        h = 150 * f
        tv.dik((340, y0 - h, 520, y0 + 10), 3, fill=a(BEYAZ, 1))
        for k in range(int(h / 26)):
            y = y0 - h + 18 + k * 26
            tv.cizgi([(356, y), (470 - (k * 23) % 50, y)], 4, fill=a((150, 155, 170), 1))
    tv.dik((x0, y0, x1, y1), 30, fill=a((52, 60, 90), 1), outline=a(GRI, 0.7), width=4)
    tv.dik((x0 + 26, y0 + 26, x1 - 26, y0 + 110), 12, fill=a((190, 225, 190), 1))
    metin = (yazi or "VERGİ")[:9]
    n = min(len(metin), int(max(0.0, lt - 0.8) / 0.22) + 1) if lt > 0.8 else 0
    tv.yazi((x1 - 44, y0 + 70), metin[:n], 54, a((30, 50, 30), 1), anchor="rm")
    basili = int((lt - 0.8) / 0.22) if lt > 0.8 else -1
    for sut in range(4):
        for sat in range(4):
            kx = x0 + 30 + sut * 58
            ky = y0 + 132 + sat * 56
            renk = TURUNCU if sut == 3 else (200, 206, 224)
            bas = 0.0
            for i, (bs, bt) in enumerate(BASIS):
                if (bs, bt) == (sut, sat):
                    t0 = 0.8 + i * 0.22
                    if t0 <= lt < t0 + 0.12:
                        bas = 5
                    elif lt >= t0 + 0.12:
                        bas = -abs(takip(lt, t0 + 0.12, 3, 8, 4))
                    if i == basili:
                        renk = (255, 220, 120)
            tv.dik((kx, ky + bas, kx + 46, ky + 44 + bas), 10, fill=a(renk, 1))


def SES(sure):
    return [(0.55, "kapi", 0.4)] + [(0.8 + i * 0.22, "bip", 0.35) for i in range(6)] + \
        [(2.2, "kagit", 0.45), (2.6, "kagit", 0.35), (3.1, "kasa", 0.5)]
