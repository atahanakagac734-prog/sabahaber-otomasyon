"""Şeffaf sandık; zarflar yay çizerek gelip yarıktan düşer, sandık sallanır, içi dolar."""
import math
import random

from sahneler import a, ease_in_out, ease_in, takip, ease_out
from _ortak import golge, BEYAZ, GRI, LACIVERT, TURUNCU

BILGI = {"ad": "oylama",
         "anlatir": "Şeffaf oy sandığı; farklı yönlerden gelen zarflar yay çizerek yarıktan içeri düşer, sandık her zarfta hafifçe sallanır, içi dolar (yazı sandığın önünde)",
         "kullan": "kulüp/federasyon genel kurulu ve başkanlık seçimi (TFF, kulüp kongresi), ödül oylaması, referandum dışı halk oylaması (ör. belediye anketi değil, resmi oylama)",
         "kullanma": "siyasi seçimler ve parti haberleri (siyasi haber yapılmaz), sonucu belli olmayan iddialar",
         "yazi": "sandığın önünde: 'OY', 'KONGRE' (en fazla 8); yoksa OY",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: zarflar ease_in_out ile yay çizerek gelir, yarıkta hızlanarak (ease_in) içeri düşer; sandık
her zarfta hafifçe yana sallanır (takip); içerideki yığın her zarfla biraz yükselir. Işık: tek odak yarık.
Kamera: yavaş yakınlaşma. Ses: her zarfta kağıt + pop, sonda zil."""

ZARFLAR = [(-1, 0.2), (1, 0.6), (-1, 1.0), (1, 1.4), (-1, 1.8)]


def _zarf(tv, x, y, aci, alfa=1.0):
    ca, sa = math.cos(aci), math.sin(aci)
    k = [(-46, -30), (46, -30), (46, 30), (-46, 30)]
    tv.poli([(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in k], fill=a(BEYAZ, alfa))
    tv.poli([(x + px * ca - py * sa, y + px * sa + py * ca) for px, py in ((-46, -30), (0, 4), (46, -30))],
            fill=a(GRI, alfa))


def ciz(tv, lt, sure, yazi, r):
    sal = sum(takip(lt, t0 + 0.75, 0.05, 5.0, 2.5) for _, t0 in ZARFLAR)
    cx, cy = 480, 330
    golge(tv, cx, 478, 200, 0.35)
    ca, sa = math.cos(sal), math.sin(sal)
    def d(x, y):
        return (cx + x * ca - y * sa, 470 + x * sa + y * ca)
    # sandığın şeffaf içi önce çizilir (ImageDraw yarı saydam boyayı karıştırmaz, üstüne yazar)
    tv.poli([d(-180, -300), d(180, -300), d(180, 0), d(-180, 0)], fill=a((170, 210, 255), 0.22))
    # içerideki yığın
    dolu = sum(1 for _, t0 in ZARFLAR if lt > t0 + 0.75)
    if dolu:
        h = 24 * dolu
        tv.poli([d(-160, -h), d(160, -h), d(160, 0), d(-160, 0)], fill=a((230, 232, 240), 1))
        for k in range(dolu):
            tv.cizgi([d(-150, -h + 12 + k * 24), d(150, -h + 16 + k * 24)], 2, fill=a(GRI, 1))
    # zarflar
    for i, (yon, t0) in enumerate(ZARFLAR):
        q = (lt - t0) / 0.5
        if q <= 0 or lt > t0 + 0.75:
            continue
        if q < 1:
            p = ease_in_out(q)
            x = cx + yon * (420 - 420 * p)
            y = 120 + 30 * math.sin(math.pi * p) - 80 * math.sin(math.pi * p) - 0 * p
            _zarf(tv, x, y, yon * (1 - p) * 1.2)
        else:
            g = ease_in((lt - t0 - 0.5) / 0.25)
            _zarf(tv, cx, 120 + 160 * g, 0, 1 - g * 0.5)
    # sandık (şeffaf)
    tv.poli([d(-180, -300), d(180, -300), d(180, 0), d(-180, 0)], outline=a((200, 225, 255), 1), width=5)
    tv.poli([d(-196, -330), d(196, -330), d(196, -296), d(-196, -296)], fill=a(LACIVERT, 1))
    tv.poli([d(-60, -320), d(60, -320), d(60, -306), d(-60, -306)], fill=a((10, 12, 20), 1))
    tv.poli([d(-100, -150), d(100, -150), d(100, -90), d(-100, -90)], fill=a(TURUNCU, 1))
    yx, yy = d(0, -120)
    tv.yazi((yx, yy), (yazi or "OY")[:8], 40, a((40, 24, 10), 1))


def SES(sure):
    out = []
    for _, t0 in ZARFLAR:
        out += [(t0, "kagit", 0.35), (t0 + 0.72, "pop", 0.4)]
    return out + [(2.7, "zil", 0.35)]
