"""Kumbaraya madeni paralar düşer, kumbara her parada zıplar, sonunda parlar."""
import math

from sahneler import a, ease_in, takip
from _ortak import golge, parilti, lira

BILGI = {"ad": "kumbara",
         "anlatir": "Pembe domuz kumbara; yukarıdan dönerek düşen madeni paralar sırtındaki yarıktan içeri girer, kumbara her parada ezilip zıplar, sonda parıltı",
         "kullan": "tasarruf, birikim, mevduat, BES, emekli birikimi, öğrenci bursu, harçlık desteği",
         "kullanma": "maaş/zam haberi (maas_zarfi daha uygun), kayıp/zarar haberi",
         "yazi": "yok",
         "odak": (0.5, 0.55)}

YONETIM = """Hareket: paralar dönerek ease_in ile düşer; içeri girince kumbara önce ezilir sonra yaylanıp
sallanır (takip); kuyruk hareketi gövde durduktan sonra biraz daha sürer. Işık: tek odak yarık.
Kamera: yavaş yakınlaşma. Ses: her parada tink, sonda ping."""

PARALAR = [0.2, 0.75, 1.3, 1.85]


def ciz(tv, lt, sure, yazi, r):
    cx, cy = 480, 360
    ez = 0.0
    for t0 in PARALAR:
        ez += takip(lt, t0 + 0.5, 0.08, 6.0, 3.2)
    sx, sy = 1 + ez, 1 - ez
    golge(tv, cx, 470, 190 * sx, 0.35)
    pembe = (250, 160, 180)
    koyu = (226, 120, 146)
    w, h = 190 * sx, 130 * sy
    zemin = 470
    gy = zemin - 45 - h * 1.5
    # paralar (arkada, yarığa girer)
    for i, t0 in enumerate(PARALAR):
        q = (lt - t0) / 0.5
        if 0 < q < 1:
            y = -60 + (gy + 20 + 60) * ease_in(q)
            lira(tv, cx + 20, y, 40, (lt - t0) * 9)
    for dx in (-110, -50, 50, 110):
        tv.dik((cx + dx * sx - 18, zemin - 60, cx + dx * sx + 18, zemin), 8, fill=a(koyu, 1))
    tv.elips((cx - w, gy - h * 0.1, cx + w, gy + h * 1.5), fill=a(pembe, 1))
    tv.elips((cx - w - 50, gy + h * 0.35, cx - w + 40, gy + h * 0.95), fill=a(koyu, 1))   # burun
    tv.elips((cx - w - 30, gy + h * 0.55, cx - w - 18, gy + h * 0.72), fill=a((120, 60, 80), 1))
    tv.elips((cx - w - 4, gy + h * 0.55, cx - w + 8, gy + h * 0.72), fill=a((120, 60, 80), 1))
    tv.elips((cx - w + 50, gy + h * 0.2, cx - w + 68, gy + h * 0.4), fill=a((40, 30, 40), 1))   # göz
    tv.poli([(cx - w + 70, gy), (cx - w + 100, gy - 50), (cx - w + 130, gy + 5)], fill=a(koyu, 1))   # kulak
    kuy = takip(lt, 2.4, 0.5, 2.5, 2.0) + 0.15 * math.sin(lt * 4)
    tv.cizgi([(cx + w, gy + h * 0.6), (cx + w + 30, gy + h * 0.4 + 20 * kuy), (cx + w + 50, gy + h * 0.6)], 6,
             fill=a(koyu, 1))
    tv.dik((cx - 10, gy - 6, cx + 50, gy + 8), 5, fill=a((120, 60, 80), 1))   # yarık
    tv.elips((cx - 120, gy + 20, cx - 40, gy + 50), fill=a((253, 194, 208), 1))
    if lt > 2.4:
        for k, (dx, dy) in enumerate(((-60, -70), (80, -50), (10, -110))):
            f = (lt * 1.4 + k / 3) % 1
            parilti(tv, cx + dx, gy + dy, 24 * math.sin(math.pi * f))


def SES(sure):
    return [(t + 0.5, "tink", 0.5) for t in PARALAR] + [(2.45, "ping", 0.35)]
