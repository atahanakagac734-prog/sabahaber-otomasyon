"""Altın külçeleri yukarıdan düşüp piramit gibi üst üste dizilir, tepedeki külçe parlar."""
import math

from sahneler import a, ease_in, takip, ease_out
from _ortak import parilti, golge, ALTIN, KOYU_ALTIN

BILGI = {"ad": "altin_kulce",
         "anlatir": "Altın külçeleri sırayla yukarıdan düşer, yere ağırca oturup hafif sekip 3-2-1 piramit olur, tepede parıltılar yanıp söner",
         "kullan": "gram/ons altın fiyatı (yükseliş ya da rekor), altın rezervi, altın ithalatı/ihracatı, Merkez Bankası altın verisi",
         "kullanma": "yatırım tavsiyesi ('altın al'), kuyumcu soygunu, fiyat yönü belli değilse tek başına yön anlatmaz",
         "yazi": "isteğe bağlı, kaynaktaki fiyat ya da oran: '3.250 ₺', '%2' (en fazla 10)",
         "odak": (0.5, 0.62)}

YONETIM = """Hareket: her külçe yerçekimiyle hızlanarak düşer (ease_in), çarpınca hafifçe sekip durur (takip);
0,3 sn arayla 6 külçe. Işık: tek odak piramidin tepesi, parıltılar orada. Kamera: yavaş yakınlaşma.
Ses: her çarpmada ağır metal tıngırtısı (tink + sek), tepede ping."""

YERLER = [(330, 470), (480, 470), (630, 470), (405, 400), (555, 400), (480, 330)]


def _kulce(tv, x, y, alfa=1.0):
    tv.poli([(x - 75, y), (x + 75, y), (x + 60, y - 48), (x - 60, y - 48)], fill=a(ALTIN, alfa))
    tv.poli([(x - 60, y - 48), (x + 60, y - 48), (x + 46, y - 70), (x - 46, y - 70)], fill=a((255, 226, 130), alfa))
    tv.poli([(x + 60, y - 48), (x + 75, y), (x + 68, y - 4), (x + 56, y - 46)], fill=a(KOYU_ALTIN, alfa))
    tv.cizgi([(x - 50, y - 38), (x + 10, y - 38)], 4, fill=a((255, 240, 190), alfa))


def ciz(tv, lt, sure, yazi, r):
    golge(tv, 480, 476, 260, 0.3)
    for i, (x, y) in enumerate(YERLER):
        t0 = 0.15 + i * 0.3
        q = (lt - t0) / 0.42
        if q <= 0:
            continue
        if q < 1:
            yy = -90 + (y + 90) * ease_in(q)
        else:
            yy = y - abs(takip(lt, t0 + 0.42, 14, 6.0, 3.0))
        _kulce(tv, x, yy)
    if lt > 2.1:
        for k, (dx, dy) in enumerate(((-40, -100), (50, -85), (0, -130))):
            f = (lt * 1.4 + k * 0.33) % 1
            parilti(tv, 480 + dx, 330 + dy, 26 * math.sin(math.pi * f), 0.95)
    if yazi:
        p = ease_out((lt - 2.3) / 0.4)
        if p > 0:
            w = 26 * len(yazi[:10]) + 50
            tv.dik((800 - w / 2, 150 - 34, 800 + w / 2, 150 + 34), 30, fill=a(ALTIN, p))
            tv.yazi((800, 150), yazi[:10], 42, a((40, 30, 10), p))


def SES(sure):
    out = []
    for i in range(6):
        t = 0.15 + i * 0.3 + 0.42
        out += [(t, "tink", 0.45), (t, "sek", 0.35)]
    return out + [(2.2, "ping", 0.35)]
