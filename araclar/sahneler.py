#!/usr/bin/env python3
"""
sahneler.py - Haberi anlatan, kodla çizilmiş animasyon sahneleri (Atahan'ın isteği, 15 Aralık 2026).

Sadece Pillow + numpy kullanır; kredi harcayan hiçbir araç yoktur. bulten_ritim.py her haber karesinde,
haber.json'daki "sahne" alanına göre buradaki sahneyi başlığın ve cümlenin altındaki boş alana çizer.
Yazı her zaman sahnenin üstünde kalır.

haber.json'da habere:
  "sahne": "para"                      (tek sahne)
  "sahne": ["araba", "ayrilik"]        (haber süresi ikiye bölünür, sırayla oynar)
  "sahne_yazi": "AYRILDI"              (isteğe bağlı: "ayrilik" damgası, "kurul" baloncuğu gibi kısa yazı,
                                        en fazla 14 karakter; sadece kaynakta yazan olayı anlatır)

Sahneler:
  para      yukarıdan dönerek düşen, yere çarpıp sekip kaybolan altın paralar ve banknotlar (para, maaş, fiyat, servet)
  araba     ekrandan hızla geçen yarış arabası, hız çizgileri, kenarda kulaklıklı takım patronu izler (F1, otomobil)
  ayrilik   bir kişi kapıdan çıkıp gider, üstüne kırmızı damga ("AYRILDI"; istifa, görevden ayrılık, transfer gidişi)
  kurul     yuvarlak masada oturan insanlar sırayla konuşur, kafalarında baloncuk: ₺ ve yukarı ok (toplantı, komisyon)
  ruzgar    eğilen ağaç, savrulan çizgiler, yağmur (fırtına, rüzgar uyarısı)
  yagmur    bulut ve yağmur damlaları, yerde su halkaları (sağanak, sel uyarısı)
  kar       yağan kar taneleri, yerde biriken kar (kar, kar tatili)
  grafik    yükselen çizgi grafik ve büyüyen sütunlar (artış, rekor, ekonomi verisi)
  dusus     düşen çizgi grafik (azalış; yorum değil, sadece kaynaktaki veri)
  futbol    top kaleye gider, file dalgalanır (futbol haberi, transfer)
  basketbol top potaya kavis çizerek girer (basketbol, EuroLeague, NBA)
  ucak      uçak kesik çizgili iz bırakarak geçer (uçuş, bilet, havalimanı)
  telefon   telefon ekranında mesaj baloncukları belirir (teknoloji, uygulama, sosyal medya)
  kupa      kupa yükselir, konfeti yağar (şampiyonluk, ödül)

Animasyon kütüphanesi: animasyon/kutuphane/*.py dosyaları otomatik yüklenir, katalog animasyon/kutuphane/KATALOG.md.

Kullanım:
  python3 araclar/sahneler.py liste                          (bütün sahneler: yerleşik + kütüphane)
  python3 araclar/sahneler.py onizle <klasör> [ad ...]        (her sahne için 5 sn sesli mp4 + jpg önizleme)
  python3 araclar/sahneler.py <sahne> <çıktı.jpg> [zaman_sn]  (tek kare)
"""
import math
import os
import random
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hareket  # noqa: E402  (ease, anticipation, follow-through, ışık: animasyon yönetimi ilkeleri)

BW, BH = 960, 520          # sahne alanı (karede x 60-1020)
SS = 2                     # yumuşak kenar için 2 kat büyük çizilip küçültülür
ALTIN = (255, 196, 46)
KOYU_ALTIN = (196, 132, 10)
YESIL = (70, 140, 80)
BEYAZ = (245, 246, 248)
GRI = (200, 210, 235)
KIRMIZI = (220, 38, 38)

SAHNELER = ["para", "araba", "ayrilik", "kurul", "ruzgar", "yagmur", "kar", "grafik", "dusus",
            "futbol", "basketbol", "ucak", "telefon", "kupa"]

_FONT = {}


