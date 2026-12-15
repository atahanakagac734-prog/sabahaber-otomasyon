"""Sallanan fiyat etiketi, eski fiyat çizilir, ok yukarı fırlar."""
import math

from sahneler import e, a

BILGI = {"ad": "zam_etiketi",
         "anlatir": "Sallanan fiyat etiketi; üstündeki çizgi silinir, yanında yeşil ok yukarı fırlar (yazı: kısa etiket, ör. ZAM, %25)",
         "kullan": "fiyat artışı, zam, ücret/tarife artışı, bilet fiyatı, harç",
         "kullanma": "indirim (indirim_etiketi gerekir), kur/borsa yorumu"}


def ciz(tv, lt, sure, yazi, r):
    aci = 0.18 * math.sin(lt * 3.2)
    cx, cy = 420, 290
    ca, sa = math.cos(aci), math.sin(aci)

    def d(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    tv.cizgi([(cx, 40), d(-150, -60)], 3, fill=(230, 230, 230, 255))
    tv.poli([d(-190, -60), d(150, -110), d(220, 0), d(150, 110), d(-190, 60)], fill=(255, 196, 46, 255))
    hx, hy = d(-150, -60)
    tv.elips((hx - 14, hy - 14, hx + 14, hy + 14), fill=(30, 36, 60, 255))
    tx, ty = d(10, 0)
    tv.yazi((tx, ty), (yazi or "₺")[:6], 76, (60, 40, 10, 255))
    p = e((lt - 0.6) / 0.4)
    if p > 0:
        x0, y0 = d(-120, 20)
        x1, y1 = d(-120 + 280 * p, -20)
        tv.cizgi([(x0, y0), (x1, y1)], 9, fill=(220, 38, 38, 255))
    q = e((lt - 1.1) / 0.5)
    if q > 0:
        ox, oy = 760, 420 - 300 * q
        tv.poli([(ox, oy - 70), (ox + 60, oy), (ox + 25, oy), (ox + 25, oy + 120), (ox - 25, oy + 120),
                 (ox - 25, oy), (ox - 60, oy)], fill=a((80, 220, 120), q))


def SES(sure):
    """Çizgi çekilirken cızık, ok fırlarken yükselen ton."""
    return [(0.0, "kagit", 0.35), (0.6, "cizik", 0.5), (1.1, "yukari", 0.55)]
