#!/usr/bin/env python3
"""
haber_video.py - Bir bülten dosyasından (JSON) kredi harcamadan 1080x1920 haber bülteni Reel'i üretir.

Python (numpy), ffmpeg ve araclar/muzik_uret.py kullanır. Her bülten kendi renk teması (hep turuncu vurgulu),
kendi hareketli müziği ve kendi geçiş efektleriyle çıkar (tohum: tarih + tür). Girişte haber başlıkları
verilmez; merak uyandıran bir "kanca" cümlesi ve konu etiketleri gösterilir. Haberlerin arkasında konuyla
ilgili telifsiz görüntüler (her haber için 1-2 klip) olur. Kapak (kapak.jpg) görselli ve açıklamalıdır.

Sade ekran (Atahan'ın kuralı, 14 Aralık 2026): bir karede en fazla 6 parça olur. Haber karesi:
  1 arka plan görseli, 2 tek üst şerit (logo + numara + kategori), 3 başlık, 4 tek kısa cümle,
  5 tek alt satır (kaynak + "Temsili görüntü" ya da fotoğraf atfı), 6 piyasa şeridi.
Detaylar videoya değil açıklamaya (aciklama.txt) yazılır.

Kullanım (reel-studio klasöründe):
  python3 araclar/haber_video.py videolar/otomatik/2026-12-14-sabah/haber.json

Bülten dosyası şöyle olmalı:
{
  "tur": "sabah",                         (ogle, aksam ya da gece; eski: sabah)
  "tarih": "2026-12-14",                  (bugünün tarihi olmalı)
  "kanca": "Kadıköy'deki maçta kazanan kim?",   (isteğe bağlı, en fazla 50 karakter: girişte görünen
                                           merak cümlesi; cevabı/başlığı vermez, doğru ve abartısız olur)
  "haberler": [                           (3-4 haber)
    {
      "kategori": "SPOR",                 (GÜNDEM, EKONOMİ, SPOR, HAVA DURUMU, DÜNYA, BİLİM, EĞİTİM...)
      "baslik": "Kısa, somut başlık",     (en fazla 60 karakter)
      "detaylar": ["Tek kısa cümle"],    (1 cümle, en fazla 130 karakter; videoda sadece ilk cümle
                                           görünür, ek detay açıklamaya yazılır)
      "kaynaklar": ["AA", "TRT Spor", "NTV"],           (videoda yazacak kaynak adları)
      "arka_plan": ["arka-1a.mp4", "arka-1b.jpg"]   (isteğe bağlı, 1-2 dosya ya da tek dosya adı:
                                           haber.json ile aynı klasörde; gorsel_bul.py ile indirilmiş telifsiz
                                           video (.mp4) ya da foto_bul.py ile indirilmiş serbest lisanslı fotoğraf
                                           (.jpg); yoksa renkli hareketli zemin kullanılır)
      "foto_atif": "Fotoğraf: ... CC BY-SA 4.0"  (isteğe bağlı: atıf isteyen bir fotoğraf kullanıldıysa
                                           foto_bul.py'nin verdiği ATIF satırı; videoda "Temsili görüntü"
                                           yerine küçük yazılır)
    }
  ]
}

Çıktı (haber.json ile aynı klasöre):
  video.mp4, kapak.jpg (Instagram kapağı) ve kontrol için kare-giris.png, kare-1.png ... kare-son.png
"""
import datetime
import json
import os
import random
import shutil
import subprocess
import sys
import tempfile
import textwrap
import time

# Bulutta saat dilimi UTC olur; tarih ve paylaşım saatleri Türkiye saatine göre hesaplanmalı.
os.environ.setdefault("TZ", "Europe/Istanbul")
if hasattr(time, "tzset"):
    time.tzset()

GEN, YUK = 1080, 1920
MUREKKEP = "0xFFFFFF"
GRI = "0xE4E6EB"

