"""Kırmızı halı: halı ileri doğru açılır, iki yandan fotoğraf flaşları patlar, kadife kordonlar sallanır."""
import math
import random

from sahneler import a, ease_out, asma, takip
from _ortak import parilti, BEYAZ, GRI, ALTIN, KIRMIZI, KOYU

BILGI = {"ad": "kirmizi_hali",
         "anlatir": "Perspektifte kırmızı halı uzaklardan öne doğru açılır, iki yanda altın direkler arasında kadife kordonlar sallanır, arka planda fotoğraf makinesi flaşları rastgele patlar, sonda yıldız parıltısı",
         "kullan": "film galası, ödül töreni (Oscar, Altın Portakal, Grammy), ünlülerin katıldığı etkinlik, festival açılışı",
         "kullanma": "konser ve sahne performansı (konser), vefat ve anma haberleri, magazin dedikodusu",
         "yazi": "yok",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: halı ease_out ile öne doğru açılır (rulo gibi); direkler sırayla aşağıdan aşarak çıkar
(asma), kordonlar durunca sönümlü sallanır (takip); flaşlar düzensiz anlarda hızlı parlayıp yavaş söner.
Işık: tek odak halının ucu, flaşlar arkada küçük. Kamera: yavaş yakınlaşma. Ses: halı açılırken kumaş
hışırtısı, her flaşta deklanşör, sonda alkış."""

FLASLAR = [(0.8, 150, 170), (1.05, 780, 150), (1.3, 260, 120), (1.6, 690, 200), (1.9, 120, 230), (2.2, 840, 110),
           (2.5, 330, 180), (2.8, 620, 130), (3.2, 200, 140), (3.5, 760, 190), (3.9, 400, 120), (4.3, 880, 170)]


def ciz(tv, lt, sure, yazi, r):
    # arka plan: kalabalık silüeti
    rr = random.Random(4)
    for i in range(20):
        x = 20 + i * 48
        h = rr.uniform(60, 100)
        tv.elips((x - 18, 260 - h - 36, x + 18, 260 - h), fill=a((40, 46, 70), 1))
        tv.dik((x - 24, 260 - h, x + 24, 270), 12, fill=a((40, 46, 70), 1))
    # flaşlar
    for t0, x, y in FLASLAR:
        if lt >= t0:
            f = (lt - t0) / 0.35
            if f < 1:
                parilti(tv, x, y, 50 * (1 - f) + 10, 1 - f * 0.7)
                tv.elips((x - 14, y - 14, x + 14, y + 14), fill=a(BEYAZ, 1 - f))
    # halı
    p = ease_out(lt / 1.2)
    uzak, yakin = 270, 520
    uc = uzak + (yakin - uzak) * p
    def gen(y):
        f = (y - uzak) / (yakin - uzak)
        return 60 + 240 * f
    tv.poli([(480 - gen(uzak), uzak), (480 + gen(uzak), uzak), (480 + gen(uc), uc), (480 - gen(uc), uc)], fill=a((200, 30, 40), 1))
    if p < 1:
        tv.dik((480 - gen(uc) - 6, uc - 14, 480 + gen(uc) + 6, uc + 8), 8, fill=a((160, 20, 30), 1))
    # direkler ve kordonlar
    for s in (-1, 1):
        noktalar = []
        for k, y in enumerate((300, 360, 440)):
            q = asma((lt - 0.5 - k * 0.2) / 0.4, 0.8)
            if lt < 0.5 + k * 0.2:
                continue
            x = 480 + s * (gen(y) + 40)
            boy = (40 + 60 * (y - uzak) / (yakin - uzak)) * q
            tv.dik((x - 5, y - boy, x + 5, y), 3, fill=a(ALTIN, 1))
            tv.elips((x - 10, y - boy - 10, x + 10, y - boy + 10), fill=a(ALTIN, 1))
            noktalar.append((x, y - boy, 0.5 + k * 0.2 + 0.4))
        for (x1, y1, t1), (x2, y2, t2) in zip(noktalar, noktalar[1:]):
            sark = 24 + 10 * takip(lt, t2, 1.0, 3.0, 1.5)
            orta = ((x1 + x2) / 2, (y1 + y2) / 2 + sark)
            tv.cizgi([(x1, y1), orta, (x2, y2)], 6, fill=a((150, 20, 40), 1))


def SES(sure):
    return [(0.0, "kagit", 0.4), (0.2, "ruzgar", 0.2, 1.0)] + [(t, "deklansor", 0.45) for t, _, _ in FLASLAR if t < sure] + \
        [(2.0, "alkis", 0.3, max(1.0, sure - 2.0))]
