"""Ev çizilir: çatı iner, ışıklar yanar, önündeki tabela ve kapıdaki anahtar sallanır."""
import math

from sahneler import a, asma, ease_out, takip
from _ortak import golge, BEYAZ, GRI, TURUNCU, KIRMIZI, ALTIN

BILGI = {"ad": "kira_ev",
         "anlatir": "Ev gövdesi yükselir, çatı yukarıdan inip oturur, pencerelerde ışık yanar; önündeki direğe çakılı tabela (KİRALIK/SATILIK) ve kapıdaki anahtar sallanır",
         "kullan": "kira artışı, kira sınırı, konut satışları, ev fiyatları, konut kredisi, sosyal konut, kentsel dönüşüm",
         "kullanma": "deprem hasarı, ev yangını, tahliye/icra gibi kişisel mağduriyet",
         "yazi": "tabelada görünür: 'KİRALIK', 'SATILIK', '%25' (en fazla 8); yoksa KİRALIK",
         "odak": (0.42, 0.5)}

YONETIM = """Hareket: gövde aşağıdan yükselip aşarak oturur, çatı yukarıdan iner ve hafif zıplar (asma);
pencereler sırayla yanar; tabela çakılınca sönümlü sallanır, anahtar kapıda sarkaç gibi sallanır (takip).
Işık: tek odak evin kapısı ve sıcak pencereler. Kamera: yavaş yakınlaşma. Ses: oturmada gümleme, pencerelerde
pop, tabelada damga, anahtarda tink."""


def ciz(tv, lt, sure, yazi, r):
    golge(tv, 420, 478, 230, 0.35)
    g = asma(lt / 0.55, 0.6)
    oy = 300 * (1 - g)
    tv.dik((250, 250 + oy, 590, 476), 6, fill=a((236, 226, 210), 1))
    c = asma((lt - 0.45) / 0.5, 0.8)
    if lt > 0.45:
        cy = -200 + 450 * c
        tv.poli([(220, cy + 4), (420, cy - 140), (620, cy + 4)], fill=a(KIRMIZI, 1))
        tv.dik((500, cy - 120, 540, cy - 40), 3, fill=a((150, 70, 60), 1))
    for i, (x0, y0) in enumerate(((280, 300), (480, 300))):
        yan = ease_out((lt - 1.0 - i * 0.2) / 0.25)
        tv.dik((x0, y0 + oy, x0 + 80, y0 + 70 + oy), 6, fill=a((90, 110, 140), 1))
        if yan > 0:
            tv.dik((x0 + 4, y0 + 4 + oy, x0 + 76, y0 + 66 + oy), 4, fill=a((255, 210, 110), yan))
        tv.cizgi([(x0 + 40, y0 + oy), (x0 + 40, y0 + 70 + oy)], 4, fill=a(BEYAZ, 1))
    tv.dik((385, 360 + oy, 455, 476), 6, fill=a((120, 80, 50), 1))
    tv.elips((440, 412 + oy, 450, 422 + oy), fill=a(ALTIN, 1))
    # anahtar kapı kolunda sarkaç gibi sallanır
    if lt > 1.2:
        aci = takip(lt, 1.2, 0.6, 1.6, 1.2)
        kx, ky = 445, 418
        ux, uy = kx + 40 * math.sin(aci), ky + 40 * math.cos(aci)
        tv.cizgi([(kx, ky), (ux, uy)], 3, fill=a(GRI, 1))
        tv.elips((ux - 10, uy, ux + 10, uy + 20), outline=a(ALTIN, 1), width=4)
        tv.cizgi([(ux, uy + 20), (ux, uy + 44)], 5, fill=a(ALTIN, 1))
    # tabela direği çakılır, tabela sallanır
    t = ease_out((lt - 1.5) / 0.3)
    if t > 0:
        aci = takip(lt, 1.8, 0.18, 3.0, 1.6)
        px = 760
        tv.dik((px - 8, 470 - 260 * t, px + 8, 476), 3, fill=a((150, 110, 70), 1))
        tx, ty = px, 470 - 230 * t
        ca, sa = math.cos(aci), math.sin(aci)
        def d(x, y):
            return (tx + x * ca - y * sa, ty + x * sa + y * ca)
        tv.poli([d(-130, 0), d(130, 0), d(130, 90), d(-130, 90)], fill=a(TURUNCU, 1), outline=a(BEYAZ, 1))
        yx, yy = d(0, 45)
        tv.yazi((yx, yy), (yazi or "KİRALIK")[:8], 44, a((40, 24, 10), 1))


def SES(sure):
    return [(0.45, "kapi", 0.45), (0.9, "kapi", 0.35), (1.05, "pop", 0.4), (1.25, "pop", 0.4), (1.2, "tink", 0.35),
            (1.75, "damga", 0.45)]
