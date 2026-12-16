#!/usr/bin/env python3
"""
liste_video.py - "Liste" formatı: sıralı bir listeyi (ilk 10 şirket, en çok ... gibi) altın jetonlarla anlatan kısa Reel.

Atahan'ın kuralı (16 Aralık 2026): bir haberde liste varsa listenin ilk 10 kalemi gösterilir (tek kalem değil); her kalemin
yanında değeriyle orantılı altın jeton (1 jeton = birim) düşer; gözün gideceği tek parlak nokta 1. kalemdir
(diğerleri sönükleşir); geçişler ve sesler kısa tutulur (uzun whoosh/zil yok); render hızlıdır.

Bu araç SADECE kodla çizer (Pillow + numpy + ffmpeg); kredi harcamaz. Kanca yine Gemini ile 0.1. saniyede başlar
(sesli kanca yoksa sessiz devam eder; yedek ses kullanılmaz).

liste.json:
{
  "tarih": "2026-12-16",
  "kanca": "Devlete en çok vergi borcu olan şirket hangisi?",
  "vurgulu": ["vergi", "borcu"],                  (kancada altın renkli kelimeler)
  "serit": "EKONOMİ",                              (üst şeritte tarihin yanındaki etiket)
  "birim": 1000000000,                             (1 jeton kaç birim; burada 1 milyar TL)
  "birim_yazi": "1 altın = 1 milyar TL",
  "kaynak": "Kaynak: Gelir İdaresi Başkanlığı",
  "kalemler": [ {"ad": "Yüceler Orman Ürünleri", "deger": 21405609115}, ... 10 kalem, büyükten küçüğe ]
}
Kullanım: python3 araclar/liste_video.py <liste.json> [--piyasa-yok] [--sessiz]
Çıktı (liste.json'ın klasörüne): video.mp4, kapak.jpg, kare-ritim.jpg.
"""
import json
import math
import os
import random
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bulten_ritim as br  # noqa: E402  (yazı tipleri, çizim yardımcıları, müzik ve ses efektleri)
import haber_video as hv  # noqa: E402
import hareket  # noqa: E402

try:
    import seslendirme  # noqa: E402
except Exception:  # noqa: BLE001
    seslendirme = None

W, H, FPS = br.W, br.H, br.FPS
font, metin_resmi, yapistir = br.font, br.metin_resmi, br.yapistir
yumusak, zipla = br.yumusak, br.zipla

# Yerleşim (yazılar y 250-1500 içinde)
SERIT_Y = 240
HERO_Y, HERO_H = 360, 185
SATIR_Y0, SATIR_H = 558, 88
JETON_D, JETON_ADIM = 36, 39
SERIT_X, SERIT_W = 40, 1000          # satır bandı x 40-1040
JETON_X0 = 78                        # bant içinde jeton başlangıcı (mutlak x 118)
KAYNAK_Y = 1372


def kisa(x, a, b):
    return min(b, max(a, x))


def ease_out(x):
    return hareket.ease_out(kisa(x, 0, 1))


# ---------------------------------------------------------------- jeton
_jeton_onbellek = {}


