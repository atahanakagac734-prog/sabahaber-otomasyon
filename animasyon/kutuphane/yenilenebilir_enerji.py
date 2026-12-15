"""Rüzgar türbinleri döner, güneş panelleri dizilir, enerji atımları kablolardan şehre akar."""
import math

from sahneler import a, ease_out, asma, takip, ease_in_out
from _ortak import golge, parilti, BEYAZ, GRI, ALTIN, MAVI

BILGI = {"ad": "yenilenebilir_enerji",
         "anlatir": "Tepede üç beyaz rüzgar türbini yavaşça hızlanarak döner, önde güneş panelleri sırayla eğilerek yerine oturur ve güneşte parlar, kablolarda sarı enerji atımları sağdaki şehir silüetine akar, şehrin pencereleri yanar",
         "kullan": "rüzgar/güneş enerjisi yatırımı, yenilenebilir enerji rekoru, elektrik üretimi verisi, iklim hedefleri, yeni santral açılışı",
         "kullanma": "elektrik kesintisi (elektrik_kesintisi), elektrik zammı tek başına (zam_etiketi ile birlikte kullan), nükleer santral",
         "yazi": "isteğe bağlı, kaynaktaki oran: '%45' (en fazla 6)",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: türbinler durağandan ease_out ile hızlanarak döner; paneller sırayla eğilip aşarak oturur
(asma); enerji atımları kablolarda ease_in_out ile akar; şehir pencereleri sırayla yanar. Işık: tek odak
güneş ve panellerin parıltısı. Kamera: yavaş yakınlaşma. Ses: hafif rüzgar, panellerde tık, akışta uğultu,
pencerelerde pop."""


def _turbin(tv, x, y, boy, aci):
    tv.poli([(x - 6, y), (x + 6, y), (x + 3, y - boy), (x - 3, y - boy)], fill=a(BEYAZ, 1))
    for k in range(3):
        t = aci + k * 2 * math.pi / 3
        ux, uy = x + boy * 0.55 * math.cos(t), y - boy + boy * 0.55 * math.sin(t)
        nx, ny = -math.sin(t) * 8, math.cos(t) * 8
        tv.poli([(x + nx, y - boy + ny), (ux, uy), (x - nx, y - boy - ny)], fill=a(BEYAZ, 1))
    tv.elips((x - 9, y - boy - 9, x + 9, y - boy + 9), fill=a(GRI, 1))


def ciz(tv, lt, sure, yazi, r):
    # güneş
    tv.elips((80, 40, 180, 140), fill=a(ALTIN, 1))
    tv.poli([(0, 520), (0, 330), (300, 280), (560, 320), (960, 300), (960, 520)], fill=a((50, 110, 70), 1))
    don = 1.8 * lt * ease_out(lt / 2.0)
    for k, (x, y, b) in enumerate(((330, 290, 190), (450, 305, 160), (560, 322, 130))):
        _turbin(tv, x, y, b, don * (1 + k * 0.15) + k)
    # paneller
    for k in range(4):
        q = asma((lt - 0.3 - k * 0.2) / 0.4, 0.8)
        if lt < 0.3 + k * 0.2:
            continue
        x = 90 + k * 110
        egim = 40 * q
        tv.dik((x + 40, 450 - egim * 0.3, x + 48, 480), 2, fill=a(GRI, 1))
        tv.poli([(x, 450), (x + 90, 450), (x + 100, 450 - egim), (x + 10, 450 - egim)], fill=a((40, 70, 160), 1))
        tv.cizgi([(x + 45, 450), (x + 55, 450 - egim)], 2, fill=a((130, 170, 240), 1))
        if lt > 1.4:
            f = (lt * 0.8 + k * 0.25) % 1
            parilti(tv, x + 70, 450 - egim * 0.8, 16 * math.sin(math.pi * f))
    # şehir
    bina = [(700, 300), (760, 250), (830, 320), (880, 270)]
    for i, (x, y) in enumerate(bina):
        tv.dik((x, y, x + 56, 480), 4, fill=a((40, 46, 70), 1))
        for j in range(int((480 - y) / 40)):
            yan = ease_out((lt - 1.8 - i * 0.15 - j * 0.05) / 0.2)
            tv.dik((x + 10, y + 12 + j * 40, x + 22, y + 26 + j * 40), 2, fill=a((255, 220, 120) if yan > 0.5 else (70, 76, 100), 1))
            tv.dik((x + 34, y + 12 + j * 40, x + 46, y + 26 + j * 40), 2, fill=a((255, 220, 120) if yan > 0.6 else (70, 76, 100), 1))
    # kablo ve atımlar
    kablo = [(520, 470), (620, 440), (700, 470)]
    tv.cizgi(kablo, 4, fill=a((30, 30, 40), 1))
    if lt > 1.0:
        for k in range(4):
            f = ease_in_out(((lt - 1.0) * 0.9 + k / 4) % 1)
            x = 520 + 180 * f
            y = 470 - 30 * math.sin(math.pi * f) if f < 0.56 else 440 + 30 * (f - 0.56) / 0.44
            tv.elips((x - 8, y - 8, x + 8, y + 8), fill=a(ALTIN, 1))
    if yazi:
        g = ease_out((lt - 2.2) / 0.4)
        if g > 0:
            tv.dik((380, 40, 580, 110), 20, fill=a((30, 36, 60), g), outline=a(ALTIN, g), width=4)
            tv.yazi((480, 75), yazi[:6], 44, a(BEYAZ, g))


def SES(sure):
    return [(0.0, "ruzgar", 0.25, sure)] + [(0.3 + k * 0.2 + 0.3, "tink", 0.25) for k in range(4)] + \
        [(1.0, "vizilti", 0.2, max(1.0, sure - 1.0)), (1.8, "pop", 0.3), (2.1, "pop", 0.3)]
