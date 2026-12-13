#!/usr/bin/env python3
"""
gorsel_bul.py - Pixabay'den konuya uygun, ücretsiz ve ticari kullanıma açık bir arka plan videosu indirir.

Pixabay lisansı: ücretsiz, ticari kullanım serbest, isim vermek zorunlu değil (yine de kaynakca.txt'ye yazılır).
Haber kanallarının kendi görüntüleri KULLANILMAZ; bu araç sadece konuyu genel olarak anlatan temsili
görüntü (stadyum, yağmur, şehir, kar...) bulur.

Kullanım (depo klasöründe):
  python3 araclar/gorsel_bul.py "football stadium" videolar/otomatik/2026-12-14-aksam/arka-1.mp4

Arama İngilizce yapılırsa daha iyi sonuç verir. Anahtar PIXABAY_API_KEY ortam değişkeninden
(ya da .env.local dosyasından) okunur.
"""
import json
import os
import sys
import urllib.parse
import urllib.request

KLASOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_DOSYASI = os.path.join(KLASOR, ".env.local")


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def anahtar_oku():
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8-sig") as f:
            for satir in f:
                if satir.strip().startswith("PIXABAY_API_KEY="):
                    return satir.split("=", 1)[1].strip().strip('"').strip("'")
    if os.environ.get("PIXABAY_API_KEY"):
        return os.environ["PIXABAY_API_KEY"]
    hata("PIXABAY_API_KEY bulunamadı.")


def main():
    if len(sys.argv) != 3:
        hata('Kullanım: python3 araclar/gorsel_bul.py "arama" <cikti.mp4>')
    arama, cikti = sys.argv[1], sys.argv[2]
    if not cikti.lower().endswith(".mp4"):
        hata("Çıktı .mp4 olmalı.")
    adres = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode(
        {"key": anahtar_oku(), "q": arama[:100], "per_page": 20, "safesearch": "true", "order": "popular"})
    req = urllib.request.Request(adres, headers={"User-Agent": "sabahaber-reel"})
    try:
        with urllib.request.urlopen(req, timeout=30) as yanit:
            veri = json.loads(yanit.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        hata(f"Pixabay hatası ({e.code}).")

    secilen = None
    for v in veri.get("hits", []):
        if v.get("duration", 0) < 6:
            continue
        for boyut in ("large", "medium"):
            d = (v.get("videos") or {}).get(boyut) or {}
            if d.get("url") and min(d.get("width", 0), d.get("height", 0)) >= 720 and d.get("size", 0) < 60_000_000:
                secilen = (v, d)
                break
        if secilen:
            break
    if not secilen:
        hata(f"'{arama}' için uygun video bulunamadı. Başka bir arama dene ya da arka planı boş bırak.")

    v, d = secilen
    os.makedirs(os.path.dirname(os.path.abspath(cikti)), exist_ok=True)
    req = urllib.request.Request(d["url"], headers={"User-Agent": "sabahaber-reel"})
    with urllib.request.urlopen(req, timeout=180) as yanit, open(cikti, "wb") as f:
        f.write(yanit.read())

    kaynakca = os.path.join(os.path.dirname(os.path.abspath(cikti)), "kaynakca.txt")
    with open(kaynakca, "a", encoding="utf-8") as f:
        f.write(f"{os.path.basename(cikti)}: Pixabay, {v.get('user', '?')}, {v.get('pageURL', '')}\n")
    print(f"İndirildi: {cikti} ({d['width']}x{d['height']}, {v.get('duration')} sn) - {v.get('pageURL', '')}")


if __name__ == "__main__":
    main()
