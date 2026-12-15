"""Mezuniyet: kep havaya fırlatılır, dönerek yükselir, püskülü sallanır; diploma rulosu açılır, konfeti."""
import math

from sahneler import a, ease_out, ease_in, hazirlik, takip, asma
from _ortak import konfeti, parilti, BEYAZ, GRI, TURUNCU, KOYU, ALTIN, KIRMIZI

BILGI = {"ad": "mezuniyet",
         "anlatir": "Siyah mezuniyet kepi önce hafifçe iner (hazırlık), dönerek havaya fırlar ve geri düşer, altın püskülü her dönüşte sallanır; altta kurdeleli diploma rulosu açılır, konfeti yağar",
         "kullan": "mezuniyet töreni, üniversite tercih/kayıt sonuçları, burs, diploma denkliği, öğretmen atamaları gibi eğitim başarıları",
         "kullanma": "okul kapanması/tatil (okul_tatil), sınav takvimi (sinav), öğrenci görüntüsü gerektiren olaylar",
         "yazi": "diplomada: 'MEZUN', '2026' (en fazla 6); yoksa boş",
         "odak": (0.5, 0.45)}

YONETIM = """Hareket: kep önce biraz aşağı iner (hazırlık), ease_out ile yükselirken döner, tepede yavaşlar,
ease_in ile düşer; püskül her zaman bir adım geriden gelir (takip); diploma rulosu ease_out ile açılır.
Işık: tek odak kep. Kamera: yavaş yakınlaşma. Ses: fırlatmada yükselen ton, tepede pop, diplomada kağıt,
konfetide pat ve alkış."""


def ciz(tv, lt, sure, yazi, r):
    # diploma
    d = ease_out((lt - 1.6) / 0.6)
    if lt > 1.4:
        cy = 430
        w = 40 + 260 * d
        tv.dik((480 - w, cy - 40, 480 + w, cy + 40), 6, fill=a((250, 244, 225), 1))
        tv.elips((480 - w - 20, cy - 46, 480 - w + 20, cy + 46), fill=a((235, 225, 200), 1))
        tv.elips((480 + w - 20, cy - 46, 480 + w + 20, cy + 46), fill=a((235, 225, 200), 1))
        tv.dik((470, cy - 40, 490, cy + 40), 0, fill=a(KIRMIZI, 1))
        if yazi and d > 0.6:
            tv.yazi((480 + 130, cy), yazi[:6], 36, a(KOYU, (d - 0.6) / 0.4))
            tv.yazi((480 - 130, cy), "★", 40, a(ALTIN, (d - 0.6) / 0.4))
    # kep uçuşu
    if lt < 0.3:
        y = 300 + 20 * math.sin(math.pi * lt / 0.3)
    elif lt < 1.0:
        y = 320 - 240 * ease_out((lt - 0.3) / 0.7)
    elif lt < 1.6:
        y = 80 + 220 * ease_in((lt - 1.0) / 0.6)
    else:
        y = 300 - abs(takip(lt, 1.6, 24, 5.0, 1.6))
    don = 0 if lt < 0.3 else (lt - 0.3) * 7 * max(0.0, 1 - (lt - 0.3) / 1.6)
    aci = 0.35 * math.sin(don)
    cx = 480
    ca, sa = math.cos(aci), math.sin(aci)
    def k(x, yy):
        return (cx + x * ca - yy * sa, y + x * sa + yy * ca)
    tv.poli([k(-70, 0), k(70, 0), k(70, 60), k(-70, 60)], fill=a((30, 30, 40), 1))
    tv.poli([k(-160, -10), k(0, -60), k(160, -10), k(0, 40)], fill=a((40, 40, 52), 1))
    tv.elips(tuple(list(k(-10, -20)) + list(k(10, 0))), fill=a(ALTIN, 1))
    sal = takip(lt, 1.6, 0.9, 3.0, 1.5) - 0.6 * math.sin(don * 1.3)
    px, py = k(0, -10)
    ux, uy = px + 120 * math.cos(0.2 + sal * 0.5), py + 20 + 60 * abs(math.sin(0.6 + sal * 0.4))
    tv.cizgi([(px, py), (ux, uy)], 5, fill=a(ALTIN, 1))
    tv.poli([(ux - 10, uy), (ux + 10, uy), (ux + 14, uy + 50), (ux - 14, uy + 50)], fill=a(ALTIN, 1))
    if lt > 1.8:
        konfeti(tv, lt, 1.8, tohum=6, n=40)
        f = (lt * 1.3) % 1
        parilti(tv, 680, 200, 24 * math.sin(math.pi * f))


def SES(sure):
    return [(0.3, "yukari", 0.5), (1.0, "pop", 0.4), (1.6, "tink", 0.3), (1.6, "kagit", 0.45),
            (1.8, "pat", 0.5), (1.85, "alkis", 0.4, max(1.0, sure - 1.9))]
