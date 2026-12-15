"""Sismograf kağıdı akar, iğne önce sakin sonra büyük dalgalar çizer; yanda harita iğnesinden halkalar yayılır."""
import math

from sahneler import a, ease_out, asma, takip
from _ortak import golge, BEYAZ, GRI, KIRMIZI, TURUNCU, KOYU

BILGI = {"ad": "deprem",
         "anlatir": "Sismograf: kağıt şerit akar, iğne önce düz sonra büyüyen dalgalar çizip söner; sağda harita iğnesi düşer ve merkezinden halkalar yayılır, büyüklük kutusu belirir. Bina, yıkım ya da insan çizmez",
         "kullan": "AFAD/Kandilli'nin açıkladığı deprem (hasar ve can kaybı yoksa), deprem tatbikatı, deprem bölgesi/fay hattı açıklaması",
         "kullanma": "can kaybı ya da yıkım olan depremler (bu tür haber bültende seçilmez), deprem tahmini ve söylentiler",
         "yazi": "kaynaktaki büyüklük: '4,8' (en fazla 5); kutuda 'M 4,8' olarak görünür",
         "odak": (0.38, 0.5)}

YONETIM = """Hareket: şerit sabit hızda değil, başta yavaşça hızlanır; iğnenin genliği ease_out ile büyür sonra
sönümlenir (takip); harita iğnesi düşüp yaylanır (asma), halkalar ease_out ile açılır. Işık: tek odak iğnenin
ucu. Kamera: yavaş yakınlaşma, sarsıntı sadece çerçevede ve hafif. Ses: sarsıntıda derinden gümbürtü,
iğnede tıkırtı, iğne düşünce pop."""


def _genlik(t):
    if t < 0.6:
        return 4
    if t < 1.3:
        return 4 + 150 * ease_out((t - 0.6) / 0.7)
    return 154 * math.exp(-(t - 1.3) * 1.6) + 4


def ciz(tv, lt, sure, yazi, r):
    sars = 5 * math.sin(lt * 47) * max(0.0, _genlik(lt) - 10) / 150
    x0, x1, yo = 70 + sars, 600 + sars, 280
    tv.dik((x0, 90, x1, 470), 18, fill=a(BEYAZ, 1))
    for k in range(9):
        tv.cizgi([(x0 + 20, 110 + k * 44), (x1 - 20, 110 + k * 44)], 1, fill=a((215, 220, 230), 1))
    # kalem ucu x = 520; geçmiş çizgiyi sola akıt
    ux = 520 + sars
    hiz = 260
    pts = []
    for k in range(0, 120):
        tk = lt - k * 0.012
        if tk < 0:
            break
        x = ux - (lt - tk) * hiz
        if x < x0 + 10:
            break
        y = yo + _genlik(tk) * math.sin(tk * 38) * math.sin(tk * 11 + 0.4)
        pts.append((x, max(100, min(460, y))))
    if len(pts) > 1:
        tv.cizgi(pts, 4, fill=a(KIRMIZI, 1))
    if pts:
        tv.cizgi([(ux, 70), pts[0]], 5, fill=a(KOYU, 1))
        tv.elips((pts[0][0] - 8, pts[0][1] - 8, pts[0][0] + 8, pts[0][1] + 8), fill=a(KIRMIZI, 1))
    # harita iğnesi ve halkalar
    q = asma((lt - 1.0) / 0.5, 0.9)
    if lt > 1.0:
        px, py = 790, 330
        for k in range(3):
            f = ((lt - 1.4) * 0.7 + k / 3) % 1 if lt > 1.4 else 0
            w = 30 + 150 * ease_out(f)
            if lt > 1.4:
                tv.elips((px - w, py - w * 0.35, px + w, py + w * 0.35), outline=a(TURUNCU, 1 - f), width=5)
        iy = py - 400 * (1 - q)
        tv.elips((px - 40, iy - 120, px + 40, iy - 40), fill=a(KIRMIZI, 1))
        tv.poli([(px - 34, iy - 64), (px + 34, iy - 64), (px, iy)], fill=a(KIRMIZI, 1))
        tv.elips((px - 15, iy - 95, px + 15, iy - 65), fill=a(BEYAZ, 1))
    if yazi:
        g = ease_out((lt - 1.8) / 0.4)
        if g > 0:
            tv.dik((700, 120, 880, 200), 18, fill=a(KOYU, g), outline=a(TURUNCU, g), width=4)
            tv.yazi((790, 160), "M " + yazi[:5], 46, a(BEYAZ, g))


def SES(sure):
    return [(0.0, "tikirti", 0.15, min(sure, 3.0)), (0.6, "gumbur", 0.75, 2.2), (1.45, "pop", 0.4), (1.85, "bip", 0.3)]