def _font(boyut):
    if boyut not in _FONT:
        for y in ["/usr/share/fonts/opentype/inter/Inter-Black.otf", "C:/Windows/Fonts/ariblk.ttf",
                  "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]:
            if os.path.exists(y):
                _FONT[boyut] = ImageFont.truetype(y, boyut)
                break
    return _FONT[boyut]


def _e(x):
    x = max(0.0, min(1.0, x))
    return 1 - (1 - x) ** 3


def _a(renk, alfa):
    return tuple(renk[:3]) + (max(0, min(255, int(255 * alfa))),)


class Tuval:
    """2 kat büyük RGBA tuval; koordinatlar 960x520 sahne ölçeğinde verilir."""

    def __init__(self):
        self.im = Image.new("RGBA", (BW * SS, BH * SS), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.im)

    def _k(self, xy):
        # ters sırada verilen köşeler (x1 < x0 ya da y1 < y0) Pillow'da hata verir: sırala
        x0, y0, x1, y1 = xy
        return [min(x0, x1) * SS, min(y0, y1) * SS, max(x0, x1) * SS, max(y0, y1) * SS]

    def elips(self, xy, **kw):
        self.d.ellipse(self._k(xy), **self._kw(kw))

    def dik(self, xy, r=0, **kw):
        self.d.rounded_rectangle(self._k(xy), r * SS, **self._kw(kw))

    def poli(self, pts, **kw):
        self.d.polygon([(x * SS, y * SS) for x, y in pts], **self._kw(kw))

    def cizgi(self, pts, w=3, **kw):
        self.d.line([(x * SS, y * SS) for x, y in pts], width=int(w * SS), **self._kw(kw))

    def yazi(self, xy, t, boyut, renk, anchor="mm"):
        self.d.text((xy[0] * SS, xy[1] * SS), t, font=_font(boyut * SS), fill=renk, anchor=anchor)

    def _kw(self, kw):
        if "width" in kw:
            kw["width"] = int(kw["width"] * SS)
        return kw

    def sonuc(self, olcek=1.0):
        w, h = int(BW * olcek), int(BH * olcek)
        return self.im.resize((w, h), Image.LANCZOS)


# ---------------------------------------------------------------- ortak parçalar
def _para(tv, cx, cy, r, aci, alfa=1.0):
    w = max(3, abs(math.cos(aci)) * r)
    tv.elips((cx - w, cy - r, cx + w, cy + r), fill=_a(KOYU_ALTIN, alfa))
    w2 = max(2, w - r * 0.12)
    tv.elips((cx - w2, cy - r * 0.88, cx + w2, cy + r * 0.88), fill=_a(ALTIN, alfa))
    if w > r * 0.5:
        tv.yazi((cx, cy), "₺", int(r * 1.1), _a(KOYU_ALTIN, alfa))


def _banknot(tv, cx, cy, aci, alfa=1.0):
    ca, sa = math.cos(math.radians(aci)), math.sin(math.radians(aci))
    k = [(-80, -38), (80, -38), (80, 38), (-80, 38)]
    pts = [(cx + x * ca - y * sa, cy + x * sa + y * ca) for x, y in k]
    tv.poli(pts, fill=_a(YESIL, alfa), outline=_a((200, 235, 200), alfa))
    tv.elips((cx - 20, cy - 20, cx + 20, cy + 20), outline=_a((200, 235, 200), alfa), width=3)


def _insan(tv, cx, cy, s, renk, alfa=1.0, kol=0.0):
    """Basit insan simgesi: baş + gövde. cy ayak hizası."""
    tv.elips((cx - 16 * s, cy - 118 * s, cx + 16 * s, cy - 86 * s), fill=_a(renk, alfa))
    tv.dik((cx - 24 * s, cy - 82 * s, cx + 24 * s, cy - 30 * s), 12 * s, fill=_a(renk, alfa))
    # bacaklar
    tv.cizgi([(cx - 10 * s, cy - 34 * s), (cx - 12 * s, cy)], 9 * s, fill=_a(renk, alfa))
    tv.cizgi([(cx + 10 * s, cy - 34 * s), (cx + 12 * s, cy)], 9 * s, fill=_a(renk, alfa))
    if kol:
        tv.cizgi([(cx + 20 * s, cy - 74 * s), (cx + 20 * s + 34 * s * math.cos(kol),
                                                cy - 74 * s - 34 * s * math.sin(kol))], 8 * s, fill=_a(renk, alfa))


def _yer(tv, y=500, alfa=0.5):
    tv.dik((0, y, BW, y + 6), 3, fill=_a(BEYAZ, alfa * 0.6))


# ---------------------------------------------------------------- sahneler
def para(tv, lt, sure, v, r):
    zemin = 480
    _yer(tv, zemin + 20, 0.4)
    rr = random.Random(11)
    oge = []  # tüm rastgele değerler döngüden önce çekilir: kareler arasında titreme olmaz
    for i in range(22):
        oge.append((rr.uniform(40, BW - 40), rr.uniform(0, max(0.5, sure - 1.6)), rr.uniform(0.8, 1.2),
                    rr.uniform(22, 36), rr.uniform(5, 10), rr.uniform(-180, 180)))
    for i, (x, t0, hiz, boy, don, aci) in enumerate(oge):
        dt = lt - t0
        if dt < 0:
            continue
        y = -60 + 0.5 * 2200 * hiz * dt * dt   # yerçekimi: ease-in (hızlanarak düşer)
        alfa = 1.0
        if y >= zemin:
            tc = math.sqrt((zemin + 60) / (0.5 * 2200 * hiz))
            s = dt - tc
            y = zemin - max(0, 70 * math.sin(min(math.pi, s * 7))) * math.exp(-s * 2)
            alfa = max(0, 1 - s / 0.8)
            if alfa <= 0:
                continue
        if i % 3:
            _para(tv, x, y, boy, dt * don, alfa)
        else:
            _banknot(tv, x, y, aci * dt, alfa)


def para_yagmuru(t, W=1080, H=1920, adet=9, alfa=0.55):
    """Para haberinde tüm karelere biner: ekranın tamamında sürekli süzülen altın jeton ve banknotlar
    (Atahan, 17 Aralık 2026: 'sadece ilk sahne değil, diğer sahnelerde de bayağı para olsun').
    Rastgele değerler sabit tohumdan gelir, kareler arasında titreme olmaz. RGBA katman döner."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    rr = random.Random(23)
    f = _font(30)
    for i in range(adet):
        x = rr.uniform(30, W - 30)
        faz = rr.uniform(0, 8)
        per = rr.uniform(4.5, 7.5)
        boy = rr.uniform(24, 40)
        don = rr.uniform(3, 7) * rr.choice([-1, 1])
        sal = rr.uniform(10, 40)
        u = ((t + faz) % per) / per
        y = -90 + (H + 180) * (u ** 1.25)               # hafif hızlanarak düşer (ease-in)
        cx = x + sal * math.sin(t * 1.3 + i)
        ya = min(1.0, u / 0.08, (1 - u) / 0.08) * alfa  # üstte ve altta yumuşak belirir/kaybolur
        if ya <= 0:
            continue
        aci = (t + faz) * don
        if i % 3:   # jeton
            w = max(4, abs(math.cos(aci)) * boy)
            d.ellipse((cx - w, y - boy, cx + w, y + boy), fill=_a(KOYU_ALTIN, ya))
            w2 = max(3, w - boy * 0.14)
            d.ellipse((cx - w2, y - boy * 0.86, cx + w2, y + boy * 0.86), fill=_a(ALTIN, ya))
            if w > boy * 0.55:
                d.text((cx, y), "₺", font=f, fill=_a(KOYU_ALTIN, ya), anchor="mm")
        else:       # banknot
            ca, sa = math.cos(aci * 0.35), math.sin(aci * 0.35)
            k = [(-70, -34), (70, -34), (70, 34), (-70, 34)]
            pts = [(cx + (px * ca - py * sa) * boy / 36, y + (px * sa + py * ca) * boy / 36) for px, py in k]
            d.polygon(pts, fill=_a(YESIL, ya), outline=_a((200, 235, 200), ya))
            r = boy * 0.5
            d.ellipse((cx - r, y - r, cx + r, y + r), outline=_a((200, 235, 200), ya), width=3)
            d.text((cx, y), "₺", font=f, fill=_a((200, 235, 200), ya), anchor="mm")
    return im


def tl_gorseli(t, W=1080, H=1920, baslangic=0.6):
    """Türk lirası görseli (Atahan, 17 Aralık 2026: 'bazen Türk lirası görselleri görmek istiyorum'):
    sağ üstte hafifçe sallanan ₺ banknotu ve yanında ₺ madeni para. Sadece haber.json'da "tl_gorseli": true
    olan (para haberlerinin bir kısmında) çizilir; yazı alanına (y 560 sonrası) girmez. RGBA katman döner."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    a = min(1.0, max(0.0, (t - baslangic) / 0.5))
    if a <= 0:
        return im
    a = _e(a)
    d = ImageDraw.Draw(im)
    f_b, f_k = _font(84), _font(40)
    cx, cy = 790 + 14 * math.sin(t * 1.1), 430 - 40 * (1 - a) + 8 * math.sin(t * 1.7)
    ac = math.radians(-8 + 3 * math.sin(t * 0.9))
    ca, sa = math.cos(ac), math.sin(ac)
    def tp(x, y):
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)
    d.polygon([tp(-150, -80), tp(150, -80), tp(150, 80), tp(-150, 80)], fill=_a((46, 128, 84), a * 0.95),
              outline=_a((205, 238, 210), a))
    d.polygon([tp(-136, -66), tp(136, -66), tp(136, 66), tp(-136, 66)], outline=_a((150, 210, 165), a * 0.8), width=3)
    x0, y0 = tp(0, 0)
    d.ellipse((x0 - 52, y0 - 52, x0 + 52, y0 + 52), outline=_a((205, 238, 210), a), width=4)
    d.text((x0, y0), "₺", font=f_b, fill=_a((235, 250, 238), a), anchor="mm")
    d.text(tp(-108, -50), "100", font=f_k, fill=_a((205, 238, 210), a * 0.9), anchor="mm")
    d.text(tp(108, 50), "100", font=f_k, fill=_a((205, 238, 210), a * 0.9), anchor="mm")
    mx, my = 930 + 6 * math.sin(t * 1.4 + 1), 565 + 6 * math.sin(t * 1.2)
    w = max(10, abs(math.cos(t * 2.2)) * 62)
    d.ellipse((mx - w, my - 62, mx + w, my + 62), fill=_a(KOYU_ALTIN, a))
    if w > 34:
        d.ellipse((mx - w + 8, my - 54, mx + w - 8, my + 54), fill=_a(ALTIN, a))
        d.text((mx, my), "₺", font=_font(64), fill=_a(KOYU_ALTIN, a), anchor="mm")
    return im


