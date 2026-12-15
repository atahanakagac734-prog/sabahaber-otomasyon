"""Sözleşme kağıdı kayarak gelir, kalem imzayı çizer, yanında askıdaki forma sallanarak iner, onay işareti."""
import math

from sahneler import a, ease_out, ease_in_out, asma, takip
from _ortak import golge, BEYAZ, GRI, TURUNCU, KOYU, YESIL

BILGI = {"ad": "transfer_imza",
         "anlatir": "Sözleşme kağıdı masaya kayar, dolma kalem kağıdın altına el yazısı imza çizer; sağda askıdaki logosuz forma (sırtında isteğe bağlı numara) yukarıdan sallanarak iner, sonda yeşil onay işareti",
         "kullan": "resmileşmiş transfer, sözleşme imzası, sözleşme uzatma, yeni teknik direktörle imza (kulüp/KAP açıklaması varsa)",
         "kullanma": "transfer söylentisi ve görüşme aşaması (imza yoksa kullanma), ayrılık (ayrilik ya da forma_veda)",
         "yazi": "formanın sırt numarası: '10' (en fazla 2); yoksa numara yok",
         "odak": (0.35, 0.6)}

YONETIM = """Hareket: kağıt ease_out ile kayıp durur; kalem önce hafif kalkar (hazırlık), imzayı ease_in_out ile
çizer; forma askıda iner, durunca sönümlü sallanır (takip); onay işareti aşarak büyür (asma). Işık: tek odak
imza ucu. Kamera: yavaş yakınlaşma. Ses: kağıt, kalem cızırtısı, forma inerken kağıt, onayda ping."""


def _imza(p):
    pts = []
    n = 60
    for k in range(int(n * p) + 1):
        f = k / n
        x = 150 + 330 * f
        y = 400 - 28 * math.sin(f * 14) * (1 - f * 0.4) - 18 * math.sin(f * 5)
        pts.append((x, y))
    return pts


def ciz(tv, lt, sure, yazi, r):
    p = ease_out(lt / 0.6)
    ox = -500 * (1 - p)
    golge(tv, 320 + ox, 486, 230, 0.3)
    tv.poli([(110 + ox, 120), (540 + ox, 110), (550 + ox, 470), (120 + ox, 480)], fill=a(BEYAZ, 1))
    for k in range(6):
        y = 160 + k * 32
        tv.cizgi([(150 + ox, y), (500 + ox - (k * 37) % 90, y - 2)], 5, fill=a((190, 195, 210), 1))
    tv.cizgi([(150 + ox, 425), (500 + ox, 422)], 3, fill=a((150, 155, 170), 1))
    q = ease_in_out((lt - 0.8) / 1.2)
    if lt > 0.6:
        pts = _imza(q) if q > 0 else [(150, 400)]
        if len(pts) > 1:
            tv.cizgi([(x + ox, y) for x, y in pts], 6, fill=a((30, 60, 160), 1))
        x, y = pts[-1]
        kalk = -30 * (1 - ease_out((lt - 0.6) / 0.2)) if lt < 0.8 else (-40 * ease_out((lt - 2.0) / 0.4) if lt > 2.0 else 0)
        x, y = x + ox, y + kalk
        tv.poli([(x, y), (x + 14, y - 26), (x + 130, y - 150), (x + 150, y - 130), (x + 26, y - 14)], fill=a(KOYU, 1))
        tv.poli([(x, y), (x + 14, y - 26), (x + 26, y - 14)], fill=a((230, 200, 80), 1))
    # askıdaki forma
    g = asma((lt - 0.4) / 0.7, 0.7)
    if lt > 0.4:
        aci = takip(lt, 1.1, 0.16, 2.6, 1.4)
        fx, fy = 760, -320 + 400 * g
        ca, sa = math.cos(aci), math.sin(aci)
        def d(x, y):
            return (fx + x * ca - y * sa, fy + x * sa + y * ca)
        tv.cizgi([(760, 0), d(0, -30)], 3, fill=a(GRI, 1))
        tv.cizgi([d(0, -30), d(-90, 10), d(90, 10), d(0, -30)], 6, fill=a(GRI, 1))
        tv.poli([d(-60, 0), d(60, 0), d(130, 40), d(110, 100), d(80, 90), d(80, 260), d(-80, 260), d(-80, 90),
                 d(-110, 100), d(-130, 40)], fill=a(TURUNCU, 1))
        tv.poli([d(-24, 0), d(24, 0), d(0, 24)], fill=a((220, 110, 20), 1))
        if yazi:
            x, y = d(0, 150)
            tv.yazi((x, y), yazi[:2], 96, a(BEYAZ, 1))
    c = asma((lt - 2.2) / 0.5, 1.0)
    if lt > 2.2:
        s = max(0.0, c)
        tv.elips((440 - 54 * s, 200 - 54 * s, 440 + 54 * s, 200 + 54 * s), fill=a(YESIL, 1))
        tv.cizgi([(440 - 24 * s, 200), (440 - 6 * s, 218 * 1 + 0 * s), (440 + 28 * s, 180)], 10, fill=a(BEYAZ, 1))


def SES(sure):
    return [(0.0, "kagit", 0.45), (0.5, "kagit", 0.3), (0.8, "kalem", 0.5), (1.4, "kalem", 0.45), (2.25, "ping", 0.45)]
