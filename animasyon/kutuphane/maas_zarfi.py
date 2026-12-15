"""Maaş zarfı kayarak gelir, kapağı açılır, içinden banknotlar yelpaze gibi yükselir."""
import math

from sahneler import a, ease_out, asma, takip, banknot_ciz
from _ortak import golge, parilti, BEYAZ, TURUNCU, ALTIN

BILGI = {"ad": "maas_zarfi",
         "anlatir": "Kahverengi maaş zarfı soldan kayarak gelip durur ve hafif sallanır, kapağı açılır, içinden banknotlar sırayla yelpaze gibi yükselir, parıltı",
         "kullan": "maaş zammı, asgari ücret, memur/emekli maaşı, ikramiye, bayram ikramiyesi, ödeme tarihi",
         "kullanma": "maaş kesintisi ya da işten çıkarma, rakamı kesinleşmemiş tahminler",
         "yazi": "isteğe bağlı, kaynaktaki tutar ya da oran: '%25', '22.104 ₺' (en fazla 10)",
         "odak": (0.45, 0.45)}

YONETIM = """Hareket: zarf ease_out ile kayıp durur, durunca hafif sallanır (takip); kapak açılırken önce biraz
kapanır gibi olur (hazırlık); banknotlar asma ile yükselip yerine oturur, sonra hafif dalgalanır.
Işık: tek odak zarfın ağzı. Kamera: yavaş yakınlaşma. Ses: kayışta kağıt, kapakta pop, her notta kağıt, sonda kasa."""


def ciz(tv, lt, sure, yazi, r):
    p = ease_out(lt / 0.7)
    x = -260 + 690 * p
    aci_z = takip(lt, 0.7, 0.05, 4.0, 2.0)
    golge(tv, x, 470, 210, 0.35)
    y0 = 300
    zrenk = (196, 150, 90)
    ca, sa = math.cos(aci_z), math.sin(aci_z)
    def d(px, py):
        return (x + px * ca - py * sa, y0 + 70 + px * sa + py * ca)
    # kapak: önce biraz kapanır (hazırlık), sonra açılıp yukarı döner
    f = (lt - 0.8) / 0.45
    if f <= 0:
        uc = 40
    elif f < 0.25:
        uc = 40 + 12 * math.sin(math.pi * f / 0.25)
    else:
        uc = 40 - 210 * ease_out((f - 0.25) / 0.75)
    kapak = [d(-200, -110), d(200, -110), d(0, -110 + uc)]
    if uc < 0:   # açık kapak arkada kalır
        tv.poli(kapak, fill=a((214, 170, 108), 1))
    tv.poli([d(-200, -110), d(200, -110), d(200, 110), d(-200, 110)], fill=a((150, 110, 60), 1))   # iç
    # banknotlar (zarfın arkasında yükselir)
    for k in range(5):
        q = asma((lt - 1.25 - k * 0.18) / 0.5, 0.9)
        if lt < 1.25 + k * 0.18:
            continue
        aci = (k - 2) * 14 + 3 * math.sin(lt * 3 + k)
        bx = x + (k - 2) * 40 * q
        by = y0 - 20 - 190 * q
        banknot_ciz(tv, bx, by, aci)
    # zarf ön yüzü
    tv.poli([d(-200, -40), d(0, 40), d(200, -40), d(200, 110), d(-200, 110)], fill=a(zrenk, 1))
    tv.poli([d(-200, 110), d(0, -10), d(200, 110)], fill=a((176, 130, 76), 1))
    if uc >= 0:
        tv.poli(kapak, fill=a((214, 170, 108), 1))
    tv.dik(tuple(list(d(-60, 30)) + list(d(60, 62))), 6, fill=a(BEYAZ, 1))
    if lt > 2.4:
        for k, (dx, dy) in enumerate(((-150, -230), (170, -200))):
            ff = (lt * 1.3 + k * 0.5) % 1
            parilti(tv, x + dx, y0 + dy, 22 * math.sin(math.pi * ff))
    if yazi:
        q = ease_out((lt - 2.3) / 0.4)
        if q > 0:
            w = 26 * len(yazi[:10]) + 50
            tv.dik((790 - w / 2, 250 - 34, 790 + w / 2, 250 + 34), 30, fill=a(TURUNCU, q))
            tv.yazi((790, 250), yazi[:10], 42, a((30, 20, 10), q))


def SES(sure):
    return [(0.0, "kagit", 0.5), (0.85, "pop", 0.5)] + [(1.25 + k * 0.18, "kagit", 0.4) for k in range(5)] + \
        [(2.3, "kasa", 0.55)]