def _f1(tv, x, y, govde, s=1.0):
    # yandan görünen yarış arabası (sağa doğru)
    tv.poli([(x - 170 * s, y - 20 * s), (x - 150 * s, y - 62 * s), (x - 120 * s, y - 62 * s),
             (x - 110 * s, y - 34 * s), (x - 30 * s, y - 40 * s), (x - 10 * s, y - 64 * s),
             (x + 30 * s, y - 64 * s), (x + 60 * s, y - 40 * s), (x + 175 * s, y - 30 * s),
             (x + 185 * s, y - 14 * s), (x - 170 * s, y - 8 * s)], fill=govde + (255,))
    tv.dik((x - 182 * s, y - 70 * s, x - 140 * s, y - 60 * s), 3, fill=govde + (255,))      # arka kanat
    tv.dik((x + 150 * s, y - 14 * s, x + 196 * s, y - 6 * s), 2, fill=(30, 30, 30, 255))   # ön kanat
    tv.elips((x - 4 * s, y - 78 * s, x + 26 * s, y - 52 * s), fill=(250, 220, 40, 255))       # kask
    for wx in (x - 120 * s, x + 110 * s):
        tv.elips((wx - 34 * s, y - 34 * s, wx + 34 * s, y + 34 * s), fill=(20, 20, 22, 255))
        tv.elips((wx - 14 * s, y - 14 * s, wx + 14 * s, y + 14 * s), fill=(150, 150, 160, 255))


def araba(tv, lt, sure, v, r):
    _yer(tv, 470, 0.5)
    # pist kenarı şeritleri
    for k in range(14):
        x = (k * 80 - lt * 900) % (BW + 80) - 40
        tv.dik((x, 478, x + 40, 490), 0, fill=(KIRMIZI if k % 2 else BEYAZ) + (200,))
    # izleyen takım patronu (sol altta, kulaklıklı)
    bak = 0.5 * math.sin(lt * 3)
    tur0 = 1.6
    for g0 in range(int(sure / tur0) + 1):   # araba geçince kol ve kafa onu izler, sonra yavaşça söner
        bak += 1.2 * hareket.takip(lt, g0 * tur0 + 0.9, 1.0, 3.5, 3.0) if lt > g0 * tur0 + 0.9 else 0
    _insan(tv, 110, 470, 2.0, GRI)
    tv.cizgi([(80, 240), (110, 222), (140, 240)], 7, fill=(30, 30, 30, 255))   # kulaklık
    tv.elips((72, 236, 90, 262), fill=(30, 30, 30, 255))
    tv.elips((130, 236, 148, 262), fill=(30, 30, 30, 255))
    tv.cizgi([(150, 320), (190 + 10 * bak, 300)], 8, fill=GRI + (255,))          # takip eden kol
    # araba geçişleri
    tur = 1.6
    for g in range(int(sure / tur) + 1):
        p = (lt - g * tur) / 1.1
        if 0 <= p <= 1:
            x = -320 + (BW + 640) * (0.45 * p + 0.55 * hareket.ease_in_out(p))   # sabit hız değil
            for h in range(6):
                yy = 380 + h * 14
                tv.cizgi([(x - 200 - h * 25, yy), (x - 420 - h * 30, yy)], 4, fill=_a(BEYAZ, 0.5 - h * 0.06))
            _f1(tv, x, 440, (205, 20, 30), 1.4)


