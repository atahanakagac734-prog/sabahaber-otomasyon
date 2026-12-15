"""Vapur dalgalar üstünde sallanarak geçer, bacasından duman çıkar, martılar kanat çırpar, düdük çalar."""
import math

from sahneler import a, ease_in_out, takip
from _ortak import BEYAZ, GRI, TURUNCU, KOYU

BILGI = {"ad": "vapur",
         "anlatir": "Katmanlı dalgalar arasında beyaz yolcu vapuru soldan sağa ağır ağır geçer, burnu dalgaya göre inip kalkar, bacasından duman halkaları yükselir, iki martı kanat çırparak uçar, vapur düdüğü",
         "kullan": "vapur/deniz otobüsü seferleri, yeni iskele, deniz ulaşımı ücreti, feribot hattı, Boğaz'da ulaşım düzenlemesi",
         "kullanma": "batma/deniz kazası, fırtınada mahsur kalan gemi, göçmen teknesi haberleri",
         "yazi": "yok",
         "odak": (0.5, 0.5)}

YONETIM = """Hareket: vapur ease_in_out ile geçer (hızlanır, ortada sabit, yavaşlar); gövde dalgayla inip kalkar
ve hafif yalpalar; duman halkaları yükseldikçe büyüyüp söner; martı kanatları farklı hızda çırpar. Işık: tek
odak vapurun üst güvertesi. Kamera: yavaş yakınlaşma. Ses: sürekli dalga, ortada vapur düdüğü."""


def _dalga(tv, y, lt, hiz, renk, genlik=10):
    pts = [(0, 520)]
    for x in range(0, 961, 24):
        pts.append((x, y + genlik * math.sin(x / 60 + lt * hiz)))
    pts.append((960, 520))
    tv.poli(pts, fill=a(renk, 1))


def ciz(tv, lt, sure, yazi, r):
    _dalga(tv, 380, lt, 1.6, (40, 90, 150), 12)
    p = ease_in_out(lt / max(4.0, sure))
    x = -260 + 1200 * p
    y = 380 + 8 * math.sin(x / 60 + lt * 1.6)
    yal = 0.03 * math.sin(lt * 1.6 + 0.8)
    ca, sa = math.cos(yal), math.sin(yal)
    def d(px, py):
        return (x + px * ca - py * sa, y + px * sa + py * ca)
    # duman
    for k in range(6):
        f = (lt * 0.5 + k / 6) % 1
        bx, by = d(-10, -190)
        s = 14 + 40 * f
        tv.elips((bx - 30 * f - s, by - 200 * f - s, bx - 30 * f + s, by - 200 * f + s), fill=a((220, 224, 232), 0.7 * (1 - f)))
    tv.poli([d(-230, -40), d(220, -40), d(260, -90), d(-250, -80), d(-250, -40)], fill=a(BEYAZ, 1))
    tv.poli([d(-230, -10), d(210, -10), d(220, -40), d(-230, -40)], fill=a(KOYU, 1))
    tv.poli([d(-180, -80), d(150, -80), d(150, -140), d(-180, -140)], fill=a(BEYAZ, 1))
    for k in range(7):
        px = -165 + k * 44
        tv.poli([d(px, -128), d(px + 30, -128), d(px + 30, -104), d(px, -104)], fill=a((120, 170, 210), 1))
    tv.poli([d(-120, -140), d(90, -140), d(90, -170), d(-120, -170)], fill=a((235, 238, 245), 1))
    tv.poli([d(-30, -170), d(10, -170), d(10, -200), d(-30, -200)], fill=a(KOYU, 1))
    tv.poli([d(-30, -186), d(10, -186), d(10, -178), d(-30, -178)], fill=a(TURUNCU, 1))
    _dalga(tv, 420, lt, 2.2, (50, 110, 180), 10)
    _dalga(tv, 470, lt, 2.8, (70, 140, 210), 8)
    # martılar
    for k, (mx0, my, hz) in enumerate(((100, 120, 7), (700, 90, 9))):
        mx = (mx0 + lt * (60 + 20 * k)) % 1000 - 20
        kan = 0.7 * math.sin(lt * hz + k)
        tv.cizgi([(mx - 30, my - 14 * kan), (mx, my), (mx + 30, my - 14 * kan)], 5, fill=a(BEYAZ, 1))


def SES(sure):
    return [(0.0, "dalga", 0.45, sure), (min(1.8, sure * 0.4), "korna", 0.45)]