# Renk temaları: her bültende biri seçilir, hepsinde turuncu vurgu var (Atahan'ın isteği, 14 Aralık 2026).
# z0-z2: hareketli degrade zemin renkleri, vurgu: kutular/çizgiler, ikinci: etiketler, koyu: şerit zemini
TEMALAR = [
    {"ad": "gün batımı", "z0": "0x2B1055", "z1": "0xFF6A00", "z2": "0xC2185B", "vurgu": "0xFF7A1A", "ikinci": "0xFFD23F", "koyu": "0x1A0B33"},
    {"ad": "lacivert-turuncu", "z0": "0x0B1D51", "z1": "0xFF8C32", "z2": "0x1E56A0", "vurgu": "0xFF8C32", "ikinci": "0x7FDBFF", "koyu": "0x081436"},
    {"ad": "mor-turuncu", "z0": "0x3A0CA3", "z1": "0xF77F00", "z2": "0x7209B7", "vurgu": "0xF77F00", "ikinci": "0xFCBF49", "koyu": "0x200766"},
    {"ad": "zümrüt-turuncu", "z0": "0x073B4C", "z1": "0xFF7B00", "z2": "0x118AB2", "vurgu": "0xFF7B00", "ikinci": "0x06D6A0", "koyu": "0x04232D"},
    {"ad": "kiremit", "z0": "0x3D0C02", "z1": "0xFF9F1C", "z2": "0xE71D36", "vurgu": "0xFF9F1C", "ikinci": "0xFFE66D", "koyu": "0x260700"},
]
GECISLER = ["slideleft", "smoothleft", "circleopen", "wipeup", "slideup", "zoomin", "radial", "smoothup", "rectcrop"]

AYLAR = ["OCAK", "ŞUBAT", "MART", "NİSAN", "MAYIS", "HAZİRAN", "TEMMUZ",
         "AĞUSTOS", "EYLÜL", "EKİM", "KASIM", "ARALIK"]

FONT_ADAYLARI = {
    "kalin": ["C:/Windows/Fonts/arialbd.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "normal": ["C:/Windows/Fonts/arial.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"],
}

# Süreler (saniye). Videolar eskisinden kısa: 3 haber ~25 sn, 4 haber ~32 sn.
GIRIS_SURE = 2.8
HABER_SURE = 7.0
SON_SURE = 2.6
GECIS = 0.4

# Yazı boyutları, satır genişlikleri (karakter) ve satır araları
BASLIK_PUNTO, BASLIK_GEN, BASLIK_ARA = 80, 19, 8
DETAY_PUNTO, DETAY_GEN, DETAY_ARA = 50, 33, 6
ALT_PUNTO, ALT_GEN = 30, 54

# Üst şerit: logo solda, bölüm bilgisi (tarih ya da numara + kategori) sağda, tek parça
SERIT_UST_Y, SERIT_UST_H = 240, 96


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


TUR_ADLARI = {"sabah": "SABAH", "ogle": "ÖĞLE", "aksam": "AKŞAM", "gece": "GECE"}


def font_bul(tur):
    for yol in FONT_ADAYLARI[tur]:
        if os.path.exists(yol):
            return yol
    hata(f"{tur} yazı tipi bulunamadı.")


def buyuk(metin):
    return metin.replace("i", "İ").replace("ı", "I").upper()


def satirla(metin, genislik):
    return textwrap.wrap(metin, width=genislik, break_long_words=False) or [metin]


# Tek haber modu (Atahan, 17 Aralık 2026): `instagram/tek-haber.txt` ilk satırı ACIK ise
# her bülten tam 1 haberlidir; Atahan ikinci komutu verene kadar sürer. Dosya silinir ya da ilk satırı
# değişirse eski format (3-4 haber) geri gelir. (16 Aralık denemesi de bu moda dahildir.)
TEK_HABER_GUNLERI = {"2026-12-16"}


def tek_haber_modu(tarih=None):
    if tarih in TEK_HABER_GUNLERI:
        return True
    try:
        yol = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "instagram", "tek-haber.txt")
        with open(yol, encoding="utf-8") as f:
            return f.readline().strip().upper() == "ACIK"
    except OSError:
        return False