def ayrilik(tv, lt, sure, v, r):
    yazi = (v or "AYRILDI")[:14]
    _yer(tv, 470, 0.5)
    # kapı
    tv.dik((740, 150, 900, 470), 6, fill=(60, 70, 100, 255))
    tv.dik((752, 162, 888, 470), 4, fill=(250, 210, 120, int(255 * _e(lt / 0.6))))
    # kişi kapıya yürür
    p = _e((lt - 0.2) / max(1.0, sure * 0.55))
    x = 200 + 600 * p
    adim = math.sin(lt * 10) * 10 * (1 - p)
    alfa = 1 - _e((p - 0.9) / 0.1)
    if alfa > 0:
        _insan(tv, x + adim * 0.2, 470, 2.2, GRI, alfa)
        tv.dik((x - 70, 340, x - 22, 390), 6, fill=_a((120, 80, 40), alfa))   # çanta
    # damga
    q = (lt - sure * 0.5) / 0.35
    if q > 0:
        s = 1 + 0.8 * (1 - _e(q))
        tv.dik((480 - 230 * s, 90 - 50 * s, 480 + 230 * s, 90 + 50 * s), 14, outline=_a(KIRMIZI, _e(q)),
               width=8)
        tv.yazi((480, 92), yazi, int(72 * s), _a(KIRMIZI, _e(q)))


def kurul(tv, lt, sure, v, r):
    yazi = v or "₺↑"
    cx, cy = 480, 360
    # masa
    tv.elips((cx - 300, cy - 70, cx + 300, cy + 70), fill=(120, 80, 50, 255))
    tv.elips((cx - 280, cy - 58, cx + 280, cy + 58), fill=(150, 104, 66, 255))
    kisiler = [(-330, -10), (-200, -95), (0, -120), (200, -95), (330, -10)]
    konusan = int(lt / 0.8) % len(kisiler)
    for i, (dx, dy) in enumerate(kisiler):
        x, y = cx + dx, cy + dy
        zip_ = 6 * math.sin(lt * 14) if i == konusan else 0
        tv.elips((x - 26, y - 110 + zip_, x + 26, y - 58 + zip_), fill=GRI + (255,))
        tv.dik((x - 40, y - 54, x + 40, y + 10), 18, fill=GRI + (255,))
    # konuşma baloncuğu
    dx, dy = kisiler[konusan]
    bx, by = cx + dx, cy + dy - 190
    bx = max(110, min(BW - 110, bx))
    faz = (lt % 0.8) / 0.8
    a = _e(faz / 0.25) * (1 - _e((faz - 0.8) / 0.2))
    tv.elips((bx - 100, by - 60, bx + 100, by + 50), fill=_a(BEYAZ, a))
    tv.poli([(bx - 10, by + 40), (bx + 20, by + 40), (bx + 4, by + 80)], fill=_a(BEYAZ, a))
    if yazi == "₺↑":
        tv.yazi((bx - 28, by - 4), "₺", 64, _a((30, 30, 40), a))
        tv.poli([(bx + 40, by - 40), (bx + 66, by - 6), (bx + 50, by - 6), (bx + 50, by + 30),
                 (bx + 30, by + 30), (bx + 30, by - 6), (bx + 14, by - 6)], fill=_a((40, 160, 70), a))
    else:
        tv.yazi((bx, by - 4), yazi[:8], 40, _a((30, 30, 40), a))


def _agac(tv, x, y, egim):
    ust = (x + 120 * math.sin(egim), y - 260)
    tv.cizgi([(x, y), ((x + ust[0]) / 2 + 10 * math.sin(egim), y - 130), ust], 18, fill=(90, 60, 40, 255))
    for k in range(5):
        a = egim + (k - 2) * 0.25
        tv.elips((ust[0] - 70 + 30 * math.sin(a) + k * 6, ust[1] - 60 + k * 12, ust[0] + 70 + 30 * math.sin(a),
                  ust[1] + 30 + k * 8), fill=(50, 120, 60, 235))


def ruzgar(tv, lt, sure, v, r):
    _yer(tv, 480, 0.5)
    egim = 0.35 + 0.15 * math.sin(lt * 5)
    _agac(tv, 260, 480, egim)
    _agac(tv, 700, 480, egim * 0.9)
    rr = random.Random(5)
    for i in range(18):
        y = rr.uniform(160, 460)
        hiz = rr.uniform(700, 1100)
        x = (rr.uniform(0, BW) + lt * hiz) % (BW + 300) - 150
        tv.cizgi([(x, y), (x + 120, y + 6 * math.sin(lt * 9 + i))], 4, fill=_a(BEYAZ, 0.55))
    for i in range(40):
        x0 = rr.uniform(0, BW)
        y = 150 + (rr.uniform(0, 340) + lt * 900) % 340
        x = (x0 + y * 0.5 + lt * 300) % BW
        tv.cizgi([(x, y), (x + 14, y + 26)], 3, fill=_a((170, 200, 255), 0.7))


def _bulut(tv, x, y, s, alfa=1.0):
    for dx, dy, rr in ((-60, 10, 50), (0, -20, 70), (70, 5, 55), (-20, 20, 55), (40, 25, 50)):
        tv.elips((x + (dx - rr) * s, y + (dy - rr) * s, x + (dx + rr) * s, y + (dy + rr) * s),
                 fill=_a((150, 160, 180), alfa))


def yagmur(tv, lt, sure, v, r):
    _yer(tv, 490, 0.5)
    _bulut(tv, 260 + 20 * math.sin(lt), 90, 1.4)
    _bulut(tv, 680 + 20 * math.sin(lt + 1), 70, 1.6)
    rr = random.Random(3)
    for i in range(60):
        x = rr.uniform(120, 860)
        y0 = rr.uniform(0, 380)
        y = 150 + (y0 + lt * 1100) % 340
        tv.cizgi([(x, y), (x - 4, y + 22)], 3, fill=_a((150, 190, 255), 0.85))
    for i in range(6):
        f = (lt * 1.3 + i / 6) % 1
        x = 150 + i * 130
        tv.elips((x - 50 * f, 492 - 10 * f, x + 50 * f, 492 + 10 * f), outline=_a((150, 190, 255), 1 - f), width=3)


