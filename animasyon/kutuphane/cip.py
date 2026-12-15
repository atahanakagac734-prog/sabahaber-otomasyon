"""Mikroçip: devre yolları kenarlardan çipe doğru ışıkla dolar, çip yukarıdan oturur ve parlar."""
import math

from sahneler import a, ease_in_out, ease_out, asma, takip
from _ortak import parilti, BEYAZ, GRI, TURUNCU, ALTIN, KOYU

BILGI = {"ad": "cip",
         "anlatir": "Yeşil devre kartı üstünde yollar kenarlardan merkeze doğru ışıkla dolar; siyah mikroçip yukarıdan inip yerine oturur, bacakları parlar, üstünde kısa yazı belirir, ışık atımları çipe akar",
         "kullan": "çip/yarı iletken üretimi, işlemci tanıtımı, yerli çip, çip yatırımı, telefon ve bilgisayar donanımı",
         "kullanma": "yazılım/uygulama haberi (telefon daha uygun), siber saldırı",
         "yazi": "çipin üstünde: '2nm', 'YERLİ' (en fazla 6); yoksa boş",
         "odak": (0.5, 0.5)}

YONETIM = """Hareket: yollar ease_in_out ile dolar (her yol farklı gecikmeyle); çip yukarıdan iner, biraz aşıp
oturur (asma), oturunca kart hafif titrer (takip); atımlar yollar boyunca hızlanıp yavaşlar. Işık: tek odak
çipin ortası. Kamera: yavaş yakınlaşma. Ses: elektrik uğultusu, yollarda bip, oturmada tık, sonda ping."""

YOLLAR = []
for _i in range(6):
    _y = 140 + _i * 48
    YOLLAR.append([(60, _y), (220, _y), (260, _y + (20 if _i < 3 else -20)), (380, _y + (20 if _i < 3 else -20))])
    YOLLAR.append([(900, _y), (740, _y), (700, _y - (20 if _i < 3 else -20)), (580, _y - (20 if _i < 3 else -20))])


def _kismi(pts, p):
    toplam = sum(math.dist(pts[k], pts[k + 1]) for k in range(len(pts) - 1))
    hedef = toplam * p
    out = [pts[0]]
    for k in range(len(pts) - 1):
        d = math.dist(pts[k], pts[k + 1])
        if hedef >= d:
            out.append(pts[k + 1])
            hedef -= d
        else:
            f = hedef / d if d else 0
            out.append((pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f))
            break
    return out


def ciz(tv, lt, sure, yazi, r):
    tit = takip(lt, 1.3, 4, 8, 6)
    tv.dik((30, 90 + tit, 930, 470 + tit), 20, fill=a((20, 80, 60), 1))
    for k, yol in enumerate(YOLLAR):
        yy = [(x, y + tit) for x, y in yol]
        tv.cizgi(yy, 6, fill=a((40, 120, 90), 1))
        p = ease_in_out((lt - 0.1 - (k % 6) * 0.08) / 0.9)
        if p > 0:
            tv.cizgi(_kismi(yy, p), 6, fill=a(ALTIN, 1))
        if lt > 1.5:
            f = ease_in_out(((lt - 1.5) * 0.8 + k * 0.13) % 1)
            x, y = _kismi(yy, f)[-1]
            tv.elips((x - 7, y - 7, x + 7, y + 7), fill=a((255, 250, 210), 1))
    # çip
    q = asma((lt - 0.8) / 0.5, 0.7)
    if lt > 0.8:
        oy = -400 * (1 - q) + tit
        x0, y0, x1, y1 = 380, 150 + oy, 580, 410 + oy
        for k in range(7):
            y = y0 + 25 + k * 34
            tv.dik((x0 - 22, y, x0, y + 14), 2, fill=a(GRI, 1))
            tv.dik((x1, y, x1 + 22, y + 14), 2, fill=a(GRI, 1))
        tv.dik((x0, y0, x1, y1), 14, fill=a((24, 26, 34), 1))
        tv.dik((x0 + 20, y0 + 20, x1 - 20, y1 - 20), 8, outline=a((70, 74, 90), 1), width=3)
        tv.elips((x0 + 26, y0 + 26, x0 + 42, y0 + 42), fill=a((70, 74, 90), 1))
        if yazi:
            tv.yazi(((x0 + x1) / 2, (y0 + y1) / 2), yazi[:6], 54, a(BEYAZ, ease_out((lt - 1.6) / 0.3)))
        if lt > 1.6:
            f = (lt * 1.1) % 1
            parilti(tv, x1 - 10, y0 + 10, 28 * math.sin(math.pi * f), 1, (255, 240, 180))


def SES(sure):
    return [(0.0, "vizilti", 0.3, sure)] + [(0.1 + k * 0.08, "bip", 0.15) for k in range(6)] + \
        [(1.3, "tink", 0.45), (1.3, "kapi", 0.25), (1.6, "ping", 0.35)]