def dogrula(b, tarih_kontrol=True):
    for alan in ("tur", "tarih", "haberler"):
        if alan not in b:
            hata(f"haber.json içinde '{alan}' yok.")
    if b["tur"] not in TUR_ADLARI:
        hata("tur 'ogle', 'aksam', 'gece' ya da 'sabah' olmalı.")
    if tarih_kontrol and b["tarih"] != datetime.date.today().isoformat():
        hata(f"tarih bugünün tarihi değil: {b['tarih']} (bugün {datetime.date.today().isoformat()}).")
    if b.get("slayt_serbest"):
        # Atahan, 20 Aralık 2026: hook, bilgilendirme ve takip et slaytları dışında istenen sayıda slayt ve animasyon.
        # Tek bir haberin slaytları; hepsi aynı haberin kaynağına dayanmalı.
        if not (1 <= len(b["haberler"]) <= 8):
            hata("slayt_serbest: 1-8 slayt olmalı.")
    elif tek_haber_modu(b["tarih"]):
        # İşe yarar mini rehber (Atahan, 18 Aralık 2026): adımlar ayrı slayt olabilir, 3-4 slayt, hepsi "İŞE YARAR".
        rehber = all(str(h.get("kategori", "")).strip().upper() == "İŞE YARAR" for h in b["haberler"])
        if not (len(b["haberler"]) == 1 or (rehber and 3 <= len(b["haberler"]) <= 4)):
            hata(f"{b['tarih']} tek haber modu açık: bültende tam 1 haber (işe yarar rehberde 3-4 slayt) olmalı.")
    elif not (3 <= len(b["haberler"]) <= 4):
        hata("Bültende 3-4 haber olmalı.")
    for i, h in enumerate(b["haberler"], 1):
        for alan in ("kategori", "baslik", "detaylar", "kaynaklar"):
            if alan not in h:
                hata(f"{i}. haberde '{alan}' yok.")
        if not (5 <= len(h["baslik"]) <= 60):
            hata(f"{i}. haberin başlığı 5-60 karakter olmalı.")
        if not (1 <= len(h["detaylar"]) <= 2):
            hata(f"{i}. haberde 1-2 detay cümlesi olmalı.")
        for d in h["detaylar"]:
            if not (10 <= len(d) <= 130):
                hata(f"{i}. haberin detayı 10-130 karakter olmalı: {d}")
        if len(satirla(h["baslik"], BASLIK_GEN)) > 3:
            hata(f"{i}. haberin başlığı 3 satırı geçiyor, kısalt.")
        if len(satirla(h["detaylar"][0], DETAY_GEN)) > 4:
            hata(f"{i}. haberin cümlesi 4 satırı geçiyor, kısalt.")
        if len(h["detaylar"]) > 1:
            print(f"UYARI: {i}. haberde 2. cümle videoda gösterilmez (sade ekran kuralı); açıklamaya yaz.")
        if not h["kaynaklar"]:
            hata(f"{i}. haberde kaynak yok.")
        ap = h.get("arka_plan")
        if ap and not isinstance(ap, (str, list)):
            hata(f"{i}. haberde arka_plan bir dosya adı ya da en fazla 2 dosya adı listesi olmalı.")
        if isinstance(ap, list) and len(ap) > 2:
            hata(f"{i}. haberde en fazla 2 arka plan görüntüsü olur.")
        if h.get("foto_atif") and (not isinstance(h["foto_atif"], str) or len(h["foto_atif"].split(" (")[0]) > 80):
            hata(f"{i}. haberde foto_atif (parantez öncesi) en fazla 80 karakterlik bir metin olmalı.")
    kanca = b.get("kanca", "")
    if kanca:
        if len(kanca) > 50:
            hata("kanca en fazla 50 karakter olmalı.")
        kucuk = kanca.lower()
        for ifade in ("son dakika", "şok", "flaş", "inanılmaz", "kimse", "bomba"):
            if ifade in kucuk:
                hata(f"kanca abartılı ifade içeriyor: {ifade}")
    if "—" in json.dumps(b, ensure_ascii=False):
        hata("Em dash (—) kullanma.")


PIYASA_ADRES = "https://finans.truncgil.com/v4/today.json"
SERIT_Y, SERIT_H, SERIT_ETIKET_W = 1432, 60, 180
KAYNAK_Y = 1380


def tl(sayi, basamak=2):
    """51210.5 -> '51.210,50' (Türkçe sayı biçimi)."""
    metin = f"{sayi:,.{basamak}f}"
    return metin.replace(",", "X").replace(".", ",").replace("X", ".")