def kar(tv, lt, sure, v, r):
    yuk = 20 + 50 * _e(lt / max(1.0, sure))
    tv.poli([(0, 500 - yuk)] + [(x, 500 - yuk - 12 * math.sin(x / 90)) for x in range(0, BW + 1, 60)] +
            [(BW, 520), (0, 520)], fill=(240, 245, 255, 235))
    rr = random.Random(9)
    for i in range(70):
        x0 = rr.uniform(0, BW)
        s = rr.uniform(4, 11)
        y = (rr.uniform(0, 520) + lt * rr.uniform(80, 160)) % 520
        x = x0 + 20 * math.sin(lt * 1.5 + i)
        tv.elips((x - s, y - s, x + s, y + s), fill=_a(BEYAZ, 0.9))


def _grafik(tv, lt, sure, yukari=True):
    tv.cizgi([(80, 60), (80, 470), (900, 470)], 4, fill=_a(BEYAZ, 0.7))
    deg = [0.2, 0.32, 0.28, 0.45, 0.52, 0.7, 0.86] if yukari else [0.86, 0.7, 0.74, 0.55, 0.48, 0.32, 0.2]
    p = _e(lt / max(1.0, sure * 0.6))
    for i, d in enumerate(deg):
        h = 380 * d * _e((lt - i * 0.12) / 0.6)
        x = 130 + i * 110
        tv.dik((x, 470 - h, x + 60, 470), 8, fill=(255, 150, 40, 170))
    n = 1 + p * (len(deg) - 1)
    pts = []
    for i in range(int(n) + 1):
        f = min(1, n - i) if i == int(n) else 1
        if i >= len(deg):
            break
        x = 160 + i * 110
        y = 470 - 380 * deg[i]
        if i > 0 and f < 1:
            px, py = pts[-1]
            x, y = px + (x - px) * f, py + (y - py) * f
        pts.append((x, y))
    if len(pts) > 1:
        tv.cizgi(pts, 8, fill=(80, 220, 120, 255) if yukari else (240, 70, 70, 255))
    x, y = pts[-1]
    tv.elips((x - 14, y - 14, x + 14, y + 14), fill=BEYAZ + (255,))
    if p >= 1:
        ok = -1 if yukari else 1
        tv.poli([(x + 40, y + 30 * ok), (x + 70, y - 10 * ok), (x + 100, y + 30 * ok)],
                fill=(80, 220, 120, 255) if yukari else (240, 70, 70, 255))


def grafik(tv, lt, sure, v, r):
    _grafik(tv, lt, sure, True)


def dusus(tv, lt, sure, v, r):
    _grafik(tv, lt, sure, False)


def futbol(tv, lt, sure, v, r):
    _yer(tv, 480, 0.6)
    # kale
    gx = 700
    tv.cizgi([(gx, 480), (gx, 230), (gx + 220, 230), (gx + 220, 480)], 10, fill=BEYAZ + (255,))
    faz = (lt % 2.0) / 2.0
    titre = 10 * math.sin(lt * 30) * max(0, 1 - (faz - 0.45) * 4) if faz > 0.45 else 0
    for k in range(1, 8):
        x = gx + k * 27
        tv.cizgi([(x + titre * 0.5, 235), (x + titre, 478)], 2, fill=_a(BEYAZ, 0.45))
    for k in range(1, 9):
        y = 230 + k * 28
        tv.cizgi([(gx + 4, y), (gx + 216 + titre, y)], 2, fill=_a(BEYAZ, 0.45))
    ham = min(1, faz / 0.45)
    p = hareket.ease_out(max(0.0, (ham - 0.12) / 0.88))   # şuttan önce kısa bekleyiş, sonra hızlı çıkış
    geri = 22 * math.sin(math.pi * min(1.0, ham / 0.12)) if ham < 0.12 else 0   # topa vurmadan önce geri çekilme
    x = 120 + (gx + 110 - 120) * p - geri
    y = 450 - 220 * math.sin(math.pi * p * 0.9) + 60 * p
    _top(tv, x, y, 34, lt * 12 * (1 if ham >= 0.12 else 0.2))


def _top(tv, x, y, r, aci):
    tv.elips((x - r, y - r, x + r, y + r), fill=BEYAZ + (255,), outline=(30, 30, 30, 255), width=3)
    for k in range(5):
        a = aci + k * 2 * math.pi / 5
        px, py = x + r * 0.55 * math.cos(a), y + r * 0.55 * math.sin(a)
        tv.elips((px - r * 0.22, py - r * 0.22, px + r * 0.22, py + r * 0.22), fill=(30, 30, 30, 255))


def basketbol(tv, lt, sure, v, r):
    _yer(tv, 500, 0.5)
    # pota (direk + panya + çember + file)
    tv.dik((870, 120, 890, 500), 4, fill=_a((90, 100, 120), 1))
    tv.dik((700, 110, 880, 250), 8, fill=_a(BEYAZ, 0.95))
    tv.dik((745, 160, 835, 225), 3, outline=(220, 70, 40, 255), width=5)
    faz = (lt % 1.6) / 1.6
    sal = 8 * math.sin(lt * 25) if 0.6 < faz < 0.85 else 0
    for k in range(6):
        x = 676 + k * 22
        tv.cizgi([(x, 256), (x + 6 + sal, 330)], 3, fill=_a(BEYAZ, 0.75))
    tv.dik((662, 248, 794, 260), 4, fill=(230, 90, 40, 255))
    p = min(1, faz / 0.6)
    x = 120 + (728 - 120) * p
    y = 470 - 420 * math.sin(math.pi * p * 0.86) + 160 * p * p
    if faz > 0.6:
        x = 728
        y = 250 + (faz - 0.6) * 620
    r = 46
    tv.elips((x - r, y - r, x + r, y + r), fill=(232, 110, 30, 255))
    a = lt * 8
    tv.cizgi([(x - r * math.cos(a), y - r * math.sin(a)), (x + r * math.cos(a), y + r * math.sin(a))], 4,
             fill=(60, 30, 10, 255))
    tv.cizgi([(x + r * math.sin(a), y - r * math.cos(a)), (x - r * math.sin(a), y + r * math.cos(a))], 4,
             fill=(60, 30, 10, 255))
    # atan oyuncu
    _insan(tv, 120, 500, 2.0, GRI, 1.0, kol=1.2 if faz < 0.2 else 0.6)