def jeton(d, parlak=False):
    a = (d, parlak)
    if a in _jeton_onbellek:
        return _jeton_onbellek[a]
    S = 4
    D = d * S
    im = Image.new("RGBA", (D, D), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    dr.ellipse((0, 0, D - 1, D - 1), fill=(168, 110, 8, 255))
    dr.ellipse((D * .05, D * .05, D * .95, D * .95), fill=(255, 205, 60, 255))
    dr.ellipse((D * .17, D * .17, D * .83, D * .83), fill=(238, 172, 26, 255), outline=(255, 232, 130, 255), width=S)
    dr.text((D / 2, D / 2 + S), "₺", font=font("siyah", int(D * .46)), fill=(150, 92, 4, 255), anchor="mm")
    par = Image.new("RGBA", (D, D), (0, 0, 0, 0))
    ImageDraw.Draw(par).pieslice((D * .1, D * .1, D * .9, D * .9), 200, 260, fill=(255, 255, 255, 110))
    im = Image.alpha_composite(im, par).resize((d, d), Image.LANCZOS)
    if parlak:
        a_ = np.asarray(im).astype(np.float32)
        a_[..., :3] = np.clip(a_[..., :3] * 1.25 + 55, 0, 255)
        im = Image.fromarray(a_.astype(np.uint8), "RGBA")
    _jeton_onbellek[a] = im
    return im


def jeton_kes(im, oran):
    """Son (kesirli) jeton: genişliğinin `oran` kadarı."""
    w = max(2, int(im.width * oran))
    return im.crop((0, 0, w, im.height))


def isik_havuzu(w, h, renk_, guc):
    yy, xx = np.mgrid[0:h // 4, 0:w // 4].astype(np.float32)
    m = np.exp(-(((xx - w / 8) / (w / 8 * .8)) ** 2 + ((yy - h / 8) / (h / 8 * .8)) ** 2) * 1.6) * guc
    k = np.zeros((h // 4, w // 4, 4), np.uint8)
    k[..., 0], k[..., 1], k[..., 2] = renk_
    k[..., 3] = (m * 255).clip(0, 255).astype(np.uint8)
    return Image.fromarray(k, "RGBA").resize((w, h), Image.BILINEAR)


def carp(im, b):
    """RGBA bandın rengini b ile çarpar (alfa aynı kalır): sönükleştirme."""
    if b >= 0.995:
        return im
    a = np.asarray(im).astype(np.float32)
    a[..., :3] *= b
    return Image.fromarray(a.astype(np.uint8), "RGBA")


def tl_yaz(v):
    return f"{int(v):,}".replace(",", ".") + " TL"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not args:
        print(__doc__)
        sys.exit(1)
    yol = os.path.abspath(args[0])
    cikti = os.path.dirname(yol)
    L = json.load(open(yol, encoding="utf-8"))
    kalemler = L["kalemler"]
    n = len(kalemler)
    if not 3 <= n <= 10:
        hv.hata("liste 3-10 kalem olmalı")
    birim = L["birim"]
    yil, ay, gun = (int(x) for x in L["tarih"].split("-"))
    etiket = f"{gun} {hv.AYLAR[ay - 1]} · {L.get('serit', 'EKONOMİ')}"
    r = random.Random(L["tarih"] + "-liste")
    tema = next(t for t in hv.TEMALAR if t["ad"] == "lacivert-turuncu")
    V, I2, K = br.renk(tema["vurgu"]), br.renk(tema["ikinci"]), br.renk(tema["koyu"])
    ALTIN = (255, 214, 90)

    # --- kanca sesi (0.1. saniyede başlar; olmazsa sessiz)
    ses_yol, ses_sn = None, 0.0
    if "--sessiz" not in sys.argv and seslendirme and L.get("kanca"):
        try:
            sonuc = seslendirme.seslendir_bulten({"kanca": L["kanca"]}, os.path.join(cikti, "ses-parcalari"))
            if sonuc and "kanca" in sonuc:
                ses_yol, sn = sonuc["kanca"]
                hiz = min(seslendirme.HIZ_ENFAZLA, max(seslendirme.HIZ_TABAN, sn / 2.6))
                ses_sn = seslendirme.hizlandir(ses_yol, hiz)
        except Exception as e:  # noqa: BLE001
            print(f"UYARI: seslendirme yok, sessiz devam: {type(e).__name__}: {e}", file=sys.stderr)
            ses_yol = None

    # --- zaman çizelgesi (kısa geçişler, kısa sesler)
    HOOK0 = 0.1
    T1 = max(HOOK0 + ses_sn + 0.25, 2.2)       # liste başlangıcı
    GECIS = 0.15
    SATIR_ARALIK = 0.42
    ilk = T1 + 0.1
    baslar = {}                                 # sıra (1 tabanlı) -> başlangıç zamanı
    for j, sira in enumerate(range(n, 1, -1)):  # n..2 aşağıdan yukarı
        baslar[sira] = ilk + j * SATIR_ARALIK
    H0 = ilk + (n - 1) * SATIR_ARALIK + 0.2     # 1. kalem
    SETTLE = H0 + 1.45
    HOLD = 2.2
    OUT0 = SETTLE + HOLD
    SURE = OUT0 + 1.3

    # --- sabit katmanlar
    zemin = br.degrade_zemin(tema, r).crop((100, 100, 100 + W, 100 + H)).convert("RGBA")
    yy, xx = np.mgrid[0:H // 8, 0:W // 8].astype(np.float32)
    vin = 1 - 0.55 * np.clip(((xx / (W / 8) - .5) ** 2 + (yy / (H / 8) - .5) ** 2) * 2.2, 0, 1)
    vin = Image.fromarray((vin * 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)
    zemin = Image.composite(zemin, Image.new("RGBA", (W, H), (0, 0, 0, 255)), vin)

    logo = metin_resmi("SabaHaber", font("siyah", 50), golge=False)
    serit = Image.new("RGBA", (960, 96), K + (210,))
    ds = ImageDraw.Draw(serit)
    ds.rectangle((0, 0, 10, 96), fill=V)
    serit.alpha_composite(logo, (30, 48 - logo.height // 2))
    ds.text((940, 50), etiket, font=font("kalin", 32), fill=I2, anchor="rm")

    piyasa = None if "--piyasa-yok" in sys.argv else hv.piyasa_getir()
    if piyasa:
        f_p = font("kalin", 32)
        p_im = metin_resmi(piyasa, f_p, golge=False)
        serit_uzun = Image.new("RGBA", (p_im.width * 2, 60), K + (235,))
        serit_uzun.alpha_composite(p_im, (0, 30 - p_im.height // 2 + 4))
        serit_uzun.alpha_composite(p_im, (p_im.width, 30 - p_im.height // 2 + 4))
        p_etiket = Image.new("RGBA", (180, 60), V + (255,))
        ImageDraw.Draw(p_etiket).text((90, 31), "PİYASA", font=f_p, fill="white", anchor="mm")

    def alt_parcalar(kare, t):
        kare.alpha_composite(serit, (60, SERIT_Y))
        if piyasa:
            kare.alpha_composite(p_etiket, (60, 1432))
            off = int(t * 110) % p_im.width
            kare.alpha_composite(serit_uzun.crop((off, 0, off + 780, 60)), (240, 1432))

    kaynak_im = metin_resmi(f"{L['kaynak']} · {L['birim_yazi']}", font("normal", 28), (228, 230, 235))

    # --- satır bantları (yazı kısmı bir kez çizilir)
    def bant_yaz(sira, hero):
        k = kalemler[sira - 1]
        h = HERO_H if hero else SATIR_H
        im = Image.new("RGBA", (SERIT_W, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        if hero:
            d.rounded_rectangle((0, 2, SERIT_W - 1, h - 2), 22, fill=(255, 190, 40, 40), outline=(255, 214, 90, 255), width=4)
        else:
            d.rounded_rectangle((0, 3, SERIT_W - 1, h - 3), 16, fill=(255, 255, 255, 16))
        bd = 66 if hero else 44
        by = 16 if hero else 8
        d.ellipse((18, by, 18 + bd, by + bd), fill=ALTIN if hero else (255, 190, 40))
        d.text((18 + bd / 2, by + bd / 2 + 2), str(sira), font=font("siyah", 40 if hero else 28), fill=(60, 30, 0), anchor="mm")
        adx = JETON_X0 + (30 if hero else 6) + (20 if hero else 0)
        d.text((adx, by - (6 if hero else 2)), k["ad"], font=font("siyah" if hero else "kalin", 50 if hero else 32),
               fill="white")
        return im, h

    bantlar = {}
    for s in range(1, n + 1):
        bantlar[s] = bant_yaz(s, s == 1)

    jt = jeton(JETON_D)
    jt_parlak = jeton(JETON_D, True)

    def satir_cizim(sira, t):
        """Bandı (yazı + düşen jetonlar) t anında çizer; t = satırın başlangıcından beri geçen süre."""
        stat, h = bantlar[sira]
        hero = sira == 1
        im = stat.copy()
        d = ImageDraw.Draw(im)
        k = kalemler[sira - 1]
        # tutar
        if hero:
            v = k["deger"] * ease_out((t - 0.2) / 1.2)
            d.text((98, 100), tl_yaz(v), font=font("siyah", 44), fill=ALTIN, anchor="lm")
        else:
            d.text((SERIT_W - 20, 25), tl_yaz(k["deger"]), font=font("siyah", 30), fill=ALTIN, anchor="rm")
        # jetonlar: değerle orantılı
        sayi = k["deger"] / birim
        tam, kesir = int(sayi), sayi - int(sayi)
        N = tam + (1 if kesir > 0.04 else 0)
        yj = (h - JETON_D - 8) if not hero else (h - JETON_D - 14)
        sure_j = 1.1 if hero else 0.30
        gec_j = 0.25 if hero else 0.22
        bas_j = 0.25 if hero else 0.08
        for m in range(N):
            ts = bas_j + m / max(1, N) * sure_j
            q = (t - ts) / gec_j
            if q <= 0:
                continue
            q1 = min(1.0, q)
            y = yj - 70 * (1 - q1 * q1)
            if q > 1:
                dt = t - (ts + gec_j)
                y = yj - 9 * abs(math.sin(dt * 24)) * math.exp(-dt * 13)
            spr = jt
            if hero and t >= SETTLE - H0:  # yerleşince parıltı dalgası soldan sağa
                w0 = (t - (SETTLE - H0)) - m * 0.035
                if 0 <= w0 < 0.13:
                    spr = jt_parlak
            if m == tam and N > tam:
                spr = jeton_kes(spr, kesir)
            a_ = kisa(q * 4, 0, 1)
            if a_ < 0.99:
                spr = spr.copy()
                spr.putalpha(spr.getchannel("A").point(lambda vv: int(vv * a_)))
            im.alpha_composite(spr, (JETON_X0 + m * JETON_ADIM, int(y)))
        return im

    glow = isik_havuzu(W, 560, (255, 190, 40), 0.55)

    # --- kancadaki jeton yağmuru
    yag = []
    for _ in range(26):
        yag.append({"x": r.uniform(0, W), "y0": r.uniform(-H, 0), "v": r.uniform(520, 980),
                    "d": r.choice([44, 60, 80, 100]), "f": r.uniform(3, 7), "p": r.uniform(0, 6.28)})

    def yagmur(kare, t, parlak=0.55, alfa=1.0):
        for c in yag:
            y = (c["y0"] + c["v"] * t) % (H + 300) - 150
            w = max(4, int(c["d"] * abs(math.cos(c["p"] + t * c["f"]))))
            spr = jeton(c["d"]).resize((w, c["d"]), Image.BILINEAR)
            spr = carp(spr, parlak)
            if alfa < 0.99:
                spr.putalpha(spr.getchannel("A").point(lambda vv: int(vv * alfa)))
            kare.alpha_composite(spr, (int(c["x"] - w / 2), int(y)))

    # --- kanca yazısı
    kanca = L["kanca"]
    f_k = font("siyah", 112)
    satirlar = br.kelime_satirlari(kanca, f_k, 940)
    vurgulu = [x.lower() for x in L.get("vurgulu", [])]
    kelime_say = sum(len(s) for s in satirlar)
    aralik = max(0.12, (max(ses_sn, 1.8) - 0.5) / kelime_say)

    def kanca_cizim(kare, t):
        j = 0
        y0 = 720 - len(satirlar) * 68
        for si, satir in enumerate(satirlar):
            for kel, kx in satir:
                p = (t - (HOOK0 + j * aralik)) / 0.2
                if p > 0:
                    renk_ = ALTIN if kel.lower().strip(".,?!") in vurgulu else (255, 255, 255)
                    im = metin_resmi(kel, f_k, renk_)
                    yapistir(kare, im, 70 + kx - 8, y0 + si * 136 + int(26 * (1 - yumusak(p))),
                             olcek=1.0 + 0.3 * (1 - zipla(p)), alfa=yumusak(p * 1.6))
                j += 1

    def kare_kanca(t):
        kare = zemin.copy()
        yagmur(kare, t)
        kanca_cizim(kare, t)
        return kare

    def kare_liste(t):
        kare = zemin.copy()
        yagmur(kare, t, 0.0 if t > T1 + 0.9 else 0.3, alfa=max(0.0, 1 - (t - T1) / 0.9))
        # 1. kalemin ışık havuzu (en parlak nokta)
        if t >= H0:
            gl = kisa((t - H0) / 0.4, 0, 1) * (0.8 + 0.2 * math.sin(2 * math.pi * 1.3 * t))
            gi = glow.copy()
            gi.putalpha(gi.getchannel("A").point(lambda vv: int(vv * gl)))
            kare.alpha_composite(gi, (0, HERO_Y + HERO_H // 2 - 280))
        for sira in range(n, 0, -1):
            hero = sira == 1
            bas = H0 if hero else baslar[sira]
            tt = t - bas
            if tt < 0:
                continue
            im = satir_cizim(sira, tt)
            if hero:
                p = kisa(tt / 0.3, 0, 1)
                x, y = SERIT_X, HERO_Y
                yapistir(kare, im, x, y, olcek=0.9 + 0.1 * zipla(p), alfa=yumusak(p * 1.5))
            else:
                p = kisa(tt / 0.18, 0, 1)
                b = 1.0
                # sonraki (bir üstteki) satır gelince sönükleşir; hero yerleşince daha da
                sonraki = (H0 if sira == 2 else baslar[sira - 1])
                b -= 0.14 * kisa((t - sonraki) / 0.35, 0, 1)
                b -= 0.14 * kisa((t - SETTLE) / 0.3, 0, 1)
                im = carp(im, b)
                y = SATIR_Y0 + (sira - 2) * SATIR_H
                yapistir(kare, im, SERIT_X + int(260 * (1 - ease_out(p))), y, alfa=yumusak(p * 1.5))
        # parıltılar (1. kalem yerleşince)
        if SETTLE <= t < SETTLE + 0.8:
            q = (t - SETTLE) / 0.8
            kat = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            dk = ImageDraw.Draw(kat)
            pr = random.Random(7)
            for _ in range(18):
                ang = pr.uniform(0, 2 * math.pi)
                hiz = pr.uniform(120, 420)
                bx, by = 820, HERO_Y + 50
                cx, cy = bx + math.cos(ang) * hiz * q, by + math.sin(ang) * hiz * q * 0.7
                rr = pr.uniform(4, 10) * (1 - q)
                dk.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=(255, 226, 120, int(255 * (1 - q))))
            kare.alpha_composite(kat)
        yapistir(kare, kaynak_im, 60, KAYNAK_Y, alfa=yumusak((t - ilk) / 0.4))
        return kare

    f_son1 = font("siyah", 110)
    son1 = metin_resmi("Takip et", f_son1)
    son2 = Image.new("RGBA", (560, 90), V + (255,))
    ImageDraw.Draw(son2).text((24, 46), "@sabahabertr", font=font("siyah", 54), fill="white", anchor="lm")
    son3 = metin_resmi("08:30 · 13:30 · 19:30", font("kalin", 48), I2)

    def kare_son(t):
        kare = zemin.copy()
        yagmur(kare, t, 0.4)
        p = kisa((t - OUT0) / 0.35, 0, 1)
        yapistir(kare, son1, 70, 700, olcek=1.0 + 0.3 * (1 - zipla(p)), alfa=yumusak(p * 1.5))
        yapistir(kare, son2, 70 - int(300 * (1 - yumusak((t - OUT0 - 0.1) / 0.35))), 860)
        yapistir(kare, son3, 70, 990, alfa=yumusak((t - OUT0 - 0.3) / 0.35))
        return kare

    def kare_ciz(t):
        if t < T1:
            kare = kare_kanca(t)
        elif t < T1 + GECIS:
            k = (t - T1) / GECIS
            kare = Image.blend(kare_kanca(t), kare_liste(t), yumusak(k))
        elif t < OUT0:
            kare = kare_liste(t)
        elif t < OUT0 + GECIS:
            kare = Image.blend(kare_liste(t), kare_son(t), yumusak((t - OUT0) / GECIS))
        else:
            kare = kare_son(t)
        alt_parcalar(kare, t)
        return kare

    # --- ses (kısa efektler)
    olaylar = []
    for j in range(kelime_say):
        olaylar.append((HOOK0 + j * aralik, "tik", 0.8))
    for sira in range(n, 1, -1):
        b0 = baslar[sira]
        olaylar.append((b0, "pop", 0.45, 0.12))
        sayi = kalemler[sira - 1]["deger"] / birim
        for m in range(0, int(sayi) + 1, 3):
            olaylar.append((b0 + 0.08 + m / max(1, sayi) * 0.30 + 0.2, "tink", 0.22, 0.12))
    olaylar.append((H0, "pop", 0.5, 0.12))
    sayi1 = kalemler[0]["deger"] / birim
    for m in range(0, int(sayi1) + 1, 2):
        olaylar.append((H0 + 0.25 + m / max(1, sayi1) * 1.1 + 0.22, "tink", 0.25, 0.12))
    olaylar.append((SETTLE - 0.5, "yukari", 0.3, 0.5))
    olaylar.append((SETTLE, "damga", 0.6, 0.3))
    olaylar.append((SETTLE + 0.05, "ping", 0.45, 0.5))
    olaylar.append((OUT0, "pop", 0.5, 0.12))
    konusma = {"kanca": (HOOK0, ses_yol, ses_sn)} if ses_yol else None

    is_klasoru = tempfile.mkdtemp(prefix="liste-")
    gecici = os.path.join(is_klasoru, "ses.wav")
    bilgi = br.ses_yap(gecici, SURE, f"{L['tarih']}-liste", olaylar, konusma)

    video = os.path.join(cikti, "video.mp4")
    komut = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
             "-r", str(FPS), "-i", "-", "-i", gecici, "-map", "0:v", "-map", "1:a",
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", video]
    ff = subprocess.Popen(komut, stdin=subprocess.PIPE)
    kontrol_t = [HOOK0 + 1.2, baslar[n] + 0.4, baslar[max(2, n - 4)] + 0.5, H0 + 0.6, SETTLE + 0.25,
                 OUT0 - 0.1, SURE - 0.1]
    kontrol, kapak_t = [], OUT0 - 0.1
    for fi in range(int(SURE * FPS)):
        t = fi / FPS
        kare = kare_ciz(t).convert("RGB")
        for kz in kontrol_t:
            if abs(t - kz) < 0.5 / FPS:
                kontrol.append(kare.resize((360, 640)))
        if abs(t - kapak_t) < 0.5 / FPS:
            kare.save(os.path.join(cikti, "kapak.jpg"), quality=92)
        ff.stdin.write(kare.tobytes())
    ff.stdin.close()
    ff.wait()
    shutil.rmtree(is_klasoru, ignore_errors=True)
    if ff.returncode != 0:
        hv.hata("ffmpeg video üretemedi")
    if kontrol:
        sr = Image.new("RGB", (360 * len(kontrol), 640))
        for i, k in enumerate(kontrol):
            sr.paste(k, (i * 360, 0))
        sr.save(os.path.join(cikti, "kare-ritim.jpg"), quality=88)
    print(f"Video hazır: {video} ({SURE:.1f} sn, müzik tempo {bilgi['tempo']})")


if __name__ == "__main__":
    main()
