#!/usr/bin/env python3
"""
bulten_ritim.py - "Ritim" formatı: müziğin vuruşuna oturan, ses efektli, hareketli bülten Reel'i.

haber_video.py ile aynı haber.json'u okur, kredi harcamaz. Görüntü Pillow + numpy ile kare kare çizilir,
ffmpeg ile birleştirilir. Müzik muzik_uret.py'den gelir; ses efektleri (whoosh, vuruş, tık, yükselen ses,
zil) burada sentezlenir, kimseye ait değildir.

Farkları:
  - Açılışta logo çarpması, flaş, glitch ya da giriş sesi yok: sesli kanca 0.1. saniyede direkt başlar (Atahan, 16 Aralık 2026).
  - Kanca ve başlık kelime kelime, vuruşa oturarak "pop" efektiyle gelir (her kelimede hafif tık).
  - Haberler arası "whip pan" geçişi: hareket bulanıklığıyla kayma + whoosh.
  - Fotoğraf sürekli yavaş yakınlaşır, ışık süzmesi geçer. Vuruşta zıplayan zoom yok (Atahan'ın kuralı, 15 Aralık 2026).
  - Habere isteğe bağlı "vurgu" kutusu: büyük bir rakam/skor + kısa etiket, vuruş sesiyle çarpar.
    (vurgu yoksa tek kısa cümle gösterilir; sade ekran kuralı: karede en fazla 6 parça)

haber.json'da her habere isteğe bağlı:
  "vurgu": {"buyuk": "3-1", "kucuk": "Kadıköy"}     (buyuk en fazla 8, kucuk en fazla 24 karakter)
  "sahne": "para" ya da ["araba", "ayrilik"]        (konuyu anlatan animasyon, araclar/sahneler.py)
  "sahne_yazi": "AYRILDI"                           (isteğe bağlı kısa sahne yazısı)
  "kisi": "Berkshire Hathaway'in kurucusu"          (adı geçen kişinin en çok neyle tanındığı; başlığın
                                                     altında farklı yazı tipi ve renkte, en fazla 70 karakter)

Kullanım:
  python3 araclar/bulten_ritim.py <haber.json> [--tarih-serbest] [--piyasa-yok] [--sessiz]
Seslendirme otomatik eklenir (araclar/seslendirme.py); --sessiz sadece müzik + efekt yapar.
Çıktı (haber.json ile aynı klasöre): video.mp4, kapak.jpg, kontrol için kare-giris.png, kare-1.png ...
kare-son.png ve hepsini yan yana gösteren kare-ritim.jpg.
Rutin bültenin videosu bu araçla yapılır (Atahan'ın seçimi, 14 Aralık 2026); hata verirse yedek olarak
haber_video.py kullanılır. Arka plan video (.mp4) ise ortasından bir kare alınıp fotoğraf gibi hareketlendirilir.

"vurgu" sadece kaynaklarda geçen kesin bir rakam için kullanılır (skor, derece, yüzde, tarih); uydurma ya da
tahmini rakam yazılmaz. Emin değilsen vurgu koyma, tek kısa cümle görünür.
"""
import json
import math
import os
import random
import shutil
import subprocess
import sys
import tempfile
import zlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import haber_video as hv  # noqa: E402  (doğrulama, piyasa, temalar, arka plan listesi)
import muzik_kutuphane  # noqa: E402
import muzik_uret  # noqa: E402
import hareket  # noqa: E402
import efekt_kutuphane  # noqa: E402  (gerçek ses kayıtları, CC0; yoksa kodlu ses)
import sahne_sesleri  # noqa: E402  (konu efektleri: tıngırtı, motor, adım, alkış ...)
try:
    import seslendirme  # noqa: E402  (sadece Gemini TTS; olmazsa sessiz)
except Exception:  # noqa: BLE001
    seslendirme = None
import sahneler  # noqa: E402  (konuyu anlatan animasyonlar, Atahan'ın isteği 15 Aralık 2026)

W, H, FPS = 1080, 1920, 30
SR = muzik_uret.ORNEK
OKUMA_HIZI = 3.0      # kelime/sn (rahat okuma hızı; Atahan, 17 Aralık 2026)
OKUMA_ORAN_UST = 0.75  # cümle ekranda okuma süresinin en çok %90'ı kadar kalır (%10-25 kısa; Atahan, 18 Aralık 2026)
PARA_SAHNELERI = {"para", "kumbara", "maas_zarfi", "altin_kulce", "vergi_hesap"}   # ilk kareden görünen para efektleri
FONTLAR = {
    "siyah": ["/usr/share/fonts/opentype/inter/InterDisplay-Black.otf", "C:/Windows/Fonts/ariblk.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "kalin": ["/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf", "C:/Windows/Fonts/arialbd.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "normal": ["/usr/share/fonts/opentype/inter/Inter-Medium.otf", "C:/Windows/Fonts/arial.ttf",
               "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"],
}
_font_onbellek = {}


def font(tur, boyut):
    a = (tur, boyut)
    if a not in _font_onbellek:
        yol = next((y for y in FONTLAR[tur] if os.path.exists(y)), None)
        if not yol:
            hv.hata(f"{tur} yazı tipi yok")
        _font_onbellek[a] = ImageFont.truetype(yol, boyut)
    return _font_onbellek[a]


def renk(hex_):
    h = hex_.replace("0x", "")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def yumusak(x):
    x = min(1.0, max(0.0, x))
    return 1 - (1 - x) ** 3


def zipla(x):
    """0->1 arası, sonunda hafif taşıp yerine oturan (back-out) eğri."""
    x = min(1.0, max(0.0, x))
    c = 1.9
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2


# ---------------------------------------------------------------- ses efektleri (sentez)
def _gurultu(n, rng):
    return rng.standard_normal(n)


def whoosh(rng, sure=0.45):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    g = _gurultu(n, rng)
    # zamanla açılıp kapanan bant geçiren: basit tek kutuplu filtrelerin farkı, kesim frekansı süpürülür
    cikis = np.zeros(n)
    a1 = a2 = 0.0
    for i in range(n):
        f = 300 + 5000 * math.sin(math.pi * t[i]) ** 2
        k = 1 - math.exp(-2 * math.pi * f / SR)
        a1 += k * (g[i] - a1)
        a2 += 0.02 * (a1 - a2)
        cikis[i] = a1 - a2
    zarf = np.sin(np.pi * t) ** 2
    return cikis * zarf * 0.9


def vurus(rng, sure=0.9):
    n = int(sure * SR)
    t = np.arange(n) / SR
    alt = np.sin(2 * np.pi * (38 * t + 110 * (1 - np.exp(-t * 18)) / 18)) * np.exp(-t * 4.5)
    g = _gurultu(n, rng) * np.exp(-t * 28)
    g = g - muzik_uret.alcak_gecir(g, 2500)
    return alt * 0.95 + g * 0.35


def tik(rng):
    n = int(0.035 * SR)
    t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2400 * t) * 0.5 + _gurultu(n, rng) * 0.25) * np.exp(-t * 160) * 0.35