def ucak(tv, lt, sure, v, r):
    p = hareket.ease_in((lt % 3.0) / 3.0) * 0.6 + ((lt % 3.0) / 3.0) * 0.4   # kalkış: hızlanarak
    x = -120 + (BW + 240) * p
    y = 380 - 260 * p
    for k in range(int(p * 30)):
        q = k / 30
        tx, ty = -120 + (BW + 240) * q, 380 - 260 * q
        if k % 2 == 0:
            tv.elips((tx - 5, ty + 26, tx + 5, ty + 36), fill=_a(BEYAZ, 0.6))
    a = math.atan2(-260, BW + 240)
    ca, sa = math.cos(a), math.sin(a)

    def d(px, py):
        return (x + px * ca - py * sa, y + px * sa + py * ca)
    tv.poli([d(-110, -14), d(100, -14), d(130, 0), d(100, 14), d(-110, 14)], fill=BEYAZ + (255,))
    tv.poli([d(-10, -10), d(30, -10), d(-20, -90), d(-45, -90)], fill=(255, 150, 40, 255))
    tv.poli([d(-10, 10), d(30, 10), d(-20, 90), d(-45, 90)], fill=(255, 150, 40, 255))
    tv.poli([d(-110, -10), d(-80, -10), d(-100, -50), d(-120, -50)], fill=(255, 150, 40, 255))
    _bulut(tv, 200 + (lt * 40) % 900 - 100, 420, 0.7, 0.6)


def telefon(tv, lt, sure, v, r):
    x0, y0 = 360, 130
    tv.dik((x0, y0, x0 + 240, y0 + 390), 32, fill=(25, 28, 40, 255), outline=(120, 130, 160, 255), width=6)
    tv.dik((x0 + 14, y0 + 34, x0 + 226, y0 + 366), 16, fill=(235, 240, 248, 255))
    for i in range(5):
        a = _e((lt - 0.3 - i * 0.6) / 0.3)
        if a <= 0:
            continue
        sag = i % 2
        bw = 130 + (i * 37) % 50
        by = y0 + 50 + i * 64 - max(0, (lt - 2.6) * 30)
        if by < y0 + 40:
            continue
        bx = x0 + 214 - bw if sag else x0 + 26
        tv.dik((bx, by, bx + bw, by + 46), 18, fill=_a((255, 150, 40) if sag else (200, 205, 220), a))
    # parıltı
    k = (lt * 2) % 1
    tv.poli([(x0 + 290, 150 - 30 * k), (x0 + 302, 178), (x0 + 330, 190), (x0 + 302, 202), (x0 + 290, 230),
             (x0 + 278, 202), (x0 + 250, 190), (x0 + 278, 178)], fill=_a(ALTIN, 1 - k * 0.6))


def kupa(tv, lt, sure, v, r):
    p = hareket.hazirlik(lt / 0.9, 0.06, 0.6)   # kısa çömelme, sonra yükselip hafif taşar
    y = 520 - 420 * p
    sal = hareket.takip(lt, 0.9, 6.0, 4.0, 3.0)   # durunca üst parça biraz daha sallanır
    tv.poli([(400 + sal, y), (560 + sal, y), (540, y + 140), (420, y + 140)], fill=ALTIN + (255,))
    tv.elips((340 + sal, y + 10, 410 + sal, y + 90), outline=ALTIN + (255,), width=12)
    tv.elips((550 + sal, y + 10, 620 + sal, y + 90), outline=ALTIN + (255,), width=12)
    tv.dik((460, y + 140, 500, y + 200), 4, fill=KOYU_ALTIN + (255,))
    tv.dik((410, y + 200, 550, y + 240), 8, fill=KOYU_ALTIN + (255,))
    rr = random.Random(4)
    renkler = [(255, 150, 40), (80, 200, 255), (255, 80, 120), (120, 230, 120), ALTIN]
    kon = [(rr.uniform(0.6, 1.4), rr.uniform(40, BW - 40), rr.uniform(120, 220)) for _ in range(60)]
    for i, (t0, x0, vy) in enumerate(kon):
        dt = lt - t0
        if dt < 0:
            continue
        x = x0 + 30 * math.sin(dt * 3 + i)
        yy = -20 + dt * vy
        if yy > 520:
            continue
        a = dt * 4 + i
        tv.poli([(x + 10 * math.cos(a), yy + 6 * math.sin(a)), (x - 10 * math.cos(a), yy - 6 * math.sin(a)),
                 (x - 10 * math.cos(a) + 4, yy - 6 * math.sin(a) + 8), (x + 10 * math.cos(a) + 4,
                                                                         yy + 6 * math.sin(a) + 8)],
                fill=renkler[i % 5] + (255,))


# ---------------------------------------------------------------- animasyon kütüphanesi
# Atahan'ın isteği (15 Aralık 2026): üretilen her animasyon isimlendirilip depoda saklanır ve
# tekrar gerektiğinde yeniden kullanılır. Yerleşik 14 sahnenin yanında animasyon/kutuphane/*.py
# dosyaları otomatik yüklenir. Her dosyada:
#   BILGI = {"ad": "okul_tatil", "anlatir": "...", "kullan": "...", "kullanma": "..."}
#   def ciz(tv, lt, sure, yazi, r): ...      (tv: Tuval, lt: sahne içi saniye, sure: sahne süresi)
# Yardımcılar: Tuval, para_ciz, banknot_ciz, insan_ciz, yer_ciz, bulut_ciz, top_ciz, e (yumuşatma), a (renk+alfa)
KUTUPHANE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "animasyon", "kutuphane")
KUTUPHANE_BILGI = {}
KUTUPHANE_SES = {}   # kütüphane dosyası SES(sure) tanımlarsa buraya girer


