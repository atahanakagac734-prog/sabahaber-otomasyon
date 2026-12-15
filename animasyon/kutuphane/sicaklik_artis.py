"""Yükselen güneş ve kırmızısı yükselen termometre."""
import math

from sahneler import e, a

BILGI = {"ad": "sicaklik_artis",
         "anlatir": "Ufuktan yükselen güneş, ışınlar döner; yanında kırmızısı yükselen termometre (yazı: derece, ör. 25°C)",
         "kullan": "sıcaklıkların artması, sıcak hava dalgası, havaların ısınması",
         "kullanma": "soğuk hava, kar (kar sahnesi), yangın haberleri"}


def ciz(tv, lt, sure, yazi, r):
    p = e(lt / 1.2)
    gy = 470 - 230 * p
    for k in range(12):
        aci = lt * 0.6 + k * math.pi / 6
        tv.cizgi([(360 + 110 * math.cos(aci), gy + 110 * math.sin(aci)),
                  (360 + 160 * math.cos(aci), gy + 160 * math.sin(aci))], 10, fill=(255, 200, 60, 220))
    tv.elips((270, gy - 90, 450, gy + 90), fill=(255, 196, 46, 255))
    tv.dik((0, 470, 960, 520), 0, fill=(60, 120, 70, 255))
    # termometre
    tv.dik((700, 90, 760, 420), 30, fill=(240, 242, 248, 255))
    tv.elips((680, 390, 780, 490), fill=(240, 242, 248, 255))
    tv.elips((692, 402, 768, 478), fill=(220, 38, 38, 255))
    q = e((lt - 0.3) / 1.5)
    tv.dik((715, 420 - 300 * q, 745, 430), 15, fill=(220, 38, 38, 255))
    if yazi and q > 0.8:
        tv.yazi((850, 160), yazi[:6], 56, a((255, 255, 255), e((q - 0.8) / 0.2)))


def SES(sure):
    """Güneş yükselirken yükselen ton, termometrede ping."""
    return [(0.1, "yukari", 0.45), (1.2, "ping", 0.3)]