def yukselen(rng, sure=1.2):
    n = int(sure * SR)
    t = np.linspace(0, 1, n)
    g = _gurultu(n, rng)
    g = g - muzik_uret.alcak_gecir(g, 1500)
    ton = np.sin(2 * np.pi * np.cumsum(200 + 900 * t ** 2) / SR) * 0.25
    return (g * 0.35 + ton) * t ** 2.2


def zil(sure=1.4):
    n = int(sure * SR)
    t = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * t) * a for f, a in ((1318.5, 0.5), (1975.5, 0.3), (2637, 0.15)))
    return s * np.exp(-t * 3.2) * 0.35


def ses_yap(yol, sure, tohum, olaylar, stil=None, sessizlik=(), konusma=None):
    """Müzik + efektler; büyük vuruşlarda müzik kısa süre kısılır (ducking)."""
    klip = muzik_kutuphane.sec(stil, tohum) if stil else None     # lisanslı gerçek müzik (araclar/muzik/)
    if klip:
        ad, k = klip
        st = muzik_kutuphane.oku(ad, int(sure * SR), SR)
        st = muzik_kutuphane.seviyele(st, [(b, seslendirme.oku(y)) for b, y, _ in (konusma or {}).values()], SR, muzik_uret.alcak_gecir)
        bilgi = {"stil": k["hava"], "parca": k["parca"], "atif": k["atif"]}
    else:
        st, bilgi = muzik_uret.uret(sure, tohum, muzik_kutuphane.KODLU.get(stil, stil), sessizlik)
    if st.ndim == 1:
        st = np.stack([st, st], axis=1)
    st = st.astype(np.float64) * (1.0 if klip else 0.68 if konusma else 0.75)   # seslendirme varsa müzik biraz kısık (Atahan, 20 Aralık 2026), ama sıfır değil
    n = st.shape[0]
    fx = np.zeros(n)
    fxg = np.zeros(n)        # gerçek kayıtlar
    kac = {}
    duck = np.ones(n)
    rng = np.random.default_rng(zlib.crc32(tohum.encode()))
    kutuphane = {"whoosh": lambda: whoosh(rng), "vurus": lambda: vurus(rng), "tik": lambda: tik(rng),
                 "yukselen": lambda: yukselen(rng), "zil": lambda: zil()}
    onbellek = {}
    for olay in olaylar:
        zaman, tur, hacim = olay[:3]
        ssure = olay[3] if len(olay) > 3 else None   # isteğe bağlı 4. değer: süreli seslerde uzunluk
        g = efekt_kutuphane.uret(tur, SR, ssure, kac.get(tur, 0))
        if g:
            kac[tur] = kac.get(tur, 0) + 1
            s, vurus_an = g
            bas = int(zaman * SR) - vurus_an
            s = s[max(0, -bas):]
            bas = max(0, bas)
            son = min(n, bas + len(s))
            if son > bas:
                fxg[bas:son] += s[: son - bas] * hacim
            continue
        tur = efekt_kutuphane.KODLU_KARSILIK.get(tur, tur)
        if tur not in kutuphane and tur not in sahne_sesleri.SESLER:
            continue                                  # kodda karşılığı yok: stok kayıt da kullanılmaz
        anahtar = (tur, round(ssure, 1) if ssure else None)
        if anahtar not in onbellek:
            if tur in kutuphane:
                onbellek[anahtar] = kutuphane[tur]()
            else:  # sahne_sesleri.py: konu efektleri (telifsiz, kodla sentezlenmiş)
                onbellek[anahtar] = sahne_sesleri.uret(tur, rng, ssure)
        s = onbellek[anahtar] * hacim
        if tur == "yukselen":  # yükselen ses olayın zamanında biter
            bas = int(zaman * SR) - len(s)
        else:
            bas = int(zaman * SR)
        bas = max(0, bas)
        son = min(n, bas + len(s))
        fx[bas:son] += s[: son - bas]
        if tur == "vurus":
            d = int(0.5 * SR)
            e = np.linspace(0.45, 1, d)
            son = min(n, bas + d)
            duck[bas:son] = np.minimum(duck[bas:son], e[: son - bas])
    if konusma:
        # Seslendirme: konuşurken müzik ve efektler kısılır (ducking), konuşma önde durur.
        ko = np.zeros(n)
        for bas_sn, yol_w, _ in konusma.values():
            a = seslendirme.oku(yol_w)
            bas = int(bas_sn * SR)
            son = min(n, bas + len(a))
            if bas < n:
                ko[bas:son] += a[: son - bas]
                g = np.ones(n)
                g[max(0, bas - int(0.1 * SR)):son + int(0.25 * SR)] = 0.32
                duck = np.minimum(duck, g)
        md = 1.0 if klip else duck[:, None]      # klibin seviyesi konuşmaya göre zaten ayarlı
        p = int(.12 * SR)                        # gerçek kayıt konuşurken yumuşakça geri çekilir, basamak duyulmaz
        gd = np.convolve(np.minimum(1.0, duck * 1.9), np.ones(p) / p, "same")
        karisim = st * md + (fx * np.minimum(1.0, duck * 1.4) * 0.8 + fxg * gd)[:, None] + ko[:, None] * 1.0
    else:
        karisim = st * duck[:, None] + (fx * 0.8 + fxg)[:, None]
    tepe = np.max(np.abs(karisim)) or 1
    karisim = karisim / max(1.0, tepe / 0.95)
    muzik_uret.yaz(yol, karisim)
    return bilgi


