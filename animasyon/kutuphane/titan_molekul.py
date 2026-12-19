"""Titan: turuncu sisli uydu, arkada halkalı Satürn, üstünde atomlar birleşip bir molekül kurulur (uzay keşfi, molekül tespiti)."""
import math

from sahneler import a, ease_out, ease_in_out, asma
from _ortak import yildizlar, parilti, BEYAZ, GRI, MAVI, ALTIN

BILGI = {"ad": "titan_molekul",
         "anlatir": "Yıldızlı uzayda turuncu sisli bir uydu (Titan) ve arkada halkalı Satürn; uydunun üstünde atomlar tek tek süzülüp birleşir, bağlar çizilir ve molekül parıldar (rakam yazmaz)",
         "kullan": "başka bir gezegen ya da uyduda molekül, organik madde ya da su keşfi, teleskop gözlemi, astrobiyoloji ve uzay bilimi haberi",
         "kullanma": "yaşam bulundu iddiası (yaşam bulunmadı), roket/uydu fırlatma (roket, uydu), felaket ya da çarpma senaryosu",
         "yazi": "yok",
         "odak": (0.5, 0.4)}

YONETIM = """Hareket: atomlar ease_out ile süzülüp yerine oturur, oturunca hafifçe titrer (takip); bağlar atomlar
yerleşince sırayla uzar; Satürn ve Titan çok yavaş kayar. Işık: tek odak birleşen molekül, sis ve Satürn sönük.
Kamera: yavaş yakınlaşma. Ses: her atom yerleşince ince bip, bağ kurulunca ping, arka planda hafif uğultu."""

# (x, y, yarıçap, renk, geliş zamanı) ; molekül yaklaşık CH2NH
ATOMLAR = [(430, 150, 30, (240, 240, 245), 0.9),      # H
           (530, 110, 36, (70, 70, 80), 1.3),          # C
           (620, 170, 32, (70, 120, 255), 1.7),        # N
           (500, 30, 30, (240, 240, 245), 2.1),        # H (C'ye)
           (700, 120, 26, (240, 240, 245), 2.5)]       # H (N'ye)
BAGLAR = [(0, 1, 1.9), (1, 2, 2.3), (1, 3, 2.7), (2, 4, 3.1)]


def ciz(tv, lt, sure, yazi, r):
    yildizlar(tv, lt, 80, 5)
    # Satürn (sönük, sol üst) ve halkası
    sx, sy = 150 - 10 * lt / 5, 110
    tv.elips((sx - 70, sy - 70, sx + 70, sy + 70), fill=a((205, 180, 130), 1))
    tv.elips((sx - 70, sy - 20, sx + 70, sy + 20), fill=a((190, 160, 110), 1))
    tv.elips((sx - 125, sy - 24, sx + 125, sy + 24), outline=a((225, 205, 160), 1), width=7)
    tv.elips((sx - 105, sy - 17, sx + 105, sy + 17), outline=a((190, 170, 130), 1), width=4)
    # Titan: turuncu küre, sisli katmanlar
    cx, cy, rr = 480, 640 - 20 * ease_out(min(1, lt / 1.5)), 380
    tv.elips((cx - rr - 26, cy - rr - 26, cx + rr + 26, cy + rr + 26), fill=a((150, 80, 20), 1))
    tv.elips((cx - rr - 12, cy - rr - 12, cx + rr + 12, cy + rr + 12), fill=a((205, 125, 35), 1))
    tv.elips((cx - rr, cy - rr, cx + rr, cy + rr), fill=a((235, 160, 55), 1))
    for k in range(4):
        x = (k * 300 + lt * 14) % 1200 - 120
        tv.elips((x - 150, 300 + k * 45, x + 150, 322 + k * 45), fill=a((222, 140, 42), 1))
    tv.elips((cx - rr, cy - rr, cx + rr, cy + rr), outline=a((255, 205, 120), 1), width=5)
    # atomlar
    pos = []
    for i, (x, y, rad, renk, t0) in enumerate(ATOMLAR):
        f = (lt - t0) / 0.7
        if f <= 0:
            pos.append(None)
            continue
        g = ease_out(min(1.0, f))
        ox = (260 if i % 2 else -260) * (1 - g)
        oy = -120 * (1 - g)
        tit = 3 * math.sin(lt * 9) * max(0.0, 1 - (lt - t0 - 0.7) * 1.2) if f > 1 else 0
        pos.append((x + ox + tit, y + oy, rad, renk, g))
    for i, j, t0 in BAGLAR:
        if pos[i] and pos[j] and lt > t0:
            q = ease_out(min(1.0, (lt - t0) / 0.4))
            x0, y0 = pos[i][0], pos[i][1]
            x1, y1 = pos[j][0], pos[j][1]
            tv.cizgi([(x0, y0), (x0 + (x1 - x0) * q, y0 + (y1 - y0) * q)], 9, fill=a((250, 250, 235), 1))
    for p in pos:
        if p:
            x, y, rad, renk, g = p
            rs = rad * (0.5 + 0.5 * g)
            tv.elips((x - rs - 4, y - rs - 4, x + rs + 4, y + rs + 4), fill=a((255, 245, 215), 1))
            tv.elips((x - rs, y - rs, x + rs, y + rs), fill=a(renk, 1))
    if lt > 3.3:
        f = ((lt - 3.3) * 1.2) % 1
        parilti(tv, 545, 100, 30 * math.sin(math.pi * f), 1, (255, 250, 220))


def SES(sure):
    out = [(0.0, "vizilti", 0.12, sure)]
    out += [(t0, "bip", 0.3) for _, _, _, _, t0 in ATOMLAR if t0 < sure]
    out += [(t0 + 0.3, "ping", 0.25) for _, _, t0 in BAGLAR if t0 < sure]
    return out
