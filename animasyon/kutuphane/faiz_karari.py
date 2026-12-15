"""Banka binası yükselir, tepesinde yüzde madalyonu döner, binadan karar levhası sallanarak sarkar."""
import math

from sahneler import a, asma, ease_out, takip
from _ortak import golge, BEYAZ, GRI, ALTIN, KOYU_ALTIN, LACIVERT

BILGI = {"ad": "faiz_karari",
         "anlatir": "Sütunlu banka binası aşağıdan yükselip oturur, çatısında altın % madalyonu dönerek belirir, ışık halkaları yayılır, binanın önüne sallanan levha iner (yazı: oran ya da FAİZ)",
         "kullan": "Merkez Bankası faiz kararı (artırım, indirim ya da sabit), politika faizi, mevduat/kredi faizi düzenlemesi",
         "kullanma": "yön göstermez: artış/düşüş için grafik veya dusus ile birlikte kullan; banka dolandırıcılığı, siyasi yorum",
         "yazi": "kaynaktaki oran: '%38' gibi (en fazla 6); yoksa 'FAİZ'",
         "odak": (0.5, 0.32)}

YONETIM = """Hareket: bina aşağıdan yükselip biraz aşarak oturur (asma); madalyon yatay eksende dönerek açılır
(ease_out ile yavaşlar); levha iner, durunca sönümlü sallanır (takip). Işık: tek odak çatıdaki madalyon.
Kamera: yavaş yakınlaşma. Ses: bina oturunca gümleme, madalyon dönerken tınlama, levhada zil."""


def ciz(tv, lt, sure, yazi, r):
    p = asma(lt / 0.7, 0.6)
    oy = 380 * (1 - p)
    golge(tv, 480, 478, 280, 0.35)
    # basamaklar, sütunlar, alınlık
    tv.dik((220, 450 + oy, 740, 478 + oy), 4, fill=a(GRI, 1))
    tv.dik((250, 430 + oy, 710, 452 + oy), 4, fill=a((220, 226, 240), 1))
    for k in range(6):
        x = 280 + k * 80
        tv.dik((x, 250 + oy, x + 40, 432 + oy), 6, fill=a(BEYAZ, 1))
        tv.dik((x - 6, 244 + oy, x + 46, 256 + oy), 3, fill=a(GRI, 1))
    tv.dik((240, 222 + oy, 720, 248 + oy), 4, fill=a((220, 226, 240), 1))
    tv.poli([(230, 224 + oy), (480, 130 + oy), (730, 224 + oy)], fill=a(BEYAZ, 1))
    tv.poli([(290, 214 + oy), (480, 146 + oy), (670, 214 + oy)], fill=a((214, 220, 236), 1))
    # dönen yüzde madalyonu
    q = ease_out((lt - 0.7) / 0.9)
    if q > 0:
        cx, cy, rr = 480, 80, 62
        don = math.cos((1 - q) * math.pi * 3)
        w = max(4, abs(don) * rr)
        tv.elips((cx - w, cy - rr, cx + w, cy + rr), fill=a(KOYU_ALTIN, 1))
        tv.elips((cx - w * 0.86, cy - rr * 0.86, cx + w * 0.86, cy + rr * 0.86), fill=a(ALTIN, 1))
        if abs(don) > 0.5:
            tv.yazi((cx, cy), "%", int(70 * abs(don)), a((90, 60, 10), 1))
        if q >= 1:
            for k in range(3):
                f = ((lt - 1.6) * 0.8 + k / 3) % 1
                rad = rr + 20 + 160 * f
                tv.elips((cx - rad, cy - rad * 0.8, cx + rad, cy + rad * 0.8), outline=a(ALTIN, 0.5 * (1 - f)),
                         width=4)
    # karar levhası
    s = ease_out((lt - 1.5) / 0.5)
    if s > 0:
        aci = takip(lt, 2.0, 0.22, 3.0, 1.4)
        ux, uy = 480, 250 + oy
        boy = 70 * s
        ca, sa = math.cos(aci), math.sin(aci)
        def d(x, y):
            return (ux + x * ca - y * sa, uy + x * sa + y * ca)
        tv.cizgi([d(-70, 0), d(-70, boy)], 3, fill=a(GRI, 1))
        tv.cizgi([d(70, 0), d(70, boy)], 3, fill=a(GRI, 1))
        tv.poli([d(-120, boy), d(120, boy), d(120, boy + 90), d(-120, boy + 90)], fill=a(LACIVERT, 1),
                outline=a(ALTIN, 1))
        tx, ty = d(0, boy + 45)
        tv.yazi((tx, ty), (yazi or "FAİZ")[:6], 54, a(BEYAZ, 1))


def SES(sure):
    return [(0.6, "kapi", 0.6), (0.75, "tink", 0.4), (1.1, "tink", 0.35), (1.55, "ping", 0.4), (1.95, "zil", 0.45)]
