"""Akaryakıt pompası: tabanca kalkar, ucundan damla düşer, pompa ekranı döner, damla yere halka yapar."""
import math

from sahneler import a, ease_in, ease_out, hazirlik, takip
from _ortak import golge, kayan_yazi, BEYAZ, GRI, TURUNCU, KOYU

BILGI = {"ad": "akaryakit",
         "anlatir": "Turuncu akaryakıt pompası; tabanca hafif geri çekilip kalkar, ucundan büyük damla süzülüp düşer, yerde halka yapar; pompa ekranında rakamlar döner ve kaynaktaki fiyata oturur",
         "kullan": "benzin/motorin/LPG zammı ya da indirimi, akaryakıt fiyatı, EPDK düzenlemesi (yön için zam_etiketi/indirim_etiketi ile birlikte)",
         "kullanma": "petrol savaşları, tanker kazası, istasyon yangını",
         "yazi": "kaynaktaki litre fiyatı: '45,20' (en fazla 7); yoksa ekranda ₺ görünür",
         "odak": (0.45, 0.4)}

YONETIM = """Hareket: tabanca önce biraz geri çekilip (hazırlık) kalkar, durunca sallanır (takip); damla
ucunda yavaşça büyür, sonra ease_in ile düşer, yerde halka açılır; ekran rakamları döner tabela gibi kayar.
Işık: tek odak pompa ekranı. Kamera: yavaş yakınlaşma. Ses: tabancada tık, damlada pop + dalga, ekranda flap."""


def ciz(tv, lt, sure, yazi, r):
    golge(tv, 400, 480, 220, 0.35)
    # pompa gövdesi
    tv.dik((260, 120, 520, 470), 26, fill=a(TURUNCU, 1))
    tv.dik((250, 100, 530, 140), 16, fill=a((230, 120, 20), 1))
    tv.dik((236, 460, 544, 486), 8, fill=a(GRI, 1))
    tv.dik((290, 170, 490, 290), 14, fill=a(KOYU, 1))
    # ekran: rakamlar döner, kaynaktaki değere oturur
    hedef = (yazi or "₺")[:7]
    if lt < 2.0:   # uydurma rakam yok: sayaç çalışırken çizgiler yanıp söner, sonra kaynaktaki değer gelir
        yan = 0.45 + 0.55 * abs(math.sin(lt * 6))
        tv.yazi((390, 230), "--,--", 50, a((120, 255, 160), yan))
        for k in range(5):
            f = ((lt - 0.6) * 1.5 + k / 5) % 1
            if lt > 0.6:
                tv.dik((300 + 180 * f, 270, 312 + 180 * f, 276), 2, fill=a((120, 255, 160), 0.6))
    else:
        kayan_yazi(tv, 390, 230, "--,--", hedef, ease_out((lt - 2.0) / 0.35), 54, (120, 255, 160))
    tv.dik((300, 320, 480, 350), 8, fill=a((255, 210, 150), 1))
    # hortum ve tabanca
    p = hazirlik((lt - 0.1) / 0.8, 0.1, 0.7)
    sal = takip(lt, 0.9, 0.12, 4.0, 2.0)
    aci = -0.5 * p + sal
    hx, hy = 540, 220
    tv.cizgi([(520, 380), (590, 400), (620, 330), (hx + 60, hy + 20)], 14, fill=a((40, 40, 50), 1))
    ca, sa = math.cos(aci), math.sin(aci)
    def d(x, y):
        return (hx + 60 + x * ca - y * sa, hy + x * sa + y * ca)
    tv.poli([d(0, -20), d(110, -26), d(110, 16), d(40, 20), d(30, 60), d(0, 60)], fill=a((60, 64, 80), 1))
    tv.poli([d(110, -14), d(200, 4), d(200, 14), d(110, 6)], fill=a(GRI, 1))
    ux, uy = d(200, 10)
    # damla: uçta büyür, düşer, yerde halka
    for n0 in (1.0, 2.4):
        f = (lt - n0) / 0.6
        if f <= 0:
            continue
        if f < 1:
            rr = 14 + 24 * ease_out(f)
            tv.elips((ux - rr * 0.8, uy, ux + rr * 0.8, uy + rr * 1.6), fill=a((255, 190, 60), 1))
            continue
        g = (lt - n0 - 0.6) / 0.45
        if g < 1:
            y = uy + (470 - uy) * ease_in(g)
            tv.poli([(ux, y - 34), (ux + 28, y + 14), (ux - 28, y + 14)], fill=a((255, 190, 60), 1))
            tv.elips((ux - 28, y - 6, ux + 28, y + 46), fill=a((255, 190, 60), 1))
        else:
            h = (lt - n0 - 1.05) / 0.7
            if h < 1:
                w = 20 + 90 * ease_out(h)
                tv.elips((ux - w, 470 - w * 0.18, ux + w, 470 + w * 0.18), outline=a((255, 190, 60), 1 - h), width=5)


def SES(sure):
    return [(0.25, "tink", 0.3), (0.6, "tikirti", 0.25, 1.4), (2.0, "flap", 0.5),
            (2.05, "pop", 0.45), (2.05, "dalga", 0.25, 0.6), (3.45, "pop", 0.45)]
