"""Veda: spot ışığı yanar, forma yavaşça yükselip duvardaki çerçeveye oturur, cam parlar, hafif alkış."""
import math

from sahneler import a, ease_in_out, ease_out, asma, takip
from _ortak import parilti, BEYAZ, GRI, TURUNCU, ALTIN, KOYU_ALTIN

BILGI = {"ad": "forma_veda",
         "anlatir": "Karanlık duvarda spot ışığı yanar, logosuz forma aşağıdan yavaşça yükselip altın çerçevenin içine oturur, cam üstünden ışık süzülür, çerçeve hafif sallanır, parıltılar; sessiz ve saygılı",
         "kullan": "futbolu/sporu bırakma, jübile, emeklilik, forma numarasının emekliye ayrılması, efsane oyuncuya veda",
         "kullanma": "transfer ve imza (transfer_imza), vefat haberleri (müzikli/alkışlı sahne uygun değil), kovulma",
         "yazi": "formanın numarası: '10' (en fazla 2)",
         "odak": (0.5, 0.42)}

YONETIM = """Hareket: spot ease_in_out ile açılır; forma yavaş yükselir ve çerçeveye oturunca hafif aşar (asma),
çerçeve küçük bir sallanma yapar (takip); camın parlaması ease_in_out ile soldan sağa geçer. Işık: tek odak
çerçeve, gerisi karanlık. Kamera: yavaş yakınlaşma. Ses: spotta tık, oturmada yumuşak gümleme, cam parlarken
tınlama, sonda kısa alkış."""


def ciz(tv, lt, sure, yazi, r):
    s = ease_in_out(lt / 0.8)
    tv.poli([(430, 0), (530, 0), (760, 500), (200, 500)], fill=a((255, 236, 190), 0.18 * s))
    tv.elips((440, -20, 520, 20), fill=a((255, 240, 200), s))
    aci = takip(lt, 2.0, 0.04, 3.0, 1.6)
    cx, cy = 480, 230
    ca, sa = math.cos(aci), math.sin(aci)
    def d(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    tv.poli([d(-190, -170), d(190, -170), d(190, 190), d(-190, 190)], fill=a(KOYU_ALTIN, 1))
    tv.poli([d(-172, -152), d(172, -152), d(172, 172), d(-172, 172)], fill=a(ALTIN, 1))
    tv.poli([d(-156, -136), d(156, -136), d(156, 156), d(-156, 156)], fill=a((28, 32, 52), 1))
    # forma yükselir (çerçevenin içinde görünür olduğu kadar çizilir)
    g = asma((lt - 0.6) / 1.4, 0.5)
    fy = 420 * (1 - g)
    def f(x, y):
        return d(x, y + fy)
    def kirp(pts):
        return [(x, min(max(y, cy - 136), cy + 156)) for x, y in pts]
    tv.poli(kirp([f(-50, -110), f(50, -110), f(110, -76), f(94, -26), f(66, -34), f(66, 130), f(-66, 130),
                  f(-66, -34), f(-94, -26), f(-110, -76)]), fill=a(TURUNCU, 1))
    tv.poli(kirp([f(-20, -110), f(20, -110), f(0, -90)]), fill=a((220, 110, 20), 1))
    if yazi and g > 0.7:
        x, y = f(0, 20)
        tv.yazi((x, y), yazi[:2], 90, a(BEYAZ, min(1.0, (g - 0.7) / 0.3)))
    # cam parlaması
    p = ease_in_out((lt - 2.2) / 0.9)
    if 0 < p < 1:
        x = -156 + 312 * p
        tv.poli(kirp([d(x - 20, -136), d(x + 20, -136), d(x - 40, 156), d(x - 80, 156)]), fill=a(BEYAZ, 0.35))
    if lt > 2.6:
        for k, (dx, dy) in enumerate(((-210, -150), (215, -60), (-200, 150))):
            ff = (lt * 1.1 + k / 3) % 1
            parilti(tv, cx + dx, cy + dy, 20 * math.sin(math.pi * ff), 0.9, (255, 236, 170))


def SES(sure):
    return [(0.05, "tink", 0.25), (1.9, "kapi", 0.3), (2.2, "ping", 0.3), (2.6, "alkis", 0.35, max(1.0, sure - 2.6))]
