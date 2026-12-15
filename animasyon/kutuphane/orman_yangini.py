"""Ormanlık tepede alevler; söndürme uçağı gelip su bırakır, alevler küçülür, beyaz buhar kalkar."""
import math
import random

from sahneler import a, ease_in_out, ease_out, ease_in
from _ortak import BEYAZ, GRI, TURUNCU, ALTIN

BILGI = {"ad": "orman_yangini",
         "anlatir": "Çam ağaçlı tepede titreyen alevler ve duman; soldan gelen söndürme uçağı alçalıp su bırakır, su düştüğü yerde alevler küçülür ve beyaz buhara döner. İnsan, hayvan ya da ev çizmez",
         "kullan": "orman yangınına müdahale, yangının kontrol altına alınması, yangın sezonu uyarısı, söndürme uçağı/helikopter haberi",
         "kullanma": "can kaybı ya da yerleşim yerine ulaşmış yangınlar, kundaklama iddiaları, devam eden ve sonucu belli olmayan felaket",
         "yazi": "yok",
         "odak": (0.62, 0.55)}

YONETIM = """Hareket: alevler farklı hızlarda titrer (sabit tempo yok); uçak ease_in_out ile alçalıp çıkar; su
damlaları ease_in ile düşer; alevler ease_out ile söner, yerini buhar alır. Işık: tek odak alevler (sıcak
havuz orada). Kamera: yavaş yakınlaşma. Ses: sürekli çıtırtı, uçak geçişinde jet, su bırakırken dalga."""

AGACLAR = [(120, 430), (210, 400), (300, 380), (400, 370), (500, 372), (600, 380), (690, 395), (780, 412), (860, 430)]
YANAN = [4, 5, 6, 7]


def _cam(tv, x, y, renk):
    tv.dik((x - 7, y - 20, x + 7, y + 10), 3, fill=a((90, 60, 40), 1))
    for k in range(3):
        w = 46 - k * 12
        tv.poli([(x - w, y - 20 - k * 32), (x + w, y - 20 - k * 32), (x, y - 80 - k * 32)], fill=a(renk, 1))


def _alev(tv, x, y, boy, lt, i):
    for k, renk in enumerate(((230, 70, 30), TURUNCU, ALTIN)):
        s = boy * (1 - k * 0.28)
        t = 1 + 0.12 * math.sin(lt * (11 + i) + k * 1.7) + 0.08 * math.sin(lt * 17 + i)
        w = 30 * s
        tv.poli([(x - w, y), (x - w * 0.6, y - 60 * s * t), (x - w * 0.1, y - 40 * s), (x, y - 110 * s * t),
                 (x + w * 0.3, y - 50 * s), (x + w * 0.7, y - 70 * s * t), (x + w, y)], fill=a(renk, 1))


def ciz(tv, lt, sure, yazi, r):
    tv.poli([(0, 520), (0, 430)] + [(x, 360 + 70 * ((x - 480) / 480) ** 2) for x in range(0, 961, 40)] +
            [(960, 520)], fill=a((40, 70, 50), 1))
    uc = 1.4   # suyun düştüğü an
    sonme = ease_out((lt - uc - 0.4) / 1.4)
    rr = random.Random(5)
    # duman (yanarken gri, sönerken beyaz buhar)
    for k in range(12):
        f = (lt * 0.35 + k / 12) % 1
        x = 520 + rr.uniform(-140, 140) + 60 * f
        y = 330 - 280 * f
        s = 30 + 60 * f
        renk = tuple(int(c1 + (c2 - c1) * sonme) for c1, c2 in zip((110, 110, 120), (235, 238, 245)))
        tv.elips((x - s, y - s, x + s, y + s), fill=a(renk, 0.55 * (1 - f)))
    for i, (x, y) in enumerate(AGACLAR):
        yanik = i in YANAN
        _cam(tv, x, y, (60, 120, 70) if not yanik else (int(60 + 40 * (1 - sonme)), 90, 60))
        if yanik:
            _alev(tv, x, y - 20, 1.1 * (1 - sonme) + 0.05, lt, i)
    # uçak
    p = (lt - 0.2) / 2.6
    if 0 < p < 1:
        x = -200 + 1360 * ease_in_out(p)
        y = 120 + 50 * math.sin(math.pi * p)
        tv.dik((x - 110, y - 18, x + 90, y + 18), 16, fill=a((240, 200, 40), 1))
        tv.poli([(x - 20, y - 6), (x + 30, y - 6), (x - 40, y - 70), (x - 70, y - 70)], fill=a((220, 60, 40), 1))
        tv.poli([(x - 110, y - 10), (x - 80, y - 10), (x - 110, y - 52), (x - 128, y - 52)], fill=a((220, 60, 40), 1))
        tv.elips((x + 60, y - 12, x + 86, y + 6), fill=a((120, 190, 240), 1))
        tv.dik((x - 30, y + 14, x + 40, y + 30), 6, fill=a((200, 60, 40), 1))
    # su perdesi
    for k in range(40):
        t0 = uc + (k % 10) * 0.04
        q = (lt - t0) / 0.6
        if 0 < q < 1:
            sx = 470 + (k * 37) % 260
            y = 150 + 230 * ease_in(q)
            tv.elips((sx - 7, y - 12, sx + 7, y + 12), fill=a((140, 200, 255), 1 - q * 0.4))


def SES(sure):
    return [(0.0, "citirti", 0.55, sure), (0.2, "jet", 0.55, 2.6), (1.4, "dalga", 0.5, 1.4)]
