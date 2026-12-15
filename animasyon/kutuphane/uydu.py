"""Uydu: Dünya'nın kenarı üstünde uydu yörüngede süzülür, güneş panelleri açılır, Dünya'ya sinyal halkaları gönderir."""
import math

from sahneler import a, ease_out, ease_in_out, asma, takip
from _ortak import yildizlar, parilti, BEYAZ, GRI, MAVI, ALTIN, KOYU

BILGI = {"ad": "uydu",
         "anlatir": "Yıldızlı uzayda alttan Dünya'nın mavi kenarı; uydu süzülerek gelir, katlı güneş panelleri iki yana açılır, çanak anteninden Dünya'ya doğru sinyal halkaları gider, paneller güneşte parlar",
         "kullan": "uydu fırlatılması ya da yörüngeye yerleşmesi (Türksat gibi), uydu interneti, GPS, uzaydan çekilen görüntüler, iletişim uydusu",
         "kullanma": "roket fırlatma anı (roket), askeri/casus uydu iddiaları, uzay enkazı paniği",
         "yazi": "yok",
         "odak": (0.55, 0.42)}

YONETIM = """Hareket: uydu ease_out ile süzülüp yörünge noktasında durur, durunca hafif sallanır (takip);
paneller sırayla asma ile açılır; sinyal halkaları ease_out ile büyüyüp söner; Dünya çok yavaş döner (bulutlar
kayar). Işık: tek odak uydunun gövdesi, paneller güneşten parlar. Kamera: yavaş yakınlaşma. Ses: açılan
panellerde servo, sinyallerde bip, arka planda hafif uğultu."""


def ciz(tv, lt, sure, yazi, r):
    yildizlar(tv, lt, 70, 3)
    # Dünya kenarı
    tv.elips((-300, 380, 1260, 1300), fill=a((40, 110, 200), 1))
    for k in range(5):
        x = (k * 260 + lt * 30) % 1300 - 200
        tv.elips((x - 90, 410 + (k % 2) * 20, x + 90, 440 + (k % 2) * 20), fill=a((210, 230, 250), 1))
    tv.elips((-300, 380, 1260, 1300), outline=a((140, 200, 255), 1), width=6)
    # uydu
    p = ease_out(lt / 1.2)
    x = -150 + 680 * p
    y = 200 + 10 * math.sin(lt * 1.3) + takip(lt, 1.2, 10, 3, 1.2)
    aci = -0.15 * (1 - p) + 0.05 * math.sin(lt * 0.9)
    ca, sa = math.cos(aci), math.sin(aci)
    def d(px, py):
        return (x + px * ca - py * sa, y + px * sa + py * ca)
    for s in (-1, 1):
        q = asma((lt - 1.0 - (0 if s < 0 else 0.25)) / 0.5, 0.6)
        if lt < 1.0:
            q = 0.08
        uz = 220 * max(0.08, q)
        tv.cizgi([d(s * 45, 0), d(s * 70, 0)], 6, fill=a(GRI, 1))
        tv.poli([d(s * 70, -40), d(s * (70 + uz), -40), d(s * (70 + uz), 40), d(s * 70, 40)], fill=a((40, 70, 160), 1))
        n = max(1, int(uz / 44))
        for k in range(1, n):
            tv.cizgi([d(s * (70 + k * uz / n), -40), d(s * (70 + k * uz / n), 40)], 2, fill=a((130, 170, 240), 1))
        tv.cizgi([d(s * 70, 0), d(s * (70 + uz), 0)], 2, fill=a((130, 170, 240), 1))
    tv.poli([d(-45, -55), d(45, -55), d(45, 55), d(-45, 55)], fill=a(ALTIN, 1))
    tv.poli([d(-45, -20), d(45, -20), d(45, -10), d(-45, -10)], fill=a((200, 150, 30), 1))
    tv.cizgi([d(0, 55), d(0, 80)], 5, fill=a(GRI, 1))
    tv.poli([d(-30, 100), d(30, 100), d(14, 80), d(-14, 80)], fill=a(BEYAZ, 1))
    # sinyal
    if lt > 1.8:
        ax, ay = d(0, 100)
        for k in range(3):
            f = ((lt - 1.8) * 0.8 + k / 3) % 1
            w = 20 + 120 * ease_out(f)
            tv.elips((ax - w, ay + 30 + 150 * f - w * 0.25, ax + w, ay + 30 + 150 * f + w * 0.25),
                     outline=a(tuple(int(c1 + (c2 - c1) * f) for c1, c2 in zip((170, 235, 255), (40, 110, 200))), 1),
                     width=4)   # opak renk geçişi: yarı saydam çizgi Dünya'yı delmesin
        f = (lt * 0.9) % 1
        px, py = d(-150, -30)
        parilti(tv, px, py, 26 * math.sin(math.pi * f))


def SES(sure):
    out = [(0.0, "vizilti", 0.15, sure), (1.0, "servo", 0.45), (1.25, "servo", 0.45)]
    t = 1.8
    while t < sure:
        out.append((t, "bip", 0.25))
        t += 1.25
    return out
