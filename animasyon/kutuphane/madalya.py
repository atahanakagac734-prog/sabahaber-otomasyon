"""Altın madalya kurdelesiyle sallanarak iner, dönerek yıldızlı yüzünü gösterir, kürsü belirir, parıltılar."""
import math

from sahneler import a, ease_out, asma, takip
from _ortak import parilti, konfeti, BEYAZ, ALTIN, KOYU_ALTIN, KIRMIZI, GRI

BILGI = {"ad": "madalya",
         "anlatir": "Kırmızı-beyaz kurdeleli altın madalya yukarıdan sarkaç gibi sallanarak iner, dönerek yıldızlı yüzünü gösterir, altında 1 numaralı kürsü yükselir, parıltılar ve hafif konfeti",
         "kullan": "milli sporcunun madalyası, olimpiyat/dünya/Avrupa şampiyonası derecesi, uluslararası ödül, bilim olimpiyatı başarısı",
         "kullanma": "takım kupası (kupa daha uygun), gümüş/bronz madalya (yazıyla 'GÜMÜŞ' belirt ya da kullanma)",
         "yazi": "kürsünün üstünde: 'ALTIN', 'GÜMÜŞ', '1.' (en fazla 6); yoksa 1",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: madalya ease_out ile iner, kurdelesinde sönümlü sarkaç gibi sallanır (takip); yatay
eksende döner ve ease_out ile durur; kürsü aşağıdan aşarak yükselir (asma). Işık: tek odak madalyanın yüzü.
Kamera: yavaş yakınlaşma. Ses: inişte yükselen ton, dönüşte tınlama, kürsüde gümleme, sonda alkış."""


def ciz(tv, lt, sure, yazi, r):
    k = asma((lt - 0.9) / 0.5, 0.6)
    if lt > 0.9:
        ky = 520 - 120 * k
        tv.dik((380, ky, 580, 520), 10, fill=a(GRI, 1))
        tv.dik((380, ky, 580, ky + 16), 8, fill=a(BEYAZ, 1))
        tv.yazi((480, ky + 64), (yazi or "1")[:6], 62 if len(yazi or "1") > 2 else 80, a((60, 70, 100), 1))
    p = ease_out(lt / 0.9)
    aci = takip(lt, 0.9, 0.35, 1.8, 1.0)
    ux, uy = 480, -40
    boy = 200 + 60 * p
    mx, my = ux + boy * math.sin(aci), uy + boy * math.cos(aci) - 240 * (1 - p)
    tv.poli([(ux - 70, uy), (ux - 30, uy), (mx + 10, my - 40), (mx - 22, my - 40)], fill=a(KIRMIZI, 1))
    tv.poli([(ux + 70, uy), (ux + 30, uy), (mx - 10, my - 40), (mx + 22, my - 40)], fill=a(BEYAZ, 1))
    tv.dik((mx - 26, my - 52, mx + 26, my - 30), 6, fill=a(KOYU_ALTIN, 1))
    don = math.cos((1 - ease_out((lt - 0.3) / 1.4)) * math.pi * 4)
    r0 = 84
    w = max(6, abs(don) * r0)
    tv.elips((mx - w, my - 30, mx + w, my - 30 + 2 * r0), fill=a(KOYU_ALTIN, 1))
    tv.elips((mx - w * 0.86, my - 18, mx + w * 0.86, my - 42 + 2 * r0), fill=a(ALTIN, 1))
    if abs(don) > 0.45:
        cy = my - 30 + r0
        s = 40 * abs(don)
        pts = []
        for i in range(10):
            rr = s if i % 2 == 0 else s * 0.45
            t = -math.pi / 2 + i * math.pi / 5
            pts.append((mx + rr * math.cos(t) * abs(don), cy + rr * math.sin(t)))
        tv.poli(pts, fill=a(KOYU_ALTIN, 1))
    if lt > 1.8:
        for i, (dx, dy) in enumerate(((-130, 60), (120, 30), (-90, 200), (140, 190))):
            f = (lt * 1.3 + i / 4) % 1
            parilti(tv, mx + dx, my + dy, 22 * math.sin(math.pi * f))
        konfeti(tv, lt, 1.8, tohum=9, n=30)


def SES(sure):
    return [(0.0, "yukari", 0.4), (0.4, "tink", 0.35), (0.8, "tink", 0.3), (1.1, "kapi", 0.35), (1.8, "pat", 0.5),
            (1.85, "alkis", 0.4, max(1.0, sure - 1.9))]
