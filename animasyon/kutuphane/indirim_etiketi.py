"""Sallanan kırmızı indirim etiketi, eski fiyat çizilir, mavi ok aşağı iner."""
import math

from sahneler import a, ease_out, hazirlik, takip
from _ortak import ok, BEYAZ, KIRMIZI

BILGI = {"ad": "indirim_etiketi",
         "anlatir": "İpine asılı kırmızı fiyat etiketi sallanarak iner, üstündeki çizgi çekilir, yanında mavi ok aşağı iner (yazı: İNDİRİM, %20 gibi)",
         "kullan": "indirim, fiyat düşüşü, kampanya, vergi/harç indirimi, akaryakıt indirimi",
         "kullanma": "zam ve fiyat artışı (zam_etiketi), reklam gibi görünecek tek marka kampanyası",
         "yazi": "kısa etiket: 'İNDİRİM', '%20' (en fazla 7); yoksa ₺",
         "odak": (0.45, 0.55)}

YONETIM = """Hareket: etiket yukarıdan iner, ipinde sönümlü sallanır (takip); çizgi ease_out ile çekilir; ok
önce hafif yukarı kalkar (hazırlık) sonra aşağı iner ve aşar. Işık: tek odak etiketin yazısı.
Kamera: yavaş yakınlaşma. Ses: inişte kağıt, çizgide cızık, okta alçalan ton."""


def ciz(tv, lt, sure, yazi, r):
    inis = ease_out(lt / 0.6)
    aci = takip(lt, 0.6, 0.3, 2.2, 1.1) + 0.04 * math.sin(lt * 2.0)
    cx, cy = 430, 290 - 300 * (1 - inis)
    ca, sa = math.cos(aci), math.sin(aci)
    def d(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    tv.cizgi([(cx - 80, 0), d(-150, -40)], 3, fill=a((230, 230, 230), 1))
    tv.poli([d(-190, -80), d(160, -80), d(230, 0), d(160, 80), d(-190, 80)], fill=a(KIRMIZI, 1))
    tv.poli([d(-178, -68), d(154, -68), d(214, 0), d(154, 68), d(-178, 68)], outline=a(BEYAZ, 1), width=3)
    hx, hy = d(-150, -40)
    tv.elips((hx - 14, hy - 14, hx + 14, hy + 14), fill=(30, 36, 60, 255))
    t = (yazi or "₺")[:7]
    tx, ty = d(10, 0)
    tv.yazi((tx, ty), t, 66 if len(t) > 4 else 80, a(BEYAZ, 1))
    p = ease_out((lt - 0.9) / 0.4)
    if p > 0:
        x0, y0 = d(-130, 30)
        x1, y1 = d(-130 + 300 * p, -30)
        tv.cizgi([(x0, y0), (x1, y1)], 9, fill=a((255, 230, 120), 1))
    if lt > 1.3:
        q = hazirlik((lt - 1.3) / 0.8, 0.12, 0.8)
        ok(tv, 790, 120 + 160 * q, 220 * min(1.0, 0.4 + 0.6 * q), False, (80, 190, 255))


def SES(sure):
    return [(0.1, "kagit", 0.45), (0.9, "cizik", 0.5), (1.45, "asagi", 0.55)]