# ---------------------------------------------------------------- çizim yardımcıları
def metin_resmi(metin, f, dolgu=(255, 255, 255), golge=True):
    # Dikey ölçü her kelimede aynı olsun diye (kelimeler aynı satırda hizalı dursun) sabit harf kümesiyle ölçülür
    _, ust, _, alt = f.getbbox("ÇĞİÖŞÜÂgjpqy|")
    sol, sag = 0, int(math.ceil(f.getlength(metin)))
    w, h = sag - sol + 16, alt - ust + 24
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if golge:
        gol = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(gol).text((8 - sol, 14 - ust), metin, font=f, fill=(0, 0, 0, 170))
        im = Image.alpha_composite(im, gol.filter(ImageFilter.GaussianBlur(5)))
        d = ImageDraw.Draw(im)
    d.text((8 - sol, 8 - ust), metin, font=f, fill=dolgu)
    return im


def yapistir(zemin, im, x, y, olcek=1.0, alfa=1.0):
    if alfa <= 0.01:
        return
    if abs(olcek - 1) > 0.01:
        w, h = max(1, int(im.width * olcek)), max(1, int(im.height * olcek))
        cx, cy = x + im.width / 2, y + im.height / 2
        im = im.resize((w, h), Image.BILINEAR)
        x, y = int(cx - w / 2), int(cy - h / 2)
    if alfa < 0.99:
        a = im.getchannel("A").point(lambda v: int(v * alfa))
        im = im.copy()
        im.putalpha(a)
    zemin.alpha_composite(im, (int(x), int(y)))


def kelime_satirlari(metin, f, genislik):
    """Kelimeleri satırlara böler; her kelime için (resim, x, y) döner."""
    bosluk = f.getlength(" ")
    satirlar, satir, x = [], [], 0
    for k in metin.split():
        w = f.getlength(k)
        if satir and x + w > genislik:
            satirlar.append(satir)
            satir, x = [], 0
        satir.append((k, x))
        x += w + bosluk
    if satir:
        satirlar.append(satir)
    return satirlar


