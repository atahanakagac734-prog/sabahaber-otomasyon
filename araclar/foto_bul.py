#!/usr/bin/env python3
"""
foto_bul.py - Haber için telif riski olmayan, ücretsiz bir fotoğraf bulup indirir. Kredi harcamaz.

Kaynaklar (hepsi ücretsiz):
  commons   Wikimedia Commons: kişi fotoğrafları için. Sadece serbest lisanslar (CC0, kamu malı, CC BY, CC BY-SA).
            Anahtar gerekmez. CC BY ve CC BY-SA fotoğraflarda fotoğrafçının adı ve lisans açıklamaya yazılmalı.
  openverse Openverse (WordPress'in açık lisanslı görsel arama motoru, Flickr dahil): ticari kullanıma açık
            CC lisansları. Anahtar gerekmez. Atıf gerekir.
  pixabay   Pixabay: konu fotoğrafları (stadyum, yağmur, şehir...). PIXABAY_API_KEY ile (zaten var). Atıf gerekmez.
  pexels    Pexels: konu fotoğrafları. İsteğe bağlı, PEXELS_API_KEY varsa kullanılır. Atıf gerekmez.

Kullanım (depo klasöründe):
  Kişi fotoğrafı (isim tam eşleşmeli, yanlış kişinin fotoğrafı gelmesin diye):
    python3 araclar/foto_bul.py --kisi "Abdullah Kiğılı" elle-haber/2026-12-14-kigili/foto.jpg
  Konu fotoğrafı (İngilizce arama daha iyi sonuç verir):
    python3 araclar/foto_bul.py "football stadium night" videolar/otomatik/2026-12-14-aksam/arka-1a.jpg
  Tek bir kaynağı zorlamak için: --kaynak commons|openverse|pixabay|pexels

Çıktı:
  <cikti>.jpg              en fazla 1600 px genişlikte JPEG
  <cikti>.json             kaynak, yazar, lisans, sayfa adresi ve hazır atıf satırı ("atif")
  kaynakca.txt             aynı klasöre bir satır eklenir
Bulamazsa çıkış kodu 2 olur ve hiçbir dosya yazılmaz: o zaman kodla üretilen tasarım kart kullanılır.

Kurallar: haber sitelerinin, TV'lerin, ajansların fotoğrafları bu araçla gelmez ve elle de kullanılmaz.
Konu aramalarında kaza, şiddet, silah ve çocuk içeren görseller elenir.
"""
import argparse
import html
import io
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

KLASOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_DOSYASI = os.path.join(KLASOR, ".env.local")
# Wikimedia sadece standart küçük boyutlara izin verir (https://w.wiki/GHai); 1280 onlardan biri.
# Wikimedia, kim olduğunu söyleyen bir User-Agent ister (kişisel bilgi içermez).
UA = "SabaHaberFotoBul/1.0 (https://github.com/atahanakagac734-prog/sabahaber-otomasyon) python-urllib"
EN_AZ_GENISLIK = 600

# Konu fotoğraflarında elenecek etiketler (haberi yanlış anlatmasın, kural dışı içerik gelmesin)
YASAK_ETIKETLER = {"child", "children", "kid", "kids", "baby", "boy", "girl", "toddler", "blood", "accident",
                   "crash", "gun", "weapon", "rifle", "war", "soldier", "corpse", "dead", "injury", "violence",
                   "fire victim", "police arrest", "nude", "sexy", "logo", "trademark"}


# Haber kuruluşlarının, TV'lerin ve ajansların görüntüleri (Commons'ta serbest lisanslı olsalar bile) ve
# ekran görüntüleri kullanılmaz (CLAUDE.md: başka kanalların görüntüsü kullanılmaz).
YASAK_KAYNAKLAR = {"youtube", "bein", "bein sports", "trt", "ntv", "cnn", "cnn turk", "haberturk", "show tv",
                   "atv", "kanal d", "star tv", "fox", "tv8", "a haber", "anadolu ajansi", "anadolu agency", "aa",
                   "dha", "iha", "reuters", "afp", "ap photo", "getty", "screenshot", "screen capture",
                   "screencap", "ekran goruntusu", "video frame", "still from"}