def piyasa_getir():
    """Dolar, euro ve gram altın satış fiyatlarını bülten anında çeker.
    Alınamazsa ya da değerler mantıksızsa None döner (şerit gösterilmez, uydurma fiyat yazılmaz)."""
    import urllib.request
    veri, son_hata = None, None
    for deneme in range(8):     # sunucu bazen yarım dosya veriyor (24 Aralık 2026)
        try:
            istek = urllib.request.Request(PIYASA_ADRES, headers={"User-Agent": "sabahaber-bulten/1.0"})
            with urllib.request.urlopen(istek, timeout=20) as yanit:
                veri = json.loads(yanit.read().decode("utf-8"))
            break
        except Exception as e:
            son_hata = e
            time.sleep(5)
    try:
        if veri is None:
            raise son_hata
        kalemler = [("DOLAR", veri["USD"], 2, (5, 500)),
                    ("EURO", veri["EUR"], 2, (5, 500)),
                    ("GRAM ALTIN", veri["GRA"], 0, (500, 100000))]
        parcalar = []
        for ad, k, basamak, (alt, ust) in kalemler:
            fiyat = float(k["Selling"])
            if not alt <= fiyat <= ust:
                raise ValueError(f"{ad} fiyatı mantıksız: {fiyat}")
            degisim = float(k.get("Change") or 0)
            isaret = "▲" if degisim > 0 else ("▼" if degisim < 0 else "■")
            parcalar.append(f"{ad}  {tl(fiyat, basamak)} TL  {isaret} %{tl(abs(degisim))}")
        saat = str(veri.get("Update_Date", ""))[11:16]
        if saat:
            parcalar.append(f"Satış fiyatları, saat {saat}")
        return "     •     ".join(parcalar) + "     •     "
    except Exception as e:
        print(f"UYARI: Piyasa fiyatları alınamadı, şerit gösterilmeyecek ({type(e).__name__}: {e})")
        return None


def arka_planlar(h, cikti):
    ap = h.get("arka_plan") or []
    if isinstance(ap, str):
        ap = [ap]
    return [os.path.join(cikti, a) for a in ap if a and os.path.isfile(os.path.join(cikti, a))]


def foto_mu(yol):
    return yol.lower().endswith((".jpg", ".jpeg", ".png"))


