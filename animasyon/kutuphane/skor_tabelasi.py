"""Stadyum skor tabelası iner, ampuller yanar, skor rakamları döner tabela gibi çevrilir, düdük çalar."""
import math

from sahneler import a, asma, ease_out, takip, top_ciz
from _ortak import golge, BEYAZ, GRI, TURUNCU, KOYU, ALTIN, MAVI, KIRMIZI, kayan_yazi

BILGI = {"ad": "skor_tabelasi",
         "anlatir": "Stadyum skor tabelası yukarıdan inip sallanarak oturur, çevresindeki ampuller sırayla yanar, iki takımın renk bloklarının altında skor rakamları döner tabela gibi çevrilir (sadece sahne_yazi'deki son skor)",
         "kullan": "büyük maç sonucu (derbi, milli maç, Avrupa kupası, final), basketbol/voleybol maç sonucu",
         "kullanma": "sıradan lig maçı (maç kuralı), skor kesin değilse ya da maç sürüyorsa; ara skorları sırayla göstermez",
         "yazi": "kesin son skor: '2-1' (en fazla 7); yoksa '- -'",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: tabela iner, biraz aşar ve iplerinde sönümlü sallanır (asma + takip); ampuller soldan sağa
ease_out ile yanar; skor rakamları flap ile alttan gelir; ortadaki top kısa geri çekilip zıplar.
Işık: tek odak skor rakamları. Kamera: yavaş yakınlaşma. Ses: inişte gümleme, ampullerde tık, rakamlarda flap,
sonda hakem düdüğü."""


def ciz(tv, lt, sure, yazi, r):
    q = asma(lt / 0.6, 0.7)
    aci = takip(lt, 0.6, 0.05, 3.0, 1.4)
    oy = -440 * (1 - q)
    ca, sa = math.cos(aci), math.sin(aci)
    def d(x, y):
        return (480 + x * ca - y * sa, 60 + oy + x * sa + y * ca)
    tv.cizgi([(300, 0), d(-180, 0)], 4, fill=a(GRI, 1))
    tv.cizgi([(660, 0), d(180, 0)], 4, fill=a(GRI, 1))
    tv.poli([d(-330, 0), d(330, 0), d(330, 360), d(-330, 360)], fill=a((18, 20, 32), 1))
    tv.poli([d(-316, 14), d(316, 14), d(316, 346), d(-316, 346)], outline=a(GRI, 1), width=3)
    # ampuller
    for k in range(16):
        yan = ease_out((lt - 0.6 - k * 0.05) / 0.2)
        x, y = d(-300 + k * 40, 30)
        renk = ALTIN if (k + int(lt * 4)) % 2 or lt < 1.6 else (255, 240, 200)
        tv.elips((x - 9, y - 9, x + 9, y + 9), fill=a(renk if yan > 0.5 else (70, 70, 80), 1))
    # takım renk blokları (logo yok)
    for s, renk in ((-1, MAVI), (1, KIRMIZI)):
        x, y = d(s * 180, 100)
        tv.dik((x - 110, y - 30, x + 110, y + 30), 10, fill=a(renk, 1))
    skor = (yazi or "- -").replace(" ", "")
    if "-" in skor and len(skor) > 1:
        sol, sag = skor.split("-", 1)
    else:
        sol, sag = "-", "-"
    for i, (s, deger) in enumerate(((-1, sol or "-"), (1, sag or "-"))):
        x, y = d(s * 180, 235)
        tv.dik((x - 80, y - 85, x + 80, y + 85), 12, fill=a((40, 44, 60), 1))
        kayan_yazi(tv, x, y, "", deger[:3], ease_out((lt - 1.3 - i * 0.2) / 0.35), 130, (255, 220, 90))
    # ortadaki top
    h = -abs(math.sin(math.pi * max(0.0, lt - 1.9) * 1.6)) * 40 * math.exp(-max(0.0, lt - 1.9) * 1.2)
    x, y = d(0, 235 + h)
    top_ciz(tv, x, y, 28, max(0.0, lt - 1.9) * 4)


def SES(sure):
    return [(0.5, "kapi", 0.4)] + [(0.6 + k * 0.1, "tink", 0.15) for k in range(8)] + \
        [(1.3, "flap", 0.6), (1.5, "flap", 0.6), (1.95, "duduk", 0.5)]