def haber_kurulusu(*metinler):
    s = " " + sade(" ".join(metinler)) + " "
    return any(f" {y} " in s for y in YASAK_KAYNAKLAR)


class Bulunamadi(Exception):
    pass


def env(ad):
    if os.environ.get(ad):
        return os.environ[ad]
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8-sig") as f:
            for satir in f:
                if satir.strip().startswith(ad + "="):
                    return satir.split("=", 1)[1].strip().strip('"').strip("'") or None
    return None


def getir(url, basliklar=None, ikili=False, deneme=3):
    """Hız sınırına (429) takılırsa bekleyip yeniden dener."""
    for i in range(deneme):
        req = urllib.request.Request(url, headers={"User-Agent": UA, **(basliklar or {})})
        try:
            with urllib.request.urlopen(req, timeout=40) as y:
                veri = y.read()
                return veri if ikili else json.loads(veri.decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and i < deneme - 1:
                bekle = e.headers.get("Retry-After")
                bekle = min(int(bekle), 30) if bekle and bekle.isdigit() else 8 * (i + 1)
                print(f"  ({alan(url)} yoğun, {bekle} sn bekleniyor)")
                time.sleep(bekle)
                continue
            raise
    raise Bulunamadi("istek tekrar tekrar reddedildi")


def alan(url):
    return urllib.parse.urlparse(url).netloc


def sade(metin):
    """Karşılaştırma için: küçük harf, Türkçe/aksanlı harfler sadeleşmiş, sadece harf ve rakam."""
    metin = (metin or "").replace("ı", "i").replace("İ", "i")
    metin = unicodedata.normalize("NFKD", metin)
    metin = "".join(c for c in metin if not unicodedata.combining(c)).lower()
    return re.sub(r"[^a-z0-9]+", " ", metin).strip()


def isim_uyar(isim, *metinler):
    """İsmin bütün kelimeleri, metinlerin birinde tam kelime olarak geçmeli."""
    kelimeler = sade(isim).split()
    for m in metinler:
        s = " " + sade(m) + " "
        if kelimeler and all(f" {k} " in s for k in kelimeler):
            return True
    return False


def yasakli(*metinler):
    s = " " + sade(" ".join(metinler)) + " "
    return any(f" {y} " in s for y in YASAK_ETIKETLER)


def temizle_html(metin):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", metin or ""))).strip()


# Commons'ta kabul edilen lisanslar: kamu malı, CC0, CC BY, CC BY-SA. NC (ticari olmayan) ve ND (değiştirme yok) asla.
SERBEST = re.compile(r"^(cc0|public domain|pd\b|pdm|no restrictions|cc by(-sa)? [0-9.]+|cc-by(-sa)?-[0-9.]+)", re.I)


def lisans_serbest(kisa):
    k = (kisa or "").strip()
    if not k or re.search(r"\bnc\b|\bnd\b|non-?commercial|no ?deriv|fair use", k, re.I):
        return False
    return bool(SERBEST.match(k))


def commons_sorgu(parametreler):
    """Commons API; arama motoru 'çok yoğun' derse biraz bekleyip yeniden dener."""
    adres = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode({
        "action": "query", "format": "json", "prop": "imageinfo|categories", "cllimit": "max",
        "iiprop": "url|size|extmetadata|mime", "iiurlwidth": 1280, **parametreler})
    for i in range(3):
        d = getir(adres)
        if "error" not in d:
            return sorted((d.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
        print(f"  (Commons: {d['error'].get('code')}, bekleniyor)")
        time.sleep(10 * (i + 1))
    raise Bulunamadi("Commons şu an yanıt vermiyor")


def commons(arama, kisi):
    sayfalar = []
    if kisi:
        # Önce en yaygın dosya adları (arama motoruna gerek kalmadan): "File:Ad Soyad.jpg"
        adlar = [f"File:{arama}.{u}" for u in ("jpg", "JPG", "jpeg", "png")]
        sayfalar = [p for p in commons_sorgu({"titles": "|".join(adlar)}) if p.get("imageinfo")]
    if not sayfalar:
        sorgu = f'"{arama}"' if kisi else arama
        sayfalar = commons_sorgu({"generator": "search", "gsrsearch": f"filetype:bitmap {sorgu}",
                                  "gsrnamespace": 6, "gsrlimit": 20})
    for p in sayfalar:
        ii = (p.get("imageinfo") or [{}])[0]
        md = ii.get("extmetadata") or {}
        deger = lambda k: temizle_html((md.get(k) or {}).get("value", ""))
        lisans = deger("LicenseShortName")
        if ii.get("mime") not in ("image/jpeg", "image/png") or not lisans_serbest(lisans):
            continue
        if ii.get("width", 0) < EN_AZ_GENISLIK:
            continue
        baslik = p.get("title", "")
        kategoriler = " ".join(c.get("title", "") for c in p.get("categories", []))
        aciklama = deger("ImageDescription") + " " + deger("ObjectName")
        yazar = deger("Artist") or deger("Credit") or "bilinmiyor"
        # Kişi aramasında isim dosya adında geçmeli (açıklamada/kategoride geçmesi yetmez: yanlış kişi riski).
        if kisi and not isim_uyar(arama, baslik, deger("ObjectName")):
            continue
        if haber_kurulusu(yazar, deger("Credit"), baslik, kategoriler):
            continue
        if not kisi and yasakli(baslik, aciklama, kategoriler):
            continue
        return {"kaynak": "Wikimedia Commons", "url": ii.get("thumburl") or ii["url"],
                "sayfa": ii.get("descriptionurl", ""), "baslik": baslik, "yazar": yazar[:80],
                "lisans": lisans, "lisans_url": deger("LicenseUrl"),
                "atif_gerekli": not re.match(r"^(cc0|public domain|pd|pdm|no restrictions)", lisans, re.I)}
    raise Bulunamadi("Commons'ta uygun lisanslı fotoğraf yok")


def openverse(arama, kisi):
    adres = "https://api.openverse.org/v1/images/?" + urllib.parse.urlencode({
        "q": arama, "license_type": "commercial,modification", "page_size": 20, "mature": "false",
        "excluded_source": "wikimedia"})  # Commons ayrı aranıyor
    for s in getir(adres).get("results", []):
        lisans = (s.get("license") or "").lower()
        if lisans not in ("by", "by-sa", "cc0", "pdm") or (s.get("width") or 0) < EN_AZ_GENISLIK:
            continue
        etiketler = " ".join(t.get("name", "") for t in s.get("tags") or [])
        if kisi and not isim_uyar(arama, s.get("title", "")):
            continue
        if haber_kurulusu(s.get("creator") or "", s.get("title", ""), etiketler):
            continue
        if not kisi and yasakli(s.get("title", ""), etiketler):
            continue
        ad = {"by": "CC BY", "by-sa": "CC BY-SA", "cc0": "CC0", "pdm": "Kamu malı"}[lisans]
        if s.get("license_version") and lisans in ("by", "by-sa"):
            ad += " " + s["license_version"]
        return {"kaynak": f"Openverse / {s.get('source', '?').capitalize()}", "url": s["url"],
                "sayfa": s.get("foreign_landing_url", ""), "baslik": s.get("title", ""),
                "yazar": (s.get("creator") or "bilinmiyor")[:80], "lisans": ad,
                "lisans_url": s.get("license_url", ""), "atif_gerekli": lisans in ("by", "by-sa")}
    raise Bulunamadi("Openverse'te uygun fotoğraf yok")


def pixabay(arama, kisi):
    anahtar = env("PIXABAY_API_KEY")
    if kisi or not anahtar:
        raise Bulunamadi("Pixabay kişi aramasında kullanılmaz ya da anahtar yok")
    adres = "https://pixabay.com/api/?" + urllib.parse.urlencode({
        "key": anahtar, "q": arama[:100], "image_type": "photo", "safesearch": "true",
        "per_page": 30, "order": "popular", "min_width": 1080})
    for h in getir(adres).get("hits", []):
        if yasakli(h.get("tags", "")):
            continue
        return {"kaynak": "Pixabay", "url": h.get("largeImageURL") or h["webformatURL"],
                "sayfa": h.get("pageURL", ""), "baslik": h.get("tags", ""), "yazar": h.get("user", "?"),
                "lisans": "Pixabay Lisansı", "lisans_url": "https://pixabay.com/service/license-summary/",
                "atif_gerekli": False}
    raise Bulunamadi("Pixabay'de uygun fotoğraf yok")


def pexels(arama, kisi):
    anahtar = env("PEXELS_API_KEY")
    if kisi or not anahtar:
        raise Bulunamadi("Pexels kişi aramasında kullanılmaz ya da PEXELS_API_KEY yok")
    adres = "https://api.pexels.com/v1/search?" + urllib.parse.urlencode({"query": arama, "per_page": 20})
    for f in getir(adres, {"Authorization": anahtar}).get("photos", []):
        if yasakli(f.get("alt", "")):
            continue
        return {"kaynak": "Pexels", "url": f["src"].get("large2x") or f["src"]["original"],
                "sayfa": f.get("url", ""), "baslik": f.get("alt", ""), "yazar": f.get("photographer", "?"),
                "lisans": "Pexels Lisansı", "lisans_url": "https://www.pexels.com/license/", "atif_gerekli": False}
    raise Bulunamadi("Pexels'te uygun fotoğraf yok")


KAYNAKLAR = {"commons": commons, "openverse": openverse, "pixabay": pixabay, "pexels": pexels}


def atif_satiri(b):
    if not b["atif_gerekli"]:
        return f"Fotoğraf: {b['kaynak']} ({b['yazar']})" + ("" if b.get("kisi") else ", temsili")
    return f"Fotoğraf: {b['yazar']} / {b['kaynak']}, {b['lisans']} (kırpıldı, üstüne yazı eklendi)"


def main():
    p = argparse.ArgumentParser(description="Telifsiz haber fotoğrafı bulur.")
    p.add_argument("arama")
    p.add_argument("cikti")
    p.add_argument("--kisi", action="store_true", help="kişi fotoğrafı: Commons ve Openverse, isim tam eşleşmeli")
    p.add_argument("--kaynak", choices=list(KAYNAKLAR))
    a = p.parse_args()
    if not a.cikti.lower().endswith((".jpg", ".jpeg")):
        print("HATA: Çıktı .jpg olmalı.")
        sys.exit(1)

    if a.kaynak:
        sira = [a.kaynak]
    elif a.kisi:
        sira = ["commons", "openverse"]
    else:
        sira = ["pixabay", "pexels", "openverse", "commons"]

    from PIL import Image
    bulunan = None
    for ad in sira:
        try:
            aday = KAYNAKLAR[ad](a.arama, a.kisi)
            resim = Image.open(io.BytesIO(getir(aday["url"], ikili=True))).convert("RGB")
            bulunan = aday
            break
        except Bulunamadi as e:
            print(f"  {ad}: {e}")
        except (urllib.error.URLError, TimeoutError, ValueError, KeyError, OSError) as e:
            print(f"  {ad}: erişilemedi ({type(e).__name__})")
    if not bulunan:
        print(f"BULUNAMADI: '{a.arama}' için serbest lisanslı fotoğraf yok. Kodla üretilen tasarım kart kullan.")
        sys.exit(2)

    if resim.width > 1600:
        resim = resim.resize((1600, round(resim.height * 1600 / resim.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(os.path.abspath(a.cikti)), exist_ok=True)
    resim.save(a.cikti, "JPEG", quality=90)

    bulunan["kisi"] = a.kisi
    bulunan["atif"] = atif_satiri(bulunan)
    bulunan["arama"] = a.arama
    bulunan["boyut"] = f"{resim.width}x{resim.height}"
    with open(os.path.splitext(a.cikti)[0] + ".json", "w", encoding="utf-8") as f:
        json.dump(bulunan, f, ensure_ascii=False, indent=2)
    with open(os.path.join(os.path.dirname(os.path.abspath(a.cikti)), "kaynakca.txt"), "a", encoding="utf-8") as f:
        f.write(f"{os.path.basename(a.cikti)}: {bulunan['kaynak']}, {bulunan['yazar']}, {bulunan['lisans']}, "
                f"{bulunan['sayfa']}\n")
    print(f"İndirildi: {a.cikti} ({bulunan['boyut']}) - {bulunan['sayfa']}")
    print(f"ATIF: {bulunan['atif']}")


if __name__ == "__main__":
    main()