def muzik_yap(yol, sure, tohum):
    """Hareketli, her bültende farklı müzik (muzik_uret.py). numpy yoksa sade yedek müzik."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    try:
        import muzik_uret
        st, bilgi = muzik_uret.uret(sure, tohum)
        muzik_uret.yaz(yol, st)
        return f"tempo {bilgi['tempo']}"
    except ImportError:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                        f"sine=f=220:d={sure},volume=0.05", yol], check=True)
        return "yedek (numpy yok)"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        hata("Kullanım: py araclar\\haber_video.py <haber.json>")
    haber_yolu = os.path.abspath(args[0])
    cikti = os.path.dirname(haber_yolu)
    with open(haber_yolu, encoding="utf-8") as f:
        b = json.load(f)
    dogrula(b, tarih_kontrol="--tarih-serbest" not in sys.argv)
    if not shutil.which("ffmpeg"):
        hata("ffmpeg bulunamadı.")

    tohum = f"{b['tarih']}-{b['tur']}"
    r = random.Random(tohum)
    tema = r.choice(TEMALAR)
    V, I2, K = tema["vurgu"], tema["ikinci"], tema["koyu"]

    yil, ay, gun = (int(x) for x in b["tarih"].split("-"))
    # Üst şeritte logonun yanına sığsın diye kısa: "14 ARALIK  ·  AKŞAM"
    etiket = f"{gun} {AYLAR[ay - 1]}  ·  {TUR_ADLARI[b['tur']]}"
    haberler = b["haberler"]
    n = len(haberler)

    # Bölümler: giriş, haberler, son. Bölümler arası GECIS saniyelik geçiş efektiyle birleşir.
    sureler = [GIRIS_SURE] + [HABER_SURE] * n + [SON_SURE]
    baslar, t0 = [], 0.0
    for d in sureler:
        baslar.append(t0)
        t0 += d - GECIS
    sure = t0 + GECIS
    kanca = b.get("kanca") or f"{n} başlık, {int(round(sure))} saniyede"

    is_klasoru = tempfile.mkdtemp(prefix="sabahaber-")
    try:
        shutil.copy(font_bul("kalin"), os.path.join(is_klasoru, "kalin.ttf"))
        shutil.copy(font_bul("normal"), os.path.join(is_klasoru, "normal.ttf"))
        muzik = os.path.join(is_klasoru, "muzik.wav")
        muzik_bilgi = muzik_yap(muzik, sure, tohum)
        sayac = [0]
        piyasa = None if "--piyasa-yok" in sys.argv else piyasa_getir()
        if piyasa:
            # Kesintisiz kayması için metin iki kez yazılır, yarı uzunlukta başa döner.
            with open(os.path.join(is_klasoru, "piyasa.txt"), "w", encoding="utf-8") as pf:
                pf.write(piyasa + piyasa)

        def yazi(metin, font, boyut, renk, x, y, bas, bit, satir_arasi=0, kayarak=True, golge=True):
            sayac[0] += 1
            ad = f"y{sayac[0]}.txt"
            with open(os.path.join(is_klasoru, ad), "w", encoding="utf-8") as fh:
                fh.write(metin)
            alfa = f"if(lt(t,{bas}+0.3),(t-{bas})/0.3,if(gt(t,{bit}-0.2),({bit}-t)/0.2,1))"
            kay = f"{x}-120*pow(max(0,1-(t-{bas})/0.4),3)" if kayarak else str(x)
            g = ":shadowcolor=black@0.7:shadowx=0:shadowy=4" if golge else ""
            return (f"drawtext=fontfile={font}.ttf:textfile={ad}:fontsize={boyut}:fontcolor={renk}"
                    f":x='{kay}':y={y}:line_spacing={satir_arasi}{g}"
                    f":enable='between(t,{bas},{bit})':alpha='{alfa}'")

        def kutu(x, y, w, h, renk, bas, bit):
            return f"drawbox=x={x}:y={y}:w={w}:h={h}:color={renk}:t=fill:enable='between(t,{bas},{bit})'"

        # Kayarak giren renkli kutular (overlay ile, zamana bağlı konum)
        hareketli = []

        def kayan_kutu(x, y, w, h, renk, bas, bit, yon="sol"):
            bas_x = -w if yon == "sol" else GEN
            ifade = f"{bas_x}+({x}-({bas_x}))*min(1,max(0,(t-{bas})/0.35))"
            hareketli.append((f"color=c={renk}:s={w}x{h}:r=30:d={sure}", ifade, y, bas, bit))

        f = []
        # Tek üst şerit (her bölümde): yarı saydam koyu bant, solda logo, sağda bölüm bilgisi.
        sy, sh = SERIT_UST_Y, SERIT_UST_H
        f.append(f"drawbox=x=60:y={sy}:w=960:h={sh}:color={K}@0.75:t=fill")
        f.append(f"drawbox=x=60:y={sy}:w=10:h={sh}:color={V}:t=fill")
        f.append(yazi("SabaHaber", "kalin", 46, MUREKKEP, 94, sy + 24, 0, sure, kayarak=False, golge=False))

        def serit_bilgi(metin, renk, bas, bit):
            # sağa yaslı, şeridin içinde
            return yazi(metin, "kalin", 32, renk, "(1000-tw)", sy + 31, bas, bit, kayarak=False, golge=False)

        kareler = []

        # Giriş: başlık verilmez; sayı, merak cümlesi ve konu etiketleri
        bas, bit = 0.0, GIRIS_SURE - GECIS
        f.append(serit_bilgi(etiket, I2, 0, bit))
        kayan_kutu(60, 480, len(f"BUGÜN {n} HABER") * 27 + 50, 72, V, 0.05, bit)
        f.append(yazi(f"BUGÜN {n} HABER", "kalin", 40, MUREKKEP, 84, 494, 0.15, bit, golge=False))
        k_satir = satirla(kanca, 17)
        f.append(yazi("\n".join(k_satir), "kalin", 92, MUREKKEP, 60, 610, 0.25, bit, 10))
        y = 610 + len(k_satir) * 112 + 50
        x = 60
        for i, kat in enumerate(dict.fromkeys(buyuk(h["kategori"]) for h in haberler)):
            w = int(len(kat) * 24 + 50)
            if x + w > 1020:
                x, y = 60, y + 80
            kb = 0.5 + i * 0.15
            f.append(kutu(x, y, w, 60, f"{I2}@0.95", kb, bit))
            f.append(yazi(kat, "kalin", 34, "0x111111", x + 25, y + 12, kb, bit, kayarak=False, golge=False))
            x += w + 20
        kareler.append(("kare-giris.png", bit - 0.3))

        # Haberler: en fazla 6 parça (görsel, üst şerit, başlık, tek cümle, alt satır, piyasa şeridi)
        for i, h in enumerate(haberler):
            bas = baslar[i + 1] + GECIS
            bit = baslar[i + 1] + HABER_SURE - GECIS
            f.append(serit_bilgi(f"{i + 1}/{n}  ·  {buyuk(h['kategori'])}", I2, bas, bit))
            bas_satir = satirla(h["baslik"], BASLIK_GEN)
            y = 560
            f.append(yazi("\n".join(bas_satir), "kalin", BASLIK_PUNTO, MUREKKEP, 60, y, bas + 0.1, bit, BASLIK_ARA))
            y += len(bas_satir) * (BASLIK_PUNTO + BASLIK_ARA + 14) + 40
            # Tek cümle; kaynak satırına taşarsa yazı küçülür.
            alt = "Kaynak: " + ", ".join(h["kaynaklar"])
            if h.get("foto_atif"):  # atıf isteyen serbest lisanslı fotoğraf (CC BY / CC BY-SA); tam hali açıklamada
                alt += "  ·  " + h["foto_atif"].split(" (")[0]
            elif arka_planlar(h, cikti):
                alt += "  ·  Temsili görüntü"
            alt_satir = satirla(alt, ALT_GEN)[:2]
            alt_y = KAYNAK_Y + 30 - len(alt_satir) * (ALT_PUNTO + 8)
            for punto in (DETAY_PUNTO, 46, 42):
                d_satir = satirla(h["detaylar"][0], int(DETAY_GEN * DETAY_PUNTO / punto))
                if y + len(d_satir) * (punto + DETAY_ARA + 10) <= alt_y - 20:
                    break
            else:
                hata(f"{i + 1}. haberin başlığı ve cümlesi ekrana sığmıyor (kaynak satırına taşıyor). "
                     "Başlığı ya da cümleyi kısaltıp tekrar dene.")
            f.append(yazi("\n".join(d_satir), "normal", punto, MUREKKEP, 60, y, bas + 0.5, bit, DETAY_ARA))
            f.append(yazi("\n".join(alt_satir), "normal", ALT_PUNTO, GRI, 60, alt_y, bas + 0.6, bit, 8,
                          kayarak=False))
            kareler.append((f"kare-{i + 1}.png", bit - 0.3))

        # Son kart: renkli hareketli zemin (şerit, takip et, hesap adı, saatler, piyasa şeridi)
        bas = baslar[-1] + GECIS
        bit = sure
        f.append(serit_bilgi(etiket, I2, bas, bit))
        f.append(yazi("Takip et", "kalin", 120, MUREKKEP, 60, 640, bas + 0.1, bit))
        kayan_kutu(60, 810, 640, 96, V, bas + 0.2, bit)
        f.append(yazi("@sabahabertr", "kalin", 72, MUREKKEP, 84, 820, bas + 0.3, bit, golge=False))
        f.append(yazi("12:30  ·  18:00  ·  21:30", "kalin", 44, I2, 60, 960, bas + 0.4, bit))
        kareler.append(("kare-son.png", sure - 0.3))

        # Arka planlar: giriş ve son hareketli degrade, haberlerde konuyla ilgili görüntüler
        girdiler, parcalar = [], []

        def degrade(d, karart):
            c = [tema["z0"], tema["z1"], tema["z2"]]
            r.shuffle(c)
            return (f"gradients=s={GEN}x{YUK}:r=30:d={d}:c0={c[0]}:c1={c[1]}:c2={c[2]}:n=3"
                    f":speed=0.012:seed={r.randrange(1 << 30)},format=yuv420p,setsar=1,"
                    f"drawbox=x=0:y=0:w=iw:h=ih:color=black@{karart}:t=fill")

        parcalar.append(degrade(GIRIS_SURE, 0.1))
        for h in haberler:
            klipler = arka_planlar(h, cikti)
            if not klipler:
                parcalar.append(degrade(HABER_SURE, 0.45))
                continue
            parca_sure = HABER_SURE / len(klipler)
            alt = []
            for k, yol in enumerate(klipler):
                no = 1 + len(girdiler) // 4  # 0. girdi müzik; her görüntü 4 argüman ekler
                if foto_mu(yol):  # telifsiz fotoğraf (foto_bul.py): durağan kare, kaydırma efektiyle hareketlenir
                    girdiler += ["-loop", "1", "-i", yol]
                else:
                    girdiler += ["-stream_loop", "-1", "-i", yol]
                yon = r.choice(["sol", "sag", "yukari"])
                if yon == "yukari":
                    hareket = (f"scale=w='{GEN}*1.12':h='{YUK}*1.12':eval=init,"
                               f"crop={GEN}:{YUK}:x='(iw-{GEN})/2':y='(ih-{YUK})*(1-t/{parca_sure})'")
                else:
                    xi = f"(iw-{GEN})*t/{parca_sure}" if yon == "sol" else f"(iw-{GEN})*(1-t/{parca_sure})"
                    hareket = (f"scale=w='{GEN}*1.12':h='{YUK}*1.12':eval=init,"
                               f"crop={GEN}:{YUK}:x='{xi}':y='(ih-{YUK})/2'")
                alt.append(f"[{no}:v]trim=0:{parca_sure},setpts=PTS-STARTPTS,fps=30,"
                           f"scale={GEN}:{YUK}:force_original_aspect_ratio=increase,crop={GEN}:{YUK},"
                           f"{hareket},eq=saturation=1.15:contrast=1.05,setsar=1,format=yuv420p")
            if len(alt) == 1:
                parcalar.append(("tek", alt[0]))
            else:
                parcalar.append(("cok", alt))
        parcalar.append(degrade(SON_SURE, 0.1))

        filtreler = []
        for i, p in enumerate(parcalar):
            if isinstance(p, str):
                filtreler.append(f"{p}[p{i}]")
            elif p[0] == "tek":
                filtreler.append(f"{p[1]},drawbox=x=0:y=0:w=iw:h=ih:color=black@0.5:t=fill,"
                                 f"colorbalance=rs=0.08:gs=0.02:bs=-0.06[p{i}]")
            else:
                for k, a in enumerate(p[1]):
                    filtreler.append(f"{a}[p{i}k{k}]")
                filtreler.append(f"[p{i}k0][p{i}k1]xfade=transition=fade:duration=0.3:offset={HABER_SURE / 2 - 0.3},"
                                 f"tpad=stop_mode=clone:stop_duration=0.3,trim=0:{HABER_SURE},"
                                 f"drawbox=x=0:y=0:w=iw:h=ih:color=black@0.5:t=fill,"
                                 f"colorbalance=rs=0.08:gs=0.02:bs=-0.06[p{i}]")
        onceki = "p0"
        uzunluk = sureler[0]
        for i in range(1, len(parcalar)):
            gecis = r.choice(GECISLER)
            filtreler.append(f"[{onceki}][p{i}]xfade=transition={gecis}:duration={GECIS}"
                             f":offset={uzunluk - GECIS:.3f}[x{i}]")
            onceki = f"x{i}"
            uzunluk += sureler[i] - GECIS

        # Hareketli kutular, sonra yazılar
        akim = onceki
        for j, (kaynak, ifade, yk, kb, kbit) in enumerate(hareketli):
            filtreler.append(f"{kaynak}[h{j}]")
            filtreler.append(f"[{akim}][h{j}]overlay=x='{ifade}':y={yk}:enable='between(t,{kb},{kbit})'[o{j}]")
            akim = f"o{j}"
        filtreler.append(f"[{akim}]" + ",".join(f) + "[z0]")

        serit_w = 960 - SERIT_ETIKET_W
        if piyasa:
            filtreler.append(f"color=c={K}:s={serit_w}x{SERIT_H}:r=30:d={sure},"
                             f"drawtext=fontfile=kalin.ttf:textfile=piyasa.txt:expansion=none:fontsize=32"
                             f":fontcolor={MUREKKEP}:x='-mod(t*110,tw/2)':y=(h-th)/2[serit]")
            filtreler.append(f"[z0]drawbox=x=60:y={SERIT_Y}:w={SERIT_ETIKET_W}:h={SERIT_H}:color={V}:t=fill,"
                             + yazi("PİYASA", "kalin", 32, MUREKKEP, 82, SERIT_Y + 13, 0, sure, kayarak=False, golge=False)
                             + "[z1]")
            filtreler.append(f"[z1][serit]overlay=x={60 + SERIT_ETIKET_W}:y={SERIT_Y}[z]")
        else:
            filtreler.append("[z0]null[z]")
        filtreler.append(f"color=c=0xFFFFFF@0.25:s=960x6:r=30:d={sure},format=rgba[iz]")
        filtreler.append(f"color=c={V}:s=960x6:r=30:d={sure}[bar]")
        filtreler.append(f"[iz][bar]overlay=x='-960+960*t/{sure}':y=0[cubuk]")
        filtreler.append(f"[z][cubuk]overlay=x=60:y=1494:shortest=1[v]")
        filtreler.append(f"[0:a]volume=0.8,aformat=channel_layouts=stereo[m]")
        filtre = ";".join(filtreler)

        video = os.path.join(cikti, "video.mp4")
        komut = ["ffmpeg", "-y", "-loglevel", "error", "-i", muzik, *girdiler,
                 "-filter_complex", filtre, "-map", "[v]", "-map", "[m]", "-t", f"{sure:.3f}",
                 "-c:v", "libx264", "-pix_fmt", "yuv420p", "-profile:v", "high", "-crf", "20",
                 "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", video]
        sonuc = subprocess.run(komut, cwd=is_klasoru, capture_output=True, text=True, errors="replace")
        if sonuc.returncode != 0:
            hata("ffmpeg video üretemedi:\n" + sonuc.stderr[-1500:])

        for ad, zaman in kareler:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{zaman:.2f}", "-i", video,
                            "-frames:v", "1", os.path.join(cikti, ad)], check=True)

        kapak_yap(cikti, is_klasoru, video, b, tema, etiket, baslar)
    finally:
        shutil.rmtree(is_klasoru, ignore_errors=True)

    print(f"Video hazır: {video} ({sure:.1f} sn, tema: {tema['ad']}, müzik: {muzik_bilgi})")
    print("Kontrol kareleri: " + ", ".join(ad for ad, _ in kareler) + ", kapak.jpg")


def kapak_yap(cikti, is_klasoru, video, b, tema, etiket, baslar):
    """Görselli ve açıklamalı kapak: ilk haberin görüntüsü üstünde bülten adı, ilk başlık ve diğer konular."""
    haberler = b["haberler"]
    ilk = haberler[0]
    zemin = os.path.join(is_klasoru, "kapak-zemin.png")
    # İlk haberin ortasından bir kare (yazısız olsun diye ham görüntüden ya da degradeden)
    klipler = arka_planlar(ilk, cikti)
    if klipler:
        bas = [] if foto_mu(klipler[0]) else ["-ss", "1.5"]
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *bas, "-i", klipler[0], "-frames:v", "1",
                        "-vf", f"scale={GEN}:{YUK}:force_original_aspect_ratio=increase,crop={GEN}:{YUK},"
                               f"eq=saturation=1.2:contrast=1.05", zemin], check=True)
    else:
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                        f"gradients=s={GEN}x{YUK}:c0={tema['z0']}:c1={tema['z1']}:c2={tema['z2']}:n=3:seed=7:d=1",
                        "-frames:v", "1", zemin], check=True)

    def dosya(ad, metin):
        with open(os.path.join(is_klasoru, ad), "w", encoding="utf-8") as fh:
            fh.write(metin)
        return ad

    # Sade kapak (Atahan'ın kuralı): görsel, tek üst şerit (logo + bülten adı/tarih), büyük başlık,
    # görsel varsa küçük "Temsili görüntü" ya da fotoğraf atfı.
    V, I2, K = tema["vurgu"], tema["ikinci"], tema["koyu"]
    satirlar = satirla(ilk["baslik"], 16)
    y_baslik = 900 - len(satirlar) * 66
    s = []
    s.append("drawbox=x=0:y=0:w=iw:h=ih:color=black@0.35:t=fill")
    s.append(f"drawbox=x=0:y={y_baslik - 70}:w=iw:h={len(satirlar) * 133 + 120}:color=black@0.45:t=fill")
    s.append(f"drawbox=x=60:y={SERIT_UST_Y}:w=960:h={SERIT_UST_H}:color={K}@0.8:t=fill")
    s.append(f"drawbox=x=60:y={SERIT_UST_Y}:w=10:h={SERIT_UST_H}:color={V}:t=fill")
    s.append(f"drawtext=fontfile=kalin.ttf:textfile={dosya('k1.txt', 'SabaHaber')}:fontsize=46:fontcolor=white"
             f":x=94:y={SERIT_UST_Y + 24}")
    s.append(f"drawtext=fontfile=kalin.ttf:textfile={dosya('k2.txt', etiket)}:fontsize=32:fontcolor={I2}"
             f":x=1000-tw:y={SERIT_UST_Y + 31}")
    s.append(f"drawtext=fontfile=kalin.ttf:textfile={dosya('k3.txt', chr(10).join(satirlar))}:fontsize=104"
             f":fontcolor=white:x=60:y={y_baslik}:line_spacing=16:shadowcolor=black@0.8:shadowy=5")
    if klipler and ilk.get("foto_atif"):
        s.append(f"drawtext=fontfile=normal.ttf:textfile={dosya('k5.txt', ilk['foto_atif'].split(' (')[0])}"
                 f":fontsize=24:fontcolor=0xE4E6EB:x=60:y=1440")
    elif klipler:
        s.append(f"drawtext=fontfile=normal.ttf:textfile={dosya('k5.txt', 'Temsili görüntü')}:fontsize=28"
                 f":fontcolor=0xE4E6EB:x=60:y=1440")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", zemin, "-vf", ",".join(s),
                    "-frames:v", "1", "-q:v", "2", os.path.join(cikti, "kapak.jpg")], cwd=is_klasoru, check=True)


if __name__ == "__main__":
    main()
