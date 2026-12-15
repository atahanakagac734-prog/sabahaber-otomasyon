"""Soğuk hava: termometrenin mavi sıvısı düşer, büyük kar kristali dönerek açılır, köşelerde buz örer."""
import math

from sahneler import a, ease_in_out, ease_out, asma, takip
from _ortak import BEYAZ, GRI, KOYU, MAVI

BILGI = {"ad": "soguk_hava",
         "anlatir": "Termometrenin sıvısı aşağı iner ve rengi maviye döner; yanında büyük kar kristali dönerek açılır, kenarlardan buz kristalleri büyür, soğuk rüzgar çizgileri (yazı: derece, ör. -8°C)",
         "kullan": "soğuk hava dalgası, sıcaklıkların düşmesi, don ve buzlanma uyarısı, zirai don",
         "kullanma": "kar yağışı ve kar tatili (kar / okul_tatil daha uygun), sıcak hava (sicaklik_artis)",
         "yazi": "kaynaktaki derece: '-8°C' (en fazla 6)",
         "odak": (0.4, 0.5)}

YONETIM = """Hareket: termometre sıvısı ease_in_out ile iner, en altta hafif aşıp geri döner (asma); kristal
dönerek büyür, ease_out ile durur, sonra çok yavaş döner; buz kristalleri köşelerden ease_out ile uzar.
Işık: tek odak kristalin merkezi (soğuk beyaz). Kamera: yavaş yakınlaşma. Ses: hafif rüzgar, sıvı düşerken
alçalan ton, kristal açılırken tınlama."""


def _kristal(tv, cx, cy, r, aci, alfa=1.0):
    for k in range(6):
        t = aci + k * math.pi / 3
        ux, uy = cx + r * math.cos(t), cy + r * math.sin(t)
        tv.cizgi([(cx, cy), (ux, uy)], 9, fill=a(BEYAZ, alfa))
        for f in (0.45, 0.72):
            bx, by = cx + r * f * math.cos(t), cy + r * f * math.sin(t)
            for s in (-1, 1):
                tt = t + s * 0.7
                tv.cizgi([(bx, by), (bx + r * 0.22 * math.cos(tt), by + r * 0.22 * math.sin(tt))], 7, fill=a(BEYAZ, alfa))
    tv.elips((cx - r * 0.12, cy - r * 0.12, cx + r * 0.12, cy + r * 0.12), fill=a((200, 230, 255), alfa))


def ciz(tv, lt, sure, yazi, r):
    # rüzgar çizgileri
    for k in range(8):
        x = (k * 170 + lt * 520) % 1200 - 120
        y = 80 + k * 52
        tv.cizgi([(x, y), (x + 90, y + 4)], 3, fill=a((190, 220, 255), 0.5))
    # termometre
    tx = 640
    tv.dik((tx - 30, 70, tx + 30, 400), 30, fill=a(BEYAZ, 1))
    tv.elips((tx - 52, 370, tx + 52, 474), fill=a(BEYAZ, 1))
    p = ease_in_out(lt / 1.6) if lt < 1.6 else 1 + 0.05 * asma(0, 1) - 0.0
    seviye = 120 + 240 * (p if lt < 1.6 else 1 - 0.03 * abs(takip(lt, 1.6, 1.0, 5.0, 2.0)))
    renk = tuple(int(c1 + (c2 - c1) * min(1.0, lt / 1.6)) for c1, c2 in zip((230, 60, 60), (70, 150, 240)))
    tv.dik((tx - 16, seviye, tx + 16, 400), 16, fill=a(renk, 1))
    tv.elips((tx - 38, 384, tx + 38, 460), fill=a(renk, 1))
    for k in range(7):
        tv.cizgi([(tx + 34, 110 + k * 42), (tx + 54, 110 + k * 42)], 3, fill=a(GRI, 1))
    # kristal
    q = ease_out((lt - 0.4) / 1.2)
    if q > 0:
        _kristal(tv, 330, 250, 170 * q, (1 - q) * 2.5 + lt * 0.15)
    # köşe buzları
    g = ease_out((lt - 1.0) / 1.5)
    for (x, y, yon) in ((0, 0, 1), (960, 0, -1)):
        for k in range(5):
            u = 40 + 60 * k * g
            tv.cizgi([(x, y + k * 30), (x + yon * u, y + k * 30 + 30)], 4, fill=a((210, 235, 255), 0.9))
    if yazi:
        h = ease_out((lt - 1.6) / 0.4)
        if h > 0:
            tv.dik((720, 180, 900, 260), 18, fill=a(KOYU, h), outline=a(MAVI, h), width=4)
            tv.yazi((810, 220), yazi[:6], 48, a(BEYAZ, h))


def SES(sure):
    return [(0.0, "ruzgar", 0.3, sure), (0.1, "asagi", 0.5), (0.5, "tink", 0.35), (0.9, "tink", 0.3), (1.6, "ping", 0.3)]