def _kutuphane_yukle():
    import importlib.util
    if not os.path.isdir(KUTUPHANE):
        return
    if KUTUPHANE not in sys.path:   # sahneler ortak yardımcıları `from _ortak import ...` ile alabilsin
        sys.path.insert(0, KUTUPHANE)
    for ad in sorted(os.listdir(KUTUPHANE)):
        if not ad.endswith(".py") or ad.startswith("_"):
            continue
        yol = os.path.join(KUTUPHANE, ad)
        try:
            spec = importlib.util.spec_from_file_location("kutuphane_" + ad[:-3], yol)
            mod = importlib.util.module_from_spec(spec)
            spec.loader.exec_module(mod)
            bilgi = getattr(mod, "BILGI", {})
            isim = bilgi.get("ad") or ad[:-3]
            if isim in ISLEVLER:
                print(f"UYARI: kütüphanede aynı isimli sahne var, atlandı: {isim}", file=sys.stderr)
                continue
            ISLEVLER[isim] = mod.ciz
            KUTUPHANE_BILGI[isim] = bilgi
            if hasattr(mod, "SES"):
                KUTUPHANE_SES[isim] = mod.SES
            SAHNELER.append(isim)
        except Exception as hata:  # bozuk bir kütüphane dosyası bülteni durdurmasın
            print(f"UYARI: kütüphane sahnesi yüklenemedi ({ad}): {hata}", file=sys.stderr)


# kütüphane dosyaları için kısa adlar
para_ciz, banknot_ciz, insan_ciz, yer_ciz, bulut_ciz, top_ciz, e, a = (
    _para, _banknot, _insan, _yer, _bulut, _top, _e, _a)
# hareket ilkeleri (kütüphane sahneleri için): ease_in, ease_out, ease_in_out, hazirlik, takip, yay, sicrama, asma
ease_in, ease_out, ease_in_out = hareket.ease_in, hareket.ease_out, hareket.ease_in_out
hazirlik, takip, yay, sicrama, asma = hareket.hazirlik, hareket.takip, hareket.yay, hareket.sicrama, hareket.asma

ISLEVLER = {"para": para, "araba": araba, "ayrilik": ayrilik, "kurul": kurul, "ruzgar": ruzgar,
            "yagmur": yagmur, "kar": kar, "grafik": grafik, "dusus": dusus, "futbol": futbol,
            "basketbol": basketbol, "ucak": ucak, "telefon": telefon, "kupa": kupa}


_kutuphane_yukle()


