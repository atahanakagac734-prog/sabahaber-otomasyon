"""Yapay zeka: sinir ağı düğümleri arasında ışık atımları akar, düğümler yanar, ortadaki baloncukta yazı belirir."""
import math

from sahneler import a, ease_in_out, ease_out, asma, takip
from _ortak import parilti, BEYAZ, GRI, TURUNCU, MAVI, KOYU

BILGI = {"ad": "yapay_zeka",
         "anlatir": "Üç katmanlı sinir ağı: düğümler sırayla belirir, aralarındaki çizgilerde ışık atımları soldan sağa akar, çıktıdaki düğüm parlar; sağdaki sohbet baloncuğunda üç nokta yazıyor gibi zıplar, sonra 'YZ' ya da kısa yazı belirir",
         "kullan": "yapay zeka modeli/uygulaması, sohbet robotu, yapay zeka düzenlemesi, şirketlerin YZ yatırımı, YZ ile yapılan bilimsel buluş",
         "kullanma": "deepfake dolandırıcılığı ya da siber suç, robotik donanım (robot daha uygun), 'YZ insanlığı bitirecek' gibi korku dili",
         "yazi": "baloncukta: 'YZ', 'AI' gibi (en fazla 6); yoksa YZ",
         "odak": (0.4, 0.5)}

YONETIM = """Hareket: düğümler asma ile büyüyüp belirir; atımlar çizgiler boyunca ease_in_out ile akar (sabit hız
yok); baloncuk aşarak açılır, noktalar sırayla zıplar, yazı gelince baloncuk hafif sallanır (takip).
Işık: tek odak çıktı düğümü. Kamera: yavaş yakınlaşma. Ses: alçak elektrik uğultusu, düğümlerde pop,
çıktıda ping, yazıda bip."""

KATMAN = [[(120, 140), (120, 260), (120, 380)], [(300, 100), (300, 200), (300, 300), (300, 400)],
          [(480, 180), (480, 320)], [(620, 250)]]


def ciz(tv, lt, sure, yazi, r):
    # bağlantılar
    for k in range(len(KATMAN) - 1):
        for i, p in enumerate(KATMAN[k]):
            for j, q in enumerate(KATMAN[k + 1]):
                g = ease_out((lt - 0.2 - k * 0.3) / 0.4)
                if g <= 0:
                    continue
                tv.cizgi([p, (p[0] + (q[0] - p[0]) * g, p[1] + (q[1] - p[1]) * g)], 2, fill=a((90, 110, 160), 1))
    # atımlar
    if lt > 1.0:
        for k in range(len(KATMAN) - 1):
            for i, p in enumerate(KATMAN[k]):
                for j, q in enumerate(KATMAN[k + 1]):
                    f = ((lt - 1.0) * 0.9 - k * 0.33 + (i * 7 + j * 3) % 5 * 0.07) % 1
                    f = ease_in_out(f)
                    x, y = p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f
                    tv.elips((x - 6, y - 6, x + 6, y + 6), fill=a((140, 220, 255), 1))
    # düğümler
    for k, kat in enumerate(KATMAN):
        for i, (x, y) in enumerate(kat):
            s = asma((lt - k * 0.3 - i * 0.06) / 0.35, 0.9)
            if s <= 0:
                continue
            rr = (26 if k < 3 else 40) * s
            parlak = 0.5 + 0.5 * math.sin(lt * 6 - k * 1.3 + i)
            renk = TURUNCU if k == 3 else (int(60 + 80 * parlak), int(120 + 80 * parlak), 255)
            tv.elips((x - rr, y - rr, x + rr, y + rr), fill=a(renk, 1), outline=a(BEYAZ, 1), width=3)
    # sohbet baloncuğu
    b = asma((lt - 1.2) / 0.5, 0.8)
    if lt > 1.2:
        aci = takip(lt, 2.4, 0.05, 4, 2)
        cx, cy = 800, 230
        w, h = 130 * b, 90 * b
        tv.dik((cx - w, cy - h, cx + w, cy + h), 40 * b, fill=a(BEYAZ, 1))
        tv.poli([(cx - 90 * b, cy + h - 4), (cx - 130 * b, cy + h + 50 * b), (cx - 40 * b, cy + h - 4)], fill=a(BEYAZ, 1))
        if lt < 2.4:
            for k in range(3):
                zip_ = -12 * max(0.0, math.sin((lt * 6 - k * 0.8)))
                tv.elips((cx - 50 + k * 50 - 12, cy - 12 + zip_, cx - 50 + k * 50 + 12, cy + 12 + zip_), fill=a(GRI, 1))
        else:
            g = ease_out((lt - 2.4) / 0.3)
            tv.yazi((cx + 300 * aci, cy), (yazi or "YZ")[:6], int(90 * (0.7 + 0.3 * g)) if len(yazi or "YZ") <= 3 else 56,
                    a(KOYU, g))
        if lt > 2.5:
            f = (lt * 1.2) % 1
            parilti(tv, cx + 150, cy - 110, 24 * math.sin(math.pi * f), 1, (255, 220, 120))


def SES(sure):
    return [(0.0, "vizilti", 0.4, sure)] + [(k * 0.3, "pop", 0.3) for k in range(4)] + \
        [(1.0, "ping", 0.35), (1.25, "pop", 0.4), (2.4, "bip", 0.35), (2.5, "ping", 0.3)]
