"""Elektrik kesintisi: ampul titreyip söner, şehir pencereleri sırayla kararır, takvim/saat etiketi belirir."""
import math

from sahneler import a, ease_out, asma, takip
from _ortak import BEYAZ, GRI, ALTIN, KOYU, TURUNCU

BILGI = {"ad": "elektrik_kesintisi",
         "anlatir": "Tavandan sarkan ampul sallanır, birkaç kez titreyip söner; arkadaki şehir silüetinin pencereleri bloktan bloğa kararır, sonda turuncu uyarı etiketinde kesinti bilgisi (yazı) belirir",
         "kullan": "planlı elektrik kesintisi duyurusu (ilçe, saat), bakım çalışması, elektrik arızası duyurusu",
         "kullanma": "deprem/sel sonrası kesinti (afet sahnesi gerekir), elektrik zammı (zam_etiketi), sabotaj iddiası",
         "yazi": "etikette: '09:00-17:00', 'KADIKÖY' (en fazla 12); yoksa KESİNTİ",
         "odak": (0.45, 0.4)}

YONETIM = """Hareket: ampul ipinde sönümlü sallanır (takip); söner kendinden önce düzensiz titrer; pencereler
bloktan bloğa ease_out ile kararır; etiket aşağıdan aşarak çıkar (asma). Işık: başta tek odak ampul, söndükten
sonra etiket. Kamera: yavaş yakınlaşma. Ses: elektrik vızıltısı, titreşimlerde tık, sönmede alçalan uğultu,
etikette bip."""

SONME = 1.3


def ciz(tv, lt, sure, yazi, r):
    # şehir
    bina = [(80, 260, 110), (200, 200, 90), (300, 290, 120), (580, 230, 100), (690, 180, 90), (790, 270, 120)]
    for i, (x, y, w) in enumerate(bina):
        tv.dik((x, y, x + w, 480), 4, fill=a((36, 42, 64), 1))
        karar = ease_out((lt - SONME - 0.1 - i * 0.12) / 0.2)
        for j in range(int((470 - y) / 36)):
            for c in range(int(w / 34)):
                yan = (i * 7 + j * 3 + c) % 4 != 0
                renk = (255, 214, 120) if yan and karar < 0.5 else (52, 58, 82)
                tv.dik((x + 10 + c * 34, y + 14 + j * 36, x + 26 + c * 34, y + 30 + j * 36), 2, fill=a(renk, 1))
    tv.dik((0, 478, 960, 520), 0, fill=a((24, 28, 44), 1))
    # ampul
    aci = 0.12 * math.sin(lt * 1.8) * math.exp(-lt * 0.3) + takip(lt, SONME, 0.08, 3, 1.5)
    ux, uy = 470, 0
    boy = 230
    bx, by = ux + boy * math.sin(aci), uy + boy * math.cos(aci)
    tv.cizgi([(ux, uy), (bx, by)], 4, fill=a((30, 30, 36), 1))
    tit = 1.0
    if lt > SONME - 0.5:
        tit = 1.0 if (math.sin(lt * 70) > 0.2 and lt < SONME) else 0.25
        if lt > SONME:
            tit = 0.0
    renk = tuple(int(c1 + (c2 - c1) * tit) for c1, c2 in zip((110, 110, 120), (255, 236, 160)))
    tv.dik((bx - 22, by, bx + 22, by + 24), 4, fill=a(GRI, 1))
    tv.elips((bx - 44, by + 16, bx + 44, by + 104), fill=a(renk, 1))
    tv.cizgi([(bx - 12, by + 40), (bx - 6, by + 64), (bx + 6, by + 46), (bx + 12, by + 64)], 3, fill=a((150, 120, 60) if tit < 0.5 else (255, 160, 40), 1))
    # etiket
    q = asma((lt - SONME - 0.8) / 0.5, 0.8)
    if lt > SONME + 0.8:
        t = (yazi or "KESİNTİ")[:12]
        w = 24 * len(t) + 60
        y = 520 - 120 * q
        tv.dik((480 - w / 2, y - 40, 480 + w / 2, y + 30), 16, fill=a(TURUNCU, 1))
        tv.yazi((480, y - 5), t, 40, a((40, 24, 10), 1))


def SES(sure):
    return [(0.0, "vizilti", 0.35, SONME), (SONME - 0.45, "tink", 0.25), (SONME - 0.2, "tink", 0.25),
            (SONME, "sonme", 0.6), (SONME + 0.85, "bip", 0.35)]