def degrade_zemin(tema, rng):
    """Tema renklerinden çapraz degrade + yumuşak ışık lekeleri (bir kez çizilir)."""
    c0, c1, c2 = renk(tema["z0"]), renk(tema["z1"]), renk(tema["z2"])
    yy, xx = np.mgrid[0:H // 4, 0:W // 4].astype(np.float32)
    t = (xx / (W / 4) * 0.4 + yy / (H / 4) * 0.6)
    img = np.zeros((H // 4, W // 4, 3), np.float32)
    for i in range(3):
        img[..., i] = c0[i] * (1 - t) + c2[i] * t
    for _ in range(3):
        cx, cy = rng.uniform(0, W / 4), rng.uniform(0, H / 4)
        r = rng.uniform(60, 160)
        m = np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (2 * r * r))[..., None]
        img = img * (1 - m * 0.7) + np.array(c1, np.float32) * m * 0.7
    kucuk = Image.fromarray(img.clip(0, 255).astype(np.uint8))
    return kucuk.resize((W + 200, H + 200), Image.BICUBIC)


def foto_hazirla(yol):
    im = Image.open(yol).convert("RGB")
    olcek = max((W * 1.25) / im.width, (H * 1.25) / im.height)
    im = im.resize((int(im.width * olcek), int(im.height * olcek)), Image.LANCZOS)
    # hafif koyulaştır ve sıcak ton
    a = np.asarray(im).astype(np.int16)
    a = (a * 0.62).clip(0, 255).astype(np.uint8)
    return Image.fromarray(a)


def foto_kare(foto, ilerleme, punch, kayma):
    """ilerleme 0..1 boyunca yavaş zoom + kayma; punch vuruş anında ekstra zoom."""
    z = 1.0 + 0.12 * hareket.ease_in_out(min(1.0, max(0.0, ilerleme))) + punch   # sabit hız değil, ease in-out
    w, h = W * 1.25 / z, H * 1.25 / z
    w, h = min(w, foto.width), min(h, foto.height)
    cx = foto.width / 2 + kayma * (foto.width - w) / 2 * (ilerleme * 2 - 1)
    cy = foto.height / 2
    kutu = (cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2)
    return foto.resize((W, H), Image.BILINEAR, box=kutu)


def karartma_katmani():
    """Üstte ve altta yazıların okunması için degrade karartma (bir kez)."""
    y = np.linspace(0, 1, H, dtype=np.float32)
    a = np.clip(0.55 - y * 1.4, 0, 1) + np.clip((y - 0.38) * 1.5, 0, 0.88)
    al = (a * 255).astype(np.uint8)
    katman = np.zeros((H, W, 4), np.uint8)
    katman[..., 3] = al[:, None]
    return Image.fromarray(katman, "RGBA")


def isik_suzmesi(ilerleme, renk_):
    """Ekranı çapraz geçen turuncu ışık (light leak); küçük çizilip büyütülür."""
    kw, kh = W // 8, H // 8
    yy, xx = np.mgrid[0:kh, 0:kw].astype(np.float32)
    merkez = -40 + ilerleme * (kw + kh + 80)
    d = (xx + yy * 0.5) - merkez
    m = np.exp(-(d ** 2) / (2 * 18 ** 2)) * 0.55
    k = np.zeros((kh, kw, 4), np.uint8)
    k[..., 0], k[..., 1], k[..., 2] = renk_
    k[..., 3] = (m * 255).astype(np.uint8)
    return Image.fromarray(k, "RGBA").resize((W, H), Image.BILINEAR)


def hareket_bulaniklik(kare, kayma):
    """Yatay kayma + hareket bulanıklığı (whip pan)."""
    a = np.asarray(kare.convert("RGB"))
    out = np.zeros_like(a, dtype=np.uint16)
    adim = 7
    for i in range(adim):
        out += np.roll(a, int(kayma + (i - adim // 2) * 22), axis=1)
    return Image.fromarray((out // adim).astype(np.uint8)).convert("RGBA")


def rgb_kayma(kare, miktar):
    a = np.asarray(kare.convert("RGB")).copy()
    m = int(miktar)
    a[..., 0] = np.roll(a[..., 0], m, axis=1)
    a[..., 2] = np.roll(a[..., 2], -m, axis=1)
    return Image.fromarray(a).convert("RGBA")


# ---------------------------------------------------------------- ana akış
def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        hv.hata("Kullanım: python3 araclar/bulten_ritim.py <haber.json>")
    yol = os.path.abspath(args[0])
    cikti = os.path.dirname(yol)
    with open(yol, encoding="utf-8") as fh:
        b = json.load(fh)
    hv.dogrula(b, tarih_kontrol="--tarih-serbest" not in sys.argv)
    # Yönetmen notu (Atahan'ın kuralı, 15 Aralık 2026): kodlamadan önce hareket/ışık/kamera/ses kararları yazılır.
    ynt = os.path.join(cikti, "yonetim.md")
    if not os.path.exists(ynt):
        print("UYARI: yonetim.md yok. Önce animasyon/YONETMEN_NOTU.md şablonuna göre yaz.", file=sys.stderr)
    else:
        metin = open(ynt, encoding="utf-8").read().lower()
        eksik = [x for x in ("hareket", "ışık", "kamera", "ses") if x not in metin]
        if eksik:
            print("UYARI: yonetim.md içinde eksik bölüm: " + ", ".join(eksik), file=sys.stderr)
    for i, h in enumerate(b["haberler"], 1):
        v = h.get("vurgu")
        if v and (len(v.get("buyuk", "")) > 8 or len(v.get("kucuk", "")) > 24):
            hv.hata(f"{i}. haberin vurgusu çok uzun (buyuk en fazla 8, kucuk en fazla 24 karakter).")
        if h.get("kisi") and not (5 <= len(h["kisi"]) <= 70):
            hv.hata(f"{i}. haberin kisi (tanıtma) satırı 5-70 karakter olmalı.")
        sh = sahneler.dogrula(h, i)
        if sh:
            hv.hata(sh)

    TAM_SES = "--tam-ses" in sys.argv   # tek seferlik deneme: kanca + haber + kapanış seslendirilir
    tohum = f"{b['tarih']}-{b['tur']}-ritim"
    r = random.Random(tohum)
    tema = r.choice(hv.TEMALAR)
    V, I2, K = renk(tema["vurgu"]), renk(tema["ikinci"]), renk(tema["koyu"])

    # Tempo önce belirlenir, görüntü vuruşlara oturur.
    muzik_tohum = f"{b['tarih']}-{b['tur']}"
    # muzik_uret.uret ilk olarak tempoyu seçer; aynı tohumla aynı tempo bulunur
    haberler = b["haberler"]
    # Müzik stili (Atahan, 17 Aralık 2026: hep aynı basit/aksiyon müziği olmasın, haber tonuna uygun sakin müzik).
    # Haber ekle `"muzik": "piyano|pad|nabiz|ritimli"` ile istenebilir; yoksa tohumdan seçilir.
    istek = b.get("muzik") or haberler[0].get("muzik")
    stil, tempo = muzik_uret.stil_sec(muzik_tohum, istek)
    if istek and muzik_kutuphane.sec(istek, muzik_tohum):
        stil = istek
    # Sakin stillerde yazı zamanlaması müzik tempoyundan bağımsız, sabit 0.5 sn'lik birimdir; sadece ritimli stil vuruşa oturur.
    vur = 60.0 / tempo if stil == "ritimli" else 0.5
    n = len(haberler)
    yil, ay, gun = (int(x) for x in b["tarih"].split("-"))
    etiket = f"{gun} {hv.AYLAR[ay - 1]} · {hv.TUR_ADLARI[b['tur']]}"
    kanca = b.get("kanca") or f"{n} haber, {n * 8} saniye"

    # --- seslendirme (Atahan'ın isteği, 15 Aralık 2026): Gemini, olmazsa sessiz (yedek ses yok). Bülten asla durmaz.
    anlatim = None
    if "--sessiz" not in sys.argv:
        try:
            import seslendirme
            if TAM_SES:   # tek seferlik deneme: baştan sona seslendirme
                anlatim = seslendirme.seslendir_tam(b, os.path.join(cikti, "ses-parcalari"))
            else:
                anlatim = seslendirme.seslendir_bulten(b, os.path.join(cikti, "ses-parcalari"))
        except Exception as e:  # noqa: BLE001
            print(f"UYARI: seslendirme kullanılamadı, sessiz devam: {type(e).__name__}: {e}", file=sys.stderr)
            anlatim = None

    def bolum_vurus(sn, taban):
        """Anlatım sığsın diye bölüm uzunluğu: tabandan başlayıp 4 vuruşluk (1 ölçü) adımlarla uzar."""
        v = taban
        while v * vur < sn:
            v += 4
        return v

    GIRIS_V, SON_V = 8, 2   # kapanış (takip) ekranı en fazla ~1 sn (Atahan, 18 Aralık 2026)
    HOOK_BAS = 0.1    # sesli kanca videonun 0.1. saniyesinde başlar (Atahan, 16 Aralık 2026); giriş sesi/logo yok
    # Haber bölümü süresi (Atahan, 18 Aralık 2026): ekrandaki yazı kendi okuma süresinden %10-25 KISA kalır
    # (okuma süresi = kelime / OKUMA_HIZI); bekleme eklenmez, süre doldurmak için yazı bekletilmez.
    # Toplam video ortalaması (15-16 sn) kısadır; süre doldurmak için yazı ya da slayt eklenmez.
    def haber_vurus(h):
        if h.get("vurgu") and not sahneler.liste(h):
            bit = 6 * vur + 0.35 + 3.5
            v = 12
            while v * vur < bit and v < 40:
                v += 4
            return v
        kelime = len(h["detaylar"][0].split()) if h.get("detaylar") else 0
        giris = 4 * vur + 0.4                     # cümle çıkmadan önceki kısım
        ust = giris + OKUMA_ORAN_UST * kelime / OKUMA_HIZI
        v = int(ust / vur + 1e-9)                 # yarım saniyelik adımlarla aşağı yuvarla: asla okuma süresini aşmaz
        return max(10 if sahneler.liste(h) else 6, min(v, 40))   # sahne varsa animasyon en az 6 sn görünsün
    HABER_V = [haber_vurus(h) for h in haberler]
    # Para haberi: ilk sahne para efektiyse (altın jeton, banknot, maaş zarfı...) animasyon ilk kareden başlar,
    # fotoğraf aşaması yoktur; izleyici ilk saniyede paradan bahsedildiğini anlar (Atahan, 17 Aralık 2026).
    def para_haberi(h):
        ss = sahneler.liste(h)
        return bool(ss) and ss[0] in PARA_SAHNELERI
    for i, h in enumerate(haberler, 1):
        if h.get("para_haberi") and not para_haberi(h):
            hv.hata(f"{i}. haber para haberi ama ilk sahne para efekti değil: 'sahne' listesinin başına "
                    f"{', '.join(sorted(PARA_SAHNELERI))} sahnelerinden biri konmalı.")
    SB = [0.0 if para_haberi(h) else 4 * vur for h in haberler]   # animasyonun bölüm içinde başladığı an (sn)
    # Tekli/ilk haber para haberiyse animasyon videonun 0. saniyesinde, kanca ekranında başlar ve bölümde kesintisiz sürer.
    ILK_PARA = para_haberi(haberler[0])
    PARA_HABER_VAR = any(h.get("para_haberi") or para_haberi(h) for h in haberler)
    konusma = {}      # ad -> (başlangıç sn, wav yolu, süre)
    if anlatim:
        def hizla(ad, bos_sn):
            yol, sn = anlatim[ad]
            hiz = min(seslendirme.HIZ_ENFAZLA, max(seslendirme.HIZ_TABAN, sn / bos_sn))
            return yol, seslendirme.hizlandir(yol, hiz)
        # Sadece kanca okunur (Atahan, 15 Aralık 2026): 0.1. saniyede başlar (16 Aralık 2026), gerekirse en fazla %25 hızlanır
        if "kanca" in anlatim:
            yol, sn = hizla("kanca", GIRIS_V * vur - HOOK_BAS - 0.15)
            GIRIS_V = bolum_vurus(HOOK_BAS + sn + 0.1, 8)
            konusma["kanca"] = [HOOK_BAS, yol, sn]
        # Tam seslendirme (deneme): haber başlığı bölüm başında okunur ve hızlandırılır (HIZ_GOVDE); bölüm sese sığacak
        # kadar (yarım saniyelik adımlarla) uzar, sahne varsa en az 5 sn görünür. Kapanış da okunur.
        if TAM_SES:
            if "kanca" in anlatim:
                GIRIS_V = max(4, math.ceil((HOOK_BAS + konusma["kanca"][2] + 0.3) / vur - 1e-9))
            for i in range(n):
                ad = f"haber{i}"
                if ad in anlatim:
                    yol, _ = anlatim[ad]
                    sn = seslendirme.hizlandir(yol, seslendirme.HIZ_GOVDE)
                    asgari = 10 if sahneler.liste(haberler[i]) else 6
                    HABER_V[i] = max(asgari, math.ceil((0.3 + sn + 0.3) / vur - 1e-9))
                    konusma[ad] = [0.3, yol, sn]
            if "kapanis" in anlatim:
                yol, _ = anlatim["kapanis"]
                sn = seslendirme.hizlandir(yol, seslendirme.HIZ_GOVDE)
                SON_V = max(SON_V, math.ceil((0.1 + sn + 0.1) / vur - 1e-9))
                konusma["kapanis"] = [0.1, yol, sn]

    GIRIS = GIRIS_V * vur
    SOFS = GIRIS if ILK_PARA else 0.0   # ilk haberin sahne saati bu kadar öncesinden başlar
    HABER_S = [v * vur for v in HABER_V]
    SON = SON_V * vur
    sure = GIRIS + sum(HABER_S) + SON
    if n == 1 and sure > 18:
        print(f"UYARI: video {sure:.1f} sn, tekli haber için hedef 15-16 sn (en fazla 18): "
              f"cümleyi kısalt ya da fazla slayt/sahneyi çıkar, sonra yeniden üret.", file=sys.stderr)
    print(f"Süre planı: giriş {GIRIS:.1f} + haber {sum(HABER_S):.1f} + kapanış {SON:.1f} = {sure:.1f} sn (müzik stili: {stil})")
    bolum_bas = [GIRIS + sum(HABER_S[:i]) for i in range(n)]
    son_bas = GIRIS + sum(HABER_S)

    # --- sabit katmanlar
    zemin = degrade_zemin(tema, r)
    karart = karartma_katmani()
    is_klasoru = tempfile.mkdtemp(prefix="ritim-")
    fotolar = []
    for i, h in enumerate(haberler):
        hazir = []
        for k, p in enumerate(hv.arka_planlar(h, cikti)[:2]):
            if not hv.foto_mu(p):  # telifsiz video (gorsel_bul.py): ortasından bir kare durağan görsel olur
                kare_yol = os.path.join(is_klasoru, f"v{i}-{k}.jpg")
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "1.5", "-i", p, "-frames:v", "1",
                                "-q:v", "2", kare_yol], check=False)
                if not os.path.isfile(kare_yol):
                    continue
                p = kare_yol
            hazir.append(foto_hazirla(p))
        fotolar.append(hazir)

    logo = metin_resmi("SabaHaber", font("siyah", 50), golge=False)
    piyasa = None if "--piyasa-yok" in sys.argv else hv.piyasa_getir()
    if piyasa:
        f_p = font("kalin", 32)
        serit_w = 780
        p_im = metin_resmi(piyasa, f_p, golge=False)
        serit_uzun = Image.new("RGBA", (p_im.width * 2, 60), K + (235,))
        serit_uzun.alpha_composite(p_im, (0, 30 - p_im.height // 2 + 4))
        serit_uzun.alpha_composite(p_im, (p_im.width, 30 - p_im.height // 2 + 4))
        p_etiket = Image.new("RGBA", (180, 60), V + (255,))
        ImageDraw.Draw(p_etiket).text((90, 31), "PİYASA", font=f_p, fill="white", anchor="mm")

    def ust_serit(kare, bilgi, t_bas, t):
        k = yumusak((t - t_bas) / 0.35)
        y = int(240 - 140 * (1 - k))
        ser = Image.new("RGBA", (960, 96), K + (200,))
        d = ImageDraw.Draw(ser)
        d.rectangle((0, 0, 10, 96), fill=V)
        ser.alpha_composite(logo, (30, 48 - logo.height // 2))
        d.text((940, 50), bilgi, font=font("kalin", 32), fill=I2, anchor="rm")
        yapistir(kare, ser, 60, y, alfa=k)

    def alt_parcalar(kare, t, alt_metin=None, alt_bas=0):
        if alt_metin:
            a = yumusak((t - alt_bas) / 0.4)
            im = metin_resmi(alt_metin, font("normal", 28), (228, 230, 235))
            yapistir(kare, im, 60, 1372, alfa=a)
        if piyasa:
            kare.alpha_composite(p_etiket, (60, 1432))
            off = int(t * 110) % p_im.width
            kare.alpha_composite(serit_uzun.crop((off, 0, off + serit_w, 60)), (240, 1432))

    def kelime_kelime(kare, metin, f, x0, y0, t, t_bas, aralik, satir_h, genislik=960, renkli=None):
        satirlar = kelime_satirlari(metin, f, genislik)
        j = 0
        for si, satir in enumerate(satirlar):
            for k, kx in satir:
                kb = t_bas + j * aralik
                p = (t - kb) / 0.28
                if p > 0:
                    dol = renkli if (renkli and k.strip(".,") in renkli[0]) else (255, 255, 255)
                    if renkli and k.strip(".,") in renkli[0]:
                        dol = renkli[1]
                    im = metin_resmi(k, f, dol)
                    olc = 1.0 + 0.35 * (1 - zipla(p))
                    yapistir(kare, im, x0 + kx - 8, y0 + si * satir_h + int(30 * (1 - yumusak(p))),
                             olcek=olc, alfa=yumusak(p * 1.6))
                j += 1
        return len(satirlar), j

    olaylar = []  # (zaman, tür, hacim)
    konusma_mutlak = {}
    if konusma:
        for ad, (gec, y, d) in konusma.items():
            if ad == "kanca":
                bas = gec
            elif ad == "kapanis":
                bas = son_bas + gec
            else:
                bas = bolum_bas[int(ad[5:])] + gec
            konusma_mutlak[ad] = (bas, y, d)
    # Ses olayları
    for j in range(len(kanca.split())):
        olaylar.append((HOOK_BAS + j * vur / 2, "tik", 0.8))
    olaylar.append((GIRIS - 0.05, "yukselen", 0.6))
    for i, h in enumerate(haberler):
        t0 = bolum_bas[i]
        olaylar.append((t0 - 0.2, "whoosh", 1.0))
        for j in range(len(h["baslik"].split())):
            olaylar.append((t0 + 2 * vur + j * vur / 4, "tik", 0.45))
        if h.get("vurgu") and not sahneler.liste(h):
            olaylar.append((t0 + 6 * vur, "vurus", 0.9))
        if sahneler.liste(h):
            if SB[i] > 0:
                olaylar.append((t0 + SB[i] - 0.15, "whoosh", 0.5))
            if i == 0 and ILK_PARA:
                for o in sahneler.ses_olaylari(h, HABER_S[0] + GIRIS):   # sahne 0. saniyeden başlar
                    olaylar.append((o[0],) + tuple(o[1:]))
            else:
                for o in sahneler.ses_olaylari(h, HABER_S[i] - SB[i]):   # her önemli harekete uygun efekt
                    olaylar.append((t0 + SB[i] + o[0],) + tuple(o[1:]))
        elif len(fotolar[i]) == 2:
            olaylar.append((t0 + 6 * vur - 0.15, "whoosh", 0.5))
    # Müzik susturma (gerginlik sessizliği) kaldırıldı (Atahan, 18 Aralık 2026: "hiç becerememişsin"); müzik kesintisiz çalar.
    sessizlik = []
    olaylar.append((son_bas - 0.2, "whoosh", 1.0))
    olaylar.append((son_bas + 1 * vur, "vurus", 1.0))
    olaylar.append((son_bas + 2 * vur, "zil", 0.8))

    def para_zemini(kare, t):
        """Para haberinde (fotoğraf aşaması olmadığı için) karartılmış stok fotoğrafı zeminin altına karıştırır (Atahan, 17 Aralık 2026)."""
        if not (PARA_HABER_VAR and fotolar and fotolar[0]):
            return kare
        foto = foto_kare(fotolar[0][0], min(1.0, t / 20.0), 0, 1).convert("RGBA")
        return Image.blend(kare, foto, 0.5)

    def kare_ciz(t):
        # ---- giriş
        if t < GIRIS:
            kx = int(100 * math.sin(t * 0.6))
            kare = para_zemini(zemin.crop((100 + kx, 100, 100 + kx + W, 100 + H)).convert("RGBA"), t)
            # (turuncu çapraz şeritler kaldırıldı: arka plan düz stok fotoğraf, Atahan 17 Aralık 2026)
            if PARA_HABER_VAR:   # para yağmuru yazının altında kalır
                kare.alpha_composite(sahneler.para_yagmuru(t))
            ust_serit(kare, etiket, 0.0, t)
            # kanca kelime kelime (0.1. saniyeden itibaren, sesle birlikte)
            if t > HOOK_BAS:
                etk = metin_resmi(("TEK HABER" if b.get("slayt_serbest") else f"BUGÜN {n} HABER"), font("kalin", 40), (20, 20, 20), golge=False)
                kutu = Image.new("RGBA", (etk.width + 40, 70), V + (255,))
                kutu.alpha_composite(etk, (20, 35 - etk.height // 2))
                a = yumusak((t - HOOK_BAS) / 0.2)
                yapistir(kare, kutu, 60 - 300 * (1 - a), 500, alfa=a)
                kelime_kelime(kare, kanca, font("siyah", 100), 60, 600, t, HOOK_BAS, vur / 2, 118)
            if ILK_PARA:   # para efekti ilk kareden görünür (kanca yazısının altında)
                y_k = 600 + len(kelime_satirlari(kanca, font("siyah", 100), 960)) * 118 + 40
                olc = max(0.5, min(1.0, (1360 - y_k) / sahneler.BH))
                sk = sahneler.ciz(haberler[0], t, HABER_S[0] + GIRIS, olc)
                if sk is not None:
                    kare.alpha_composite(sk, (60 + (960 - sk.width) // 2, 1360 - sk.height))
            alt_parcalar(kare, t)
            return kare

        # ---- haberler
        for i, h in enumerate(haberler):
            t0 = bolum_bas[i]
            if t0 <= t < t0 + HABER_S[i]:
                lt = t - t0
                fl = fotolar[i]
                # sahne varsa: ilk 4 vuruş fotoğraf, sonra renkli zemin üstünde büyük animasyon
                sahne_var = bool(sahneler.liste(h))
                sahne_anı = sahne_var and lt >= SB[i]
                ikinci = len(fl) == 2 and lt >= 6 * vur and not sahne_var
                if fl and not sahne_anı:
                    foto = fl[1] if ikinci else fl[0]
                    yerel = min(1.0, (lt - 6 * vur) / max(0.01, HABER_S[i] - 6 * vur)) if ikinci else lt / (SB[i] if sahne_var else (6 * vur if len(fl) == 2 else HABER_S[i]))
                    punch = 0  # vuruşta zıplayan zoom kaldırıldı (Atahan, 15 Aralık 2026)
                    kare = foto_kare(foto, yerel, punch, 1 if i % 2 else -1).convert("RGBA")
                else:
                    kx = int(60 * math.sin(t * 0.8))
                    kare = para_zemini(zemin.crop((100 + kx, 100, 100 + kx + W, 100 + H)).convert("RGBA"), t)
                kare.alpha_composite(karart)
                if h.get("para_haberi") or para_haberi(h):
                    kare.alpha_composite(sahneler.para_yagmuru(t))   # tüm sahnelerde bolca para (Atahan, 17 Aralık 2026)
                # konuyu anlatan animasyon: başlık ve cümlenin altındaki boş alana, yazının altında kalır
                if sahne_anı:
                    # sahne yazının bittiği yerden 1360'a kadar olan alana sığdırılır, yazıyla çakışmaz
                    y_yazi = 560 + len(kelime_satirlari(h["baslik"], font("siyah", 84), 960)) * 100 + 80
                    if h.get("kisi"):
                        y_yazi += 52 * len(hv.satirla(h["kisi"], 40)[:2]) + 10
                    y_yazi += len(hv.satirla(h["detaylar"][0], 34)) * 64 + 10
                    olc = max(0.55, min(1.0, (1360 - y_yazi) / sahneler.BH))
                    sk = sahneler.ciz(h, lt - SB[i] + (SOFS if i == 0 else 0.0), HABER_S[i] - SB[i] + (SOFS if i == 0 else 0.0), olc)
                    if sk is not None:
                        kare.alpha_composite(sk, (60 + (960 - sk.width) // 2, 1360 - sk.height))
                # ışık süzmesi bölüm başında
                if lt < 1.2:
                    kare.alpha_composite(isik_suzmesi(lt / 1.2, V))
                bilgi = f"{i + 1}/{n} · {hv.buyuk(h['kategori'])}"
                ust_serit(kare, bilgi, t0 + 0.1, t)
                # başlık kelime kelime
                f_b = font("siyah", 84)
                satir_say, _ = kelime_kelime(kare, h["baslik"], f_b, 60, 560, t, t0 + 2 * vur, vur / 4, 100)
                # turuncu alt çizgi uzar
                cz = yumusak((t - (t0 + 2 * vur)) / 0.6)
                ImageDraw.Draw(kare).rectangle((60, 560 + satir_say * 100 + 18, 60 + int(260 * cz),
                                                560 + satir_say * 100 + 30), fill=V)
                y2 = 560 + satir_say * 100 + 80
                # kişi tanıtma satırı (Atahan'ın kuralı, 15 Aralık 2026): adı geçen kişinin en çok neyle
                # tanındığı, başlığın altında farklı yazı tipi ve renkte
                if h.get("kisi"):
                    a_k = yumusak((t - (t0 + 3 * vur)) / 0.4)
                    if a_k > 0:
                        for si, st in enumerate(hv.satirla(h["kisi"], 40)[:2]):
                            yapistir(kare, metin_resmi(st, font("kalin", 40), I2), 60 + 40 * (1 - a_k),
                                     y2 - 20 + si * 52, alfa=a_k)
                    y2 += 52 * len(hv.satirla(h["kisi"], 40)[:2]) + 10
                v = None if sahneler.liste(h) else h.get("vurgu")
                if v:
                    p = (t - (t0 + 6 * vur)) / 0.35
                    if p > 0:
                        bb = metin_resmi(v["buyuk"], font("siyah", 210), (255, 255, 255))
                        kk = metin_resmi(v.get("kucuk", ""), font("kalin", 42), (255, 255, 255)) if v.get("kucuk") else None
                        kutu_w = max(bb.width, kk.width if kk else 0) + 80
                        kutu_h = bb.height + (kk.height if kk else 0) + 40
                        kutu = Image.new("RGBA", (kutu_w, kutu_h), (0, 0, 0, 0))
                        ImageDraw.Draw(kutu).rounded_rectangle((0, 0, kutu_w - 1, kutu_h - 1), 28,
                                                                fill=V + (235,))
                        kutu.alpha_composite(bb, (40, 6))
                        if kk:
                            kutu.alpha_composite(kk, (44, bb.height + 4))
                        yapistir(kare, kutu, 60, y2, olcek=1 + 0.6 * (1 - zipla(p)), alfa=yumusak(p * 2))
                        if p < 0.5:  # çarpma anında hafif sarsıntı
                            s = int(14 * (1 - p / 0.5) * math.sin(p * 60))
                            kare = Image.fromarray(np.roll(np.asarray(kare), s, axis=0))
                else:
                    f_d = font("normal", 48)
                    a = yumusak((t - (t0 + 4 * vur)) / 0.3)
                    satirlar = hv.satirla(h["detaylar"][0], 34)
                    for si, st in enumerate(satirlar):
                        yapistir(kare, metin_resmi(st, f_d), 60 - 60 * (1 - a), y2 + si * 64, alfa=a)
                alt = "Kaynak: " + ", ".join(h["kaynaklar"])
                if h.get("foto_atif"):
                    alt += " · " + h["foto_atif"].split(" (")[0]
                elif fl:
                    alt += " · Temsili görüntü"
                alt_parcalar(kare, t, alt, t0 + 4 * vur)
                return kare

        # ---- son
        lt = t - son_bas
        kx = int(100 * math.sin(t * 0.6))
        kare = zemin.crop((100 + kx, 100, 100 + kx + W, 100 + H)).convert("RGBA")
        if lt < 1.2:
            kare.alpha_composite(isik_suzmesi(lt / 1.2, V))
        ust_serit(kare, etiket, son_bas, t)
        p = (lt - 0.05) / 0.2
        if p > 0:
            yapistir(kare, metin_resmi("Takip et", font("siyah", 140)), 60, 620,
                     olcek=1 + 0.5 * (1 - zipla(p)), alfa=yumusak(p * 2))
        p2 = (lt - 0.25) / 0.2
        if p2 > 0:
            hesap = metin_resmi("@sabahabertr", font("siyah", 76), golge=False)
            kutu = Image.new("RGBA", (hesap.width + 50, 110), V + (255,))
            kutu.alpha_composite(hesap, (25, 55 - hesap.height // 2 + 4))
            yapistir(kare, kutu, 60 - 400 * (1 - yumusak(p2)), 810)
        p3 = (lt - 0.45) / 0.2
        if p3 > 0:
            yapistir(kare, metin_resmi("12:30 · 18:00 · 21:30", font("kalin", 48), I2), 60, 960,
                     alfa=yumusak(p3))
        alt_parcalar(kare, t)
        return kare

    def gecisli_kare(t):
        """Bölüm sınırlarında whip pan: çıkan sola kayar, giren sağdan gelir, hareket bulanıklığıyla."""
        sinirlar = bolum_bas + [son_bas]
        for s in sinirlar:
            if s - 0.2 <= t < s:
                k = yumusak((t - (s - 0.2)) / 0.2)
                return hareket_bulaniklik(kare_ciz(t), -k * W * 0.6)
            if s <= t < s + 0.2:
                k = 1 - yumusak((t - s) / 0.2)
                return hareket_bulaniklik(kare_ciz(t), k * W * 0.6)
        return kare_ciz(t)

    # --- ses
    gecici = os.path.join(is_klasoru, "ses.wav")
    bilgi = ses_yap(gecici, sure, muzik_tohum, olaylar, stil, sessizlik,
                    {k: (bas + 0.0, y, d) for k, (bas, y, d) in konusma_mutlak.items()} if konusma else None)
    muzik_kutuphane.atif_yaz(bilgi, cikti)

    # --- görüntü
    video = os.path.join(cikti, "video.mp4")
    komut = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
             "-r", str(FPS), "-i", "-", "-i", gecici, "-map", "0:v", "-map", "1:a",
             "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
             "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", video]
    ff = subprocess.Popen(komut, stdin=subprocess.PIPE)
    toplam = int(sure * FPS)
    kontrol_zaman = [GIRIS - 0.3] + [bb + hs - 0.4 for bb, hs in zip(bolum_bas, HABER_S)] + [sure - 0.2]
    kontrol_ad = ["kare-giris.png"] + [f"kare-{i + 1}.png" for i in range(n)] + ["kare-son.png"]
    kontrol = []
    for fi in range(toplam):
        t = fi / FPS
        kare = gecisli_kare(t).convert("RGB")
        for kz, ad in zip(kontrol_zaman, kontrol_ad):
            if abs(t - kz) < 0.5 / FPS:
                kare.save(os.path.join(cikti, ad))
                kontrol.append(kare.resize((360, 640)))
        ff.stdin.write(kare.tobytes())
    ff.stdin.close()
    ff.wait()
    if ff.returncode != 0:
        shutil.rmtree(is_klasoru, ignore_errors=True)
        hv.hata("ffmpeg video üretemedi")
    # Kapak: haber_video.py'deki sade kapak (görsel, üst şerit, büyük başlık)
    shutil.copy(hv.font_bul("kalin"), os.path.join(is_klasoru, "kalin.ttf"))
    shutil.copy(hv.font_bul("normal"), os.path.join(is_klasoru, "normal.ttf"))
    hv.kapak_yap(cikti, is_klasoru, video, b, tema, etiket.replace(" · ", "  ·  "), None)
    shutil.rmtree(is_klasoru, ignore_errors=True)
    if kontrol:
        serit = Image.new("RGB", (360 * len(kontrol), 640))
        for i, k in enumerate(kontrol):
            serit.paste(k, (i * 360, 0))
        serit.save(os.path.join(cikti, "kare-ritim.jpg"), quality=88)
    print(f"Video hazır: {video} ({sure:.1f} sn, tempo {tempo}, tema {tema['ad']}, müzik tempo {bilgi['tempo']})")
    print("Kontrol kareleri: " + ", ".join(kontrol_ad) + ", kare-ritim.jpg, kapak.jpg")


if __name__ == "__main__":
    main()
