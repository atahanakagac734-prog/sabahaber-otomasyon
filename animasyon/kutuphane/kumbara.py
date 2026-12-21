"""Kumbara (yeni sürüm, 21 Aralık 2026): kesintisiz akan paralar, her parada zıplayan kumbara.

Eski sürüm 2.4. saniyede donup sabit kalıyordu (Atahan: "donmuş", 21 Aralık 2026). Bu sürüm süre boyunca
hiç durmaz: para akışı süre dolana kadar sürer, kumbara nefes alır, göz kırpar, kuyruk ve kulak oynar.
"""
import math

from sahneler import a, ease_in, takip
from _ortak import golge, parilti, lira

BILGI = {"ad": "kumbara",
         "anlatir": "Pembe domuz kumbara; yukarıdan dönerek düşen madeni paralar sırtındaki yarıktan sürekli içeri girer, kumbara her parada ezilip yaylanır, nefes alır, göz kırpar, kuyruğu ve kulağı oynar, çevresinde parıltılar yanar (süre boyunca hareket eder, donmaz)",
         "kullan": "tasarruf, birikim, mevduat, BES, emekli birikimi, öğrenci bursu, harçlık desteği",
         "kullanma": "maaş/zam haberi (maas_zarfi daha uygun), kayıp/zarar haberi",
         "yazi": "yok",
         "odak": (0.5, 0.55)}

YONETIM = """Hareket: paralar dönerek ease_in ile düşer, her 0.6 sn'de yeni para (süre bitene kadar). Para yarığa
girince kumbara önce ezilir, sonra yaylanıp sallanır (takip); kuyruk ve kulak gövde durduktan sonra biraz daha
oynar. Kumbara hep hafifçe nefes alır ve yavaşça sağa sola yatar, göz 1.8 sn'de bir kırpar: hiçbir an donmaz.
Işık: tek odak yarık, parıltılar yarık çevresinde. Kamera: yavaş yakınlaşma (sahneler.py). Ses: her parada tink."""

ARALIK = 0.6      # iki para arası (sn)
DUSME = 0.5       # bir paranın düşme süresi (sn)
ILK = 0.1


def _paralar(lt):
    """lt anında etkili (düşen ya da yeni inmiş) paraların başlangıç zamanları."""
    k0 = max(0, int((lt - DUSME - 1.2 - ILK) / ARALIK))
    k1 = int((lt - ILK) / ARALIK) + 1
    return [ILK + k * ARALIK for k in range(k0, k1 + 1) if ILK + k * ARALIK <= lt]


def ciz(tv, lt, sure, yazi, r):
    cx, cy = 480, 360
    zemin = 470
    paralar = _paralar(lt)

    # her parada ezilme + yaylanma
    ez = 0.0
    for t0 in paralar:
        ez += takip(lt, t0 + DUSME, 0.07, 6.0, 3.2)
    nefes = 0.018 * math.sin(lt * 2.6)
    sx, sy = 1 + ez + nefes, 1 - ez - nefes
    yat = 0.035 * math.sin(lt * 1.1)          # yavaş sağa sola yatma (radyan)
    w, h = 190 * sx, 130 * sy
    gy = zemin - 45 - h * 1.5
    golge(tv, cx, zemin + 6, 190 * sx, 0.35)

    pembe = (250, 160, 180)
    koyu = (226, 120, 146)
    cizgi = (120, 60, 80)

    # paralar gövdenin ARKASINDA çizilir; yarığa girince gövde onları örter
    for t0 in paralar:
        q = (lt - t0) / DUSME
        if 0 < q < 1:
            e = ease_in(q)
            y = -60 + (gy + 20 + 60) * e
            x = cx + 20 + 150 * (1 - e) * (1 if int(round((t0 - ILK) / ARALIK)) % 2 else -1)
            lira(tv, x, y, 36 + 6 * (int(round((t0 - ILK) / ARALIK)) % 3), (lt - t0) * 11)

    # bacaklar
    for dx in (-110, -50, 50, 110):
        tv.dik((cx + dx * sx - 18, zemin - 60, cx + dx * sx + 18, zemin), 8, fill=a(koyu, 1))

    # gövde (yatma için sahne boyunca küçük kayma ile ifade edilir)
    kay = yat * 120
    bx = cx + kay
    tv.elips((bx - w, gy - h * 0.1, bx + w, gy + h * 1.5), fill=a(pembe, 1))
    # burun
    tv.elips((bx - w - 50, gy + h * 0.35, bx - w + 40, gy + h * 0.95), fill=a(koyu, 1))
    tv.elips((bx - w - 30, gy + h * 0.55, bx - w - 18, gy + h * 0.72), fill=a(cizgi, 1))
    tv.elips((bx - w - 4, gy + h * 0.55, bx - w + 8, gy + h * 0.72), fill=a(cizgi, 1))
    # göz (1.8 sn'de bir kırpar)
    f = (lt % 1.8)
    acik = 1.0 if f > 0.14 else abs(f - 0.07) / 0.07
    ey = gy + h * 0.3
    tv.elips((bx - w + 50, ey - 10 * acik - 1, bx - w + 68, ey + 10 * acik + 1), fill=a((40, 30, 40), 1))
    # kulak (her parada kısa sallanır)
    kul = sum(takip(lt, t0 + DUSME, 14.0, 7.0, 4.0) for t0 in paralar)
    tv.poli([(bx - w + 70, gy), (bx - w + 100 + kul, gy - 50 - abs(kul) * 0.4), (bx - w + 130, gy + 5)],
            fill=a(koyu, 1))
    # kuyruk: sürekli sallanır, parada bir tık daha
    kuy = 0.5 * math.sin(lt * 5.0) + sum(takip(lt, t0 + DUSME, 1.2, 4.0, 2.5) for t0 in paralar)
    tv.cizgi([(bx + w - 4, gy + h * 0.6), (bx + w + 30, gy + h * 0.4 + 20 * kuy), (bx + w + 50, gy + h * 0.6 - 10 * kuy),
              (bx + w + 70, gy + h * 0.45)], 6, fill=a(koyu, 1))
    # yarık ve yanak
    tv.dik((bx - 10, gy - 6, bx + 50, gy + 8), 5, fill=a(cizgi, 1))
    tv.elips((bx - 120, gy + 20, bx - 40, gy + 50), fill=a((253, 194, 208), 1))

    # parıltılar: süre boyunca yanıp söner
    for k, (dx, dy) in enumerate(((-70, -80), (90, -60), (15, -120), (150, 10))):
        ph = (lt * 1.1 + k * 0.27) % 1
        parilti(tv, cx + dx, gy + dy, 26 * math.sin(math.pi * ph) ** 2)


def SES(sure):
    out = []
    t = ILK + DUSME
    while t < sure - 0.1:
        out.append((t, "tink", 0.5))
        t += ARALIK
    return out