def _onizleme_sesi(ad, sure, wav):
    """Sahnenin ses olaylarını (sahne_sesleri.py) karıştırıp wav yazar. Sesi yoksa False döner."""
    import wave
    import sahne_sesleri
    olaylar = ses_olaylari({"sahne": ad}, sure)
    if not olaylar:
        return False
    sr = sahne_sesleri.SR
    buf = np.zeros(int(sure * sr) + 1)
    rng = np.random.default_rng(7)
    for o in olaylar:
        zaman, tur, hacim = o[:3]
        ssure = o[3] if len(o) > 3 else None
        x = sahne_sesleri.uret(tur, rng, ssure) * hacim
        bas = max(0, int(zaman * sr))
        son = min(len(buf), bas + len(x))
        if son > bas:
            buf[bas:son] += x[:son - bas]
    tepe = np.abs(buf).max()
    if tepe > 0.95:
        buf *= 0.95 / tepe
    with wave.open(wav, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((buf * 32767).astype(np.int16).tobytes())
    return True


def onizle(ad, cikti_klasoru, sure=5.0, fps=20):
    """Bir sahnenin kısa önizleme videosunu (mp4, varsa sesiyle) ve ortadan bir karesini (jpg) üretir."""
    import subprocess
    import tempfile
    os.makedirs(cikti_klasoru, exist_ok=True)
    mp4 = os.path.join(cikti_klasoru, ad + ".mp4")
    wav = os.path.join(tempfile.gettempdir(), f"onizle_{ad}.wav")
    sesli = _onizleme_sesi(ad, sure, wav)
    giris = ["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{BW + 40}x{BH + 40}", "-r", str(fps), "-i", "-"]
    if sesli:
        giris += ["-i", wav, "-c:a", "aac", "-b:a", "96k", "-shortest"]
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y"] + giris +
                         ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "26", mp4], stdin=subprocess.PIPE)
    orta = None
    for i in range(int(sure * fps)):
        zem = Image.new("RGBA", (BW + 40, BH + 40), (30, 36, 60, 255))
        k = ciz({"sahne": ad}, i / fps, sure)
        zem.alpha_composite(k, (20, 20))
        rgb = zem.convert("RGB")
        if i == int(sure * fps * 0.55):
            orta = rgb
        p.stdin.write(rgb.tobytes())
    p.stdin.close()
    p.wait()
    if sesli and os.path.exists(wav):
        os.remove(wav)
    jpg = os.path.join(cikti_klasoru, ad + ".jpg")
    orta.resize(((BW + 40) // 2, (BH + 40) // 2)).save(jpg, quality=80)
    return mp4, jpg


def liste(h):
    s = h.get("sahne")
    if not s:
        return []
    if isinstance(s, str):
        s = [s]
    return [x for x in s if x in ISLEVLER]


def dogrula(h, i):
    s = h.get("sahne")
    if s is None:
        return None
    ss = [s] if isinstance(s, str) else s
    for x in ss:
        if x not in ISLEVLER:
            return f"{i}. haberde bilinmeyen sahne: {x} (olanlar: {', '.join(SAHNELER)})"
    if len(ss) > 2:
        return f"{i}. haberde en fazla 2 sahne olabilir."
    if len(h.get("sahne_yazi", "")) > 14:
        return f"{i}. haberin sahne_yazi alanı en fazla 14 karakter olmalı."
    return None


# Sahnenin gözün gideceği tek odak noktası (sahne ölçeğinde 0-1). Yoksa ortanın biraz altı.
ODAK = {"para": (0.5, 0.75), "araba": (0.5, 0.82), "ayrilik": (0.8, 0.6), "kurul": (0.5, 0.6),
        "ruzgar": (0.45, 0.6), "yagmur": (0.5, 0.45), "kar": (0.5, 0.5), "grafik": (0.6, 0.45),
        "dusus": (0.6, 0.55), "futbol": (0.8, 0.65), "basketbol": (0.6, 0.45), "ucak": (0.5, 0.55),
        "telefon": (0.5, 0.5), "kupa": (0.5, 0.55)}


def _isik_ve_kamera(katman, ad, ilerleme):
    """Tek parlak odak (arkada sıcak ışık havuzu), kenarlarda koyulaşma (vinyet), yavaş dolly-in."""
    w, h = katman.size
    fx, fy = KUTUPHANE_BILGI.get(ad, {}).get("odak") or ODAK.get(ad, (0.5, 0.58))
    fx, fy = fx * w, fy * h
    zemin = Image.fromarray(hareket.isik_havuzu(w, h, fx, fy, guc=0.40, yaricap=0.45), "RGBA")
    zemin.alpha_composite(katman)
    a = np.asarray(zemin).copy()
    m = hareket.odak_maskesi(w, h, fx, fy, 0.75, 0.55)
    a[..., :3] = (a[..., :3] * m[..., None]).astype(np.uint8)
    im = Image.fromarray(a, "RGBA")
    z = hareket.kamera_olcegi(ilerleme, 0.05)
    if z > 1.001:
        cw, ch = w / z, h / z
        kx, ky = fx - (fx / w) * cw, fy - (fy / h) * ch
        im = im.resize((w, h), Image.BILINEAR, box=(kx, ky, kx + cw, ky + ch))
    return im


def ciz(h, lt, sure, olcek=1.0):
    """Haberin sahnesini lt (bölüm içi saniye) anında çizer; RGBA katman döner ya da None."""
    s = liste(h)
    if not s:
        return None
    parca = sure / len(s)
    k = min(len(s) - 1, int(lt / parca))
    yerel = lt - k * parca
    tv = Tuval()
    ISLEVLER[s[k]](tv, yerel, parca, h.get("sahne_yazi"), random.Random(k))
    katman = _isik_ve_kamera(tv.sonuc(olcek), s[k], yerel / max(parca, 0.01))
    # parça başında/sonunda yumuşak giriş-çıkış
    a = _e(yerel / 0.35) * (1 - _e((yerel - (parca - 0.3)) / 0.3))
    if a < 1:
        al = katman.getchannel("A").point(lambda v: int(v * a))
        katman.putalpha(al)
    return katman


# ---------------------------------------------------------------- ses efektleri
# Her sahne için (saniye, ses adı, hacim[, süre]) listesi; sahne_sesleri.py'deki telifsiz sentez sesleri.
def _periyot(t0, aralik, bitis, ad, hacim):
    out, t = [], t0
    while t < bitis:
        out.append((t, ad, hacim))
        t += aralik
    return out


def _para_ses(sure):
    rr = random.Random(11)
    out = []
    for i in range(22):
        rr.uniform(40, BW - 40)
        t0 = rr.uniform(0, max(0.5, sure - 1.6))
        hiz = rr.uniform(0.8, 1.2)
        for _ in range(3):
            rr.uniform(0, 1)
        tc = math.sqrt((480 + 60) / (0.5 * 2200 * hiz))
        out.append((t0 + tc, "tink" if i % 3 else "kagit", 0.45))
    return out


SES_OLAYLARI = {
    "para": _para_ses,
    "araba": lambda sure: [(g * 1.6 + 0.1, "motor", 0.7, 1.1) for g in range(int(sure / 1.6) + 1)],
    "ayrilik": lambda sure: _periyot(0.3, 0.3, sure * 0.55, "adim", 0.35)
    + [(0.2 + sure * 0.55, "kapi", 0.7), (sure * 0.5, "damga", 0.9)],
    "kurul": lambda sure: _periyot(0.5, 0.9, sure - 0.3, "pop", 0.45),
    "ruzgar": lambda sure: [(0.0, "ruzgar", 0.5, sure)],
    "yagmur": lambda sure: [(0.0, "yagmur", 0.45, sure)],
    "kar": lambda sure: [(0.0, "ruzgar", 0.2, sure)],
    "grafik": lambda sure: [(0.2, "yukari", 0.5)] + _periyot(0.5, 0.45, sure - 0.3, "ping", 0.3),
    "dusus": lambda sure: [(0.2, "asagi", 0.55)],
    "futbol": lambda sure: [(g * 2.0 + 0.24, "sut", 0.8) for g in range(int(sure / 2.0) + 1)]
    + [(g * 2.0 + 0.9, "file", 0.55) for g in range(int(sure / 2.0) + 1)],
    "basketbol": lambda sure: [(g * 2.0 + 1.0, "sek", 0.6) for g in range(int(sure / 2.0) + 1)],
    "ucak": lambda sure: [(0.0, "jet", 0.55, sure)],
    "telefon": lambda sure: _periyot(0.4, 0.8, sure - 0.3, "ping", 0.45),
    "kupa": lambda sure: [(0.1, "yukari", 0.5), (0.9, "pat", 0.8), (1.0, "alkis", 0.5, max(1.0, sure - 1.0))]
    + _periyot(0.9, 0.18, min(sure, 2.2), "pop", 0.3),
}


def ses_olaylari(h, sure):
    """Haberin sahneleri için (bölüm içi saniye, ses, hacim[, süre]) listesi."""
    s = liste(h)
    out = []
    if not s:
        return out
    parca = sure / len(s)
    for k, ad in enumerate(s):
        f = SES_OLAYLARI.get(ad) or (KUTUPHANE_SES.get(ad))
        if not f:
            continue
        for o in f(parca):
            if o[0] < parca:
                out.append((o[0] + k * parca,) + tuple(o[1:]))
    return out


def main():
    if len(sys.argv) >= 2 and sys.argv[1] == "liste":
        for ad in SAHNELER:
            b = KUTUPHANE_BILGI.get(ad)
            print(f"{ad:16s} {'kütüphane' if b else 'yerleşik'}  {(b or {}).get('anlatir', '')}")
        return
    if len(sys.argv) >= 3 and sys.argv[1] == "onizle":
        hedef = sys.argv[2]
        adlar = sys.argv[3:] or SAHNELER
        for ad in adlar:
            print("önizleme:", *onizle(ad, hedef))
        return
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    ad, cikti = sys.argv[1], sys.argv[2]
    t = float(sys.argv[3]) if len(sys.argv) > 3 else 1.5
    h = {"sahne": ad.split("+")}
    zem = Image.new("RGBA", (BW + 40, BH + 40), (30, 36, 60, 255))
    k = ciz(h, t, 6.0)
    zem.alpha_composite(k, (20, 20))
    zem.convert("RGB").save(cikti, quality=88)


if __name__ == "__main__":
    main()
