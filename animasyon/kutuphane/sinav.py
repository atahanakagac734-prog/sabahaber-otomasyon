"""Sınav: optik form masaya kayar, kurşun kalem cevap balonlarını sırayla doldurur, kum saati akar."""
import math

from sahneler import a, ease_out, ease_in_out, takip, asma
from _ortak import golge, BEYAZ, GRI, TURUNCU, KOYU, ALTIN

BILGI = {"ad": "sinav",
         "anlatir": "Optik cevap formu masaya kayar, sarı kurşun kalem satır satır cevap balonlarını karalar, yanda kum saati döner ve kum akar (sonuç ya da puan göstermez)",
         "kullan": "YKS, LGS, KPSS, ALES gibi sınav tarihleri, başvuru takvimi, sınav sonuçlarının açıklanma tarihi, sınav sisteminde değişiklik",
         "kullanma": "kopya/soru sızdırma iddiaları, öğrenci görüntüsü gerektiren haberler, okul tatili (okul_tatil)",
         "yazi": "formun başlığında: 'YKS', 'LGS' (en fazla 6); yoksa SINAV",
         "odak": (0.42, 0.5)}

YONETIM = """Hareket: form ease_out ile kayar; kalem her balona ease_in_out ile gider, karalarken küçük titreşim
yapar, satır bitince hafif kalkar (hazırlık); kum saati asma ile döner, kum ease ile akar. Işık: tek odak
kalemin ucu. Kamera: yavaş yakınlaşma. Ses: form kayınca kağıt, her balonda kalem, kum saatinde tiktak."""

CEVAP = [1, 3, 0, 2, 4, 1]


def ciz(tv, lt, sure, yazi, r):
    p = ease_out(lt / 0.6)
    ox = -560 * (1 - p)
    golge(tv, 360 + ox, 490, 250, 0.3)
    x0, y0 = 140 + ox, 80
    tv.dik((x0, y0, x0 + 440, 480), 10, fill=a(BEYAZ, 1))
    tv.dik((x0, y0, x0 + 440, y0 + 56), 10, fill=a((230, 120, 130), 1))
    tv.yazi((x0 + 220, y0 + 29), (yazi or "SINAV")[:6], 36, a(BEYAZ, 1))
    for i in range(6):
        y = y0 + 90 + i * 56
        tv.yazi((x0 + 40, y), str(i + 1), 26, a((150, 155, 170), 1))
        for j in range(5):
            bx = x0 + 100 + j * 64
            tv.elips((bx - 20, y - 20, bx + 20, y + 20), outline=a((230, 120, 130), 1), width=3)
            tv.yazi((bx, y), "ABCDE"[j], 18, a((230, 120, 130), 1))
    # karalama ve kalem
    adim = 0.42
    kx, ky = x0 + 470, 120.0
    for i, j in enumerate(CEVAP):
        t0 = 0.7 + i * adim
        bx, by = x0 + 100 + j * 64, y0 + 90 + i * 56
        if lt >= t0 + 0.2:
            dol = ease_out((lt - t0 - 0.2) / 0.15)
            tv.elips((bx - 18 * dol, by - 18 * dol, bx + 18 * dol, by + 18 * dol), fill=a((40, 44, 60), 1))
        if t0 <= lt < t0 + adim:
            u = (lt - t0) / adim
            if i == 0:
                sx, sy = x0 + 470, 120
            else:
                pj = CEVAP[i - 1]
                sx, sy = x0 + 100 + pj * 64, y0 + 90 + (i - 1) * 56
            g = ease_in_out(min(1.0, u / 0.45))
            kx, ky = sx + (bx - sx) * g, sy + (by - sy) * g - 30 * math.sin(math.pi * g)
            if u > 0.45:
                kx += 6 * math.sin(lt * 60)
                ky += 4 * math.cos(lt * 50)
    if lt >= 0.7 + len(CEVAP) * adim:
        j = CEVAP[-1]
        kx = x0 + 100 + j * 64
        ky = y0 + 90 + 5 * 56 - 40 * ease_out((lt - 0.7 - len(CEVAP) * adim) / 0.3)
    if lt > 0.5:
        tv.poli([(kx, ky), (kx + 14, ky - 22), (kx + 150, ky - 140), (kx + 170, ky - 120), (kx + 26, ky - 10)], fill=a(ALTIN, 1))
        tv.poli([(kx, ky), (kx + 14, ky - 22), (kx + 26, ky - 10)], fill=a((240, 210, 170), 1))
        tv.poli([(kx + 150, ky - 140), (kx + 170, ky - 120), (kx + 182, ky - 132), (kx + 162, ky - 152)], fill=a((240, 140, 150), 1))
    # kum saati
    q = asma((lt - 0.3) / 0.5, 0.8)
    if lt > 0.3:
        cx, cy = 790, 280
        aci = math.pi * (1 - q)
        ca, sa = math.cos(aci), math.sin(aci)
        def d(x, y):
            return (cx + x * ca - y * sa, cy + x * sa + y * ca)
        akis = ease_in_out((lt - 0.8) / 3.5)
        tv.poli([d(-80, -130), d(80, -130), d(80, -116), d(-80, -116)], fill=a((150, 100, 60), 1))
        tv.poli([d(-80, 130), d(80, 130), d(80, 116), d(-80, 116)], fill=a((150, 100, 60), 1))
        tv.poli([d(-64, -116), d(64, -116), d(8, 0), d(64, 116), d(-64, 116), d(-8, 0)], fill=a((200, 225, 245), 1))
        ust = 1 - akis
        if ust > 0.02:
            h = 100 * ust
            w = 56 * ust
            tv.poli([d(-w, -h + 0), d(w, -h), d(6, -4), d(-6, -4)], fill=a(ALTIN, 1))
        if akis > 0.02:
            h = 90 * akis
            tv.poli([d(-58, 112), d(58, 112), d(8, 112 - h), d(-8, 112 - h)], fill=a(ALTIN, 1))
            if akis < 0.98:
                tv.cizgi([d(0, 0), d(0, 112 - h)], 3, fill=a(ALTIN, 1))


def SES(sure):
    return [(0.0, "kagit", 0.45), (0.6, "tiktak", 0.3, max(1.0, sure - 0.6))] + \
        [(0.7 + i * 0.42 + 0.2, "kalem", 0.35) for i in range(6)]
