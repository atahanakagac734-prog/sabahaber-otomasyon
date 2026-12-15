#!/usr/bin/env python3
"""
kaynak_test.py - araclar/guvenilir-kaynaklar.md içindeki adreslerin erişilebilir olup olmadığını dener.
Sadece okur (GET), hiçbir şey paylaşmaz. Sadece standart Python kütüphanesi kullanır.

Kullanım (depo klasöründe):  python3 araclar/kaynak_test.py
Adresler, dosyada ters tırnak içindeki https:// bağlantılarıdır. RSS gibi görünenlerde haber öğesi sayılır.
"""
import os
import re
import sys
import urllib.request

DOSYA = os.path.join(os.path.dirname(os.path.abspath(__file__)), "guvenilir-kaynaklar.md")
RSS_IZI = ("rss", ".xml", "feed", ".atom")
RSS_DEGIL = ("tcmb.gov.tr/kurlar",)  # düz XML (kur tablosu), haber akışı değil


def dene(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (RSS okuyucu)"})
    try:
        with urllib.request.urlopen(req, timeout=20) as y:
            veri = y.read(3_000_000)
            kod = y.status
    except Exception as e:
        kod = getattr(e, "code", None) or type(e).__name__
        return f"HATA {kod}"
    if any(iz in url.lower() for iz in RSS_IZI) and not any(d in url.lower() for d in RSS_DEGIL):
        sayi = len(re.findall(rb"<(?:item|entry)\b", veri, flags=re.I))
        return f"{kod}, {sayi} öğe" if sayi else f"{kod}, öğe yok (RSS değil?)"
    return str(kod)


def main():
    with open(DOSYA, encoding="utf-8") as f:
        metin = f.read()
    adresler = list(dict.fromkeys(re.findall(r"`(https?://[^`\s]+)`", metin)))
    kotu = 0
    for url in adresler:
        sonuc = dene(url)
        if sonuc.startswith("HATA") or "öğe yok" in sonuc:
            kotu += 1
        print(f"{sonuc:28} {url}")
    print(f"\n{len(adresler)} adres denendi, {kotu} sorunlu. Bilinen engel: bulut ortamından trtspor.com.tr 403 veriyor (dosyada yazılı).")
    sys.exit(0)


if __name__ == "__main__":
    main()
