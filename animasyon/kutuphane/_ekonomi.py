"""Kur ve borsa sahnelerinin ortak çizimi (yükseliş ve düşüş aynı kodu yön bayrağıyla kullanır)."""
import math
import random

from sahneler import a, ease_out, ease_in_out, hazirlik, takip, asma
from _ortak import ok, KOYU, GRI, BEYAZ, YESIL, KIRMIZI, ALTIN, LACIVERT


def _yazi_hap(tv, x, y, yazi, renk, p):
    if not yazi or p <= 0:
        return
    w = 26 * len(yazi) + 50
    s = 0.6 + 0.4 * asma(p)
    tv.dik((x - w / 2 * s, y - 34 * s, x + w / 2 * s, y + 34 * s), 30 * s, fill=a(renk, p))
    tv.yazi((x, y), yazi, int(44 * s), a((20, 24, 36), p))


def doviz_tabela(tv, lt, sure, yazi, yukari):
    renk = YESIL if yukari else KIRMIZI
    # tabela kasası: yukarıdan iner, hafifçe aşar ve oturur
    p0 = asma((lt - 0.0) / 0.6, 0.8)
    oy = -420 * (1 - p0)
    tv.dik((120, 70 + oy, 640, 470 + oy), 22, fill=(22, 26, 44, 255), outline=a(GRI, 0.8), width=5)
    tv.dik((120, 70 + oy, 640, 130 + oy), 22, fill=a(LACIVERT, 1))
    tv.yazi((380, 101 + oy), "DÖVİZ", 34, a(BEYAZ, 0.9))
    for i, (sembol, yy) in enumerate((("$", 215), ("€", 360))):
        yy += oy
        # sembol karosu döner tabela gibi çevrilir (flap): yüksekliği cos ile daralıp açılır
        q = min(1.0, max(0.0, (lt - 0.45 - i * 0.25) / 0.4))
        h = 52 * abs(math.cos(math.pi * q)) if q < 1 else 52
        tv.dik((160, yy - h, 280, yy + h), 10, fill=a((50, 58, 90), 1))
        if q >= 0.5:
            tv.yazi((220, yy), sembol, 76, a(ALTIN, 1))
        # mini çizgi: değerin yönü (rakam yok, uydurma kur yazılmaz)
        n = 10
        c = ease_in_out((lt - 0.8 - i * 0.25) / 1.4)
        if c > 0:
            rr = random.Random(7 + i)
            pts = []
            for k in range(n):
                f = k / (n - 1)
                trend = f if yukari else 1 - f
                pts.append((320 + 280 * f, yy + 40 - 80 * trend + rr.uniform(-12, 12)))
            m = c * (n - 1)
            goster = pts[:int(m) + 1]
            if int(m) < n - 1:
                x0, y0 = pts[int(m)]
                x1, y1 = pts[int(m) + 1]
                fr = m - int(m)
                goster.append((x0 + (x1 - x0) * fr, y0 + (y1 - y0) * fr))
            if len(goster) > 1:
                tv.cizgi(goster, 6, fill=a(renk, 1))
            x, y = goster[-1]
            tv.elips((x - 9, y - 9, x + 9, y + 9), fill=a(BEYAZ, 1))
    # büyük ok: kısa geri çekilme, fırlar, hafifçe aşar; durunca sallanır
    p = hazirlik((lt - 1.3) / 0.9, 0.12, 0.8)
    if lt > 1.3:
        sal = takip(lt, 2.2, 14, 4.0, 2.6)
        boy = 250
        if yukari:
            taban = 470 - 120 * p
            ok(tv, 820 + sal, taban, boy * min(1.0, 0.4 + 0.6 * p), True, renk)
        else:
            taban = 70 + 120 * p
            ok(tv, 820 + sal, taban, boy * min(1.0, 0.4 + 0.6 * p), False, renk)
    _yazi_hap(tv, 820, 445 if yukari else 95, (yazi or "")[:8], renk, ease_out((lt - 2.3) / 0.4))


def doviz_ses(sure, yukari):
    return [(0.0, "kagit", 0.4), (0.5, "flap", 0.6), (0.75, "flap", 0.6), (0.85, "cizik", 0.4),
            (1.45, "yukari" if yukari else "asagi", 0.6), (2.25, "pop", 0.5)]


def borsa(tv, lt, sure, yazi, yukari):
    renk = YESIL if yukari else KIRMIZI
    # eksen ve ızgara
    tv.cizgi([(80, 60), (80, 470), (900, 470)], 4, fill=a(BEYAZ, 0.6))
    for k in range(1, 5):
        tv.cizgi([(80, 470 - k * 85), (900, 470 - k * 85)], 1, fill=a(BEYAZ, 0.12))
    rr = random.Random(21 if yukari else 22)
    n = 11
    seviye = 0.15 if yukari else 0.9
    mumlar = []
    for i in range(n):
        acilis = seviye
        hedef = (0.15 + 0.75 * i / (n - 1)) if yukari else (0.9 - 0.75 * i / (n - 1))
        kapanis = hedef + rr.uniform(-0.07, 0.07)
        if i in (3, 7):   # gerçekçi: arada ters mum da olur
            kapanis = acilis - (0.08 if yukari else -0.08)
        yuk = max(acilis, kapanis) + rr.uniform(0.02, 0.06)
        dus = min(acilis, kapanis) - rr.uniform(0.02, 0.06)
        mumlar.append((acilis, kapanis, yuk, dus))
        seviye = kapanis
    son = None
    for i, (ac, ka, yu, du) in enumerate(mumlar):
        q = (lt - 0.2 - i * 0.16) / 0.35
        if q <= 0:
            continue
        s = asma(q, 0.9)   # mum aşağıdan büyüyüp yerine oturur
        x = 120 + i * 62
        def y(v):
            return 470 - 380 * v
        orta = (y(ac) + y(ka)) / 2
        artis = ka >= ac
        r = YESIL if artis else KIRMIZI
        tv.cizgi([(x, orta + (y(yu) - orta) * s), (x, orta + (y(du) - orta) * s)], 3, fill=a(r, 0.9))
        y0, y1 = sorted((y(ac), y(ka)))
        h0 = orta + (y0 - orta) * s
        h1 = orta + (y1 - orta) * s
        tv.dik((x - 22, h0, x + 22, max(h0 + 6, h1)), 4, fill=a(r, 1))
        son = (x, y(ka))
    # fiyat çizgisi ve etiket son mumu izler
    if son:
        x, yy = son
        tv.cizgi([(x + 28, yy), (800, yy)], 2, fill=a(renk, 0.7))
        tv.elips((x - 10, yy - 10, x + 10, yy + 10), fill=a(BEYAZ, 1))
    p = hazirlik((lt - 2.2) / 0.8, 0.12, 0.8)
    if lt > 2.2:
        sal = takip(lt, 3.0, 10, 4.0, 2.6)
        ok(tv, 880 + sal, (330 - 90 * p) if yukari else (130 + 90 * p), 190 * min(1.0, 0.4 + 0.6 * p), yukari, renk)
    _yazi_hap(tv, 760, 110 if yukari else 420, (yazi or "")[:8], renk, ease_out((lt - 3.0) / 0.4))


def borsa_ses(sure, yukari):
    return [(0.2 + i * 0.16, "tink" if i % 2 else "pop", 0.25) for i in range(11)] + \
        [(2.3, "yukari" if yukari else "asagi", 0.6), (3.0, "pop", 0.4)]
