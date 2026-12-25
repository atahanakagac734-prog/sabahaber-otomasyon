#!/usr/bin/env python3
"""
haber_topla.py - Güvenilir haber kaynaklarının RSS akışlarından son haberleri toplar
ve aynı olayı anlatan haberleri gruplar. Sadece standart Python kütüphanesi kullanır.

Kullanım (reel-studio klasöründe):
  python3 araclar/haber_topla.py                 (son 12 saat)
  python3 araclar/haber_topla.py --saat 6

Çıktı iki bölümdür:
  1. En az --en-az farklı kaynakta geçen olaylar, kaynak sayısına göre sıralı.
  2. Sadece tek kaynakta geçen ama o kaynak TEK_KAYNAK_YETERLI listesinde olan haberler
     (AA, TRT Haber, BBC Türkçe, DW Türkçe). Bunlar için ikinci kaynak aranmaz (14 Aralık 2026).
Her olay için başlıklar ve bağlantılar yazılır; doğrulama için bağlantılar ayrıca okunmalıdır.
"""
import argparse
import datetime
import email.utils
import html
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

# Kaynak adı -> RSS adresleri. Alan adları ig_yukle.py içindeki GUVENILIR_ALANLAR ile uyumlu olmalı.
# Tam liste, seviyeler (A/B/C) ve test sonuçları: araclar/guvenilir-kaynaklar.md
KAYNAKLAR = {
    "AA": [
        "https://www.aa.com.tr/tr/rss/default?cat=guncel",
        "https://www.aa.com.tr/tr/rss/default?cat=spor",
        "https://www.aa.com.tr/tr/rss/default?cat=dunya",
        "https://www.aa.com.tr/tr/rss/default?cat=ekonomi",
        "https://www.aa.com.tr/tr/rss/default?cat=bilim-teknoloji",
    ],
    "TRT Haber": [
        "https://www.trthaber.com/manset_articles.rss",
        "https://www.trthaber.com/spor_articles.rss",
        "https://www.trthaber.com/ekonomi_articles.rss",
        "https://www.trthaber.com/dunya_articles.rss",
        "https://www.trthaber.com/bilim_teknoloji_articles.rss",
        "https://www.trthaber.com/saglik_articles.rss",
    ],
    "BBC Türkçe": ["https://feeds.bbci.co.uk/turkce/rss.xml"],
    "DW Türkçe": ["https://rss.dw.com/xml/rss-tur-all"],
    "Euronews Türkçe": ["https://tr.euronews.com/rss"],
    "NTV": [
        "https://www.ntv.com.tr/gundem.rss",
        "https://www.ntv.com.tr/sporskor.rss",
        "https://www.ntv.com.tr/ekonomi.rss",
        "https://www.ntv.com.tr/dunya.rss",
        "https://www.ntv.com.tr/teknoloji.rss",
    ],
    "Habertürk": ["https://www.haberturk.com/rss", "https://www.haberturk.com/rss/spor.xml",
                  "https://www.haberturk.com/rss/magazin.xml"],
    "CNN Türk": ["https://www.cnnturk.com/feed/rss/all/news", "https://www.cnnturk.com/feed/rss/spor/news"],
    "Hürriyet": ["https://www.hurriyet.com.tr/rss/anasayfa"],
}
# Tek başına yeterli sayılan kaynaklar (ig_yukle.py içindeki TEK_KAYNAK_YETERLI ile uyumlu).
TEK_KAYNAK_YETERLI = {"AA", "TRT Haber", "BBC Türkçe", "DW Türkçe"}

DURAK = set("""ve ile bir bu da de için ne mi mı mu mü olarak olan oldu daha en çok gibi kadar sonra önce
ama ya ki her şu o yeni son dakika açıkladı açıklama dedi göre ilk iki üç büyük türkiye türkiyede
haber haberi video canlı""".split())


def metin_temizle(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()


def kokler(baslik):
    kelimeler = re.findall(r"[a-zçğıöşüâîû0-9]+", baslik.replace("İ", "i").replace("I", "ı").lower())
    return {k[:5] for k in kelimeler if len(k) > 2 and k not in DURAK}


def tarih_oku(s):
    if not s:
        return None
    try:
        t = email.utils.parsedate_to_datetime(s)
    except Exception:
        try:
            t = datetime.datetime.fromisoformat(s.replace("Z", "+00:00"))
        except Exception:
            return None
    if t.tzinfo is None:
        t = t.replace(tzinfo=datetime.timezone.utc)
    return t


def akis_oku(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (RSS okuyucu)"})
    with urllib.request.urlopen(req, timeout=20) as yanit:
        kok = ET.fromstring(yanit.read())
    ogeler = []
    for oge in kok.iter():
        etiket = oge.tag.split("}")[-1]
        if etiket not in ("item", "entry"):
            continue
        alan = {}
        for c in oge:
            ad = c.tag.split("}")[-1]
            if ad == "link" and c.get("href"):
                alan["link"] = c.get("href")
            elif c.text:
                alan.setdefault(ad, c.text)
        ogeler.append({
            "baslik": metin_temizle(alan.get("title")),
            "ozet": metin_temizle(alan.get("description") or alan.get("summary"))[:300],
            "link": (alan.get("link") or "").strip(),
            "zaman": tarih_oku(alan.get("pubDate") or alan.get("published") or alan.get("updated")),
        })
    return ogeler


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--saat", type=float, default=12)
    p.add_argument("--en-az", type=int, default=2, help="1. bölümde bir olayın geçmesi gereken en az kaynak sayısı")
    p.add_argument("--tek-kaynak", type=int, default=30, help="2. bölümde gösterilecek en fazla haber sayısı")
    args = p.parse_args()
    simdi = datetime.datetime.now(datetime.timezone.utc)
    sinir = simdi - datetime.timedelta(hours=args.saat)

    haberler, linkler = [], set()
    for kaynak, adresler in KAYNAKLAR.items():
        for url in adresler:
            try:
                for h in akis_oku(url):
                    if not h["baslik"] or (h["zaman"] and h["zaman"] < sinir):
                        continue
                    if h["link"] and h["link"] in linkler:
                        continue
                    linkler.add(h["link"])
                    h["kaynak"] = kaynak
                    h["kok"] = kokler(h["baslik"] + " " + h["ozet"][:120])
                    haberler.append(h)
            except Exception as e:
                print(f"(uyarı: {kaynak} okunamadı: {e})", file=sys.stderr)

    # Gruplama: her haber, grubun İLK haberiyle karşılaştırılır. Grubun kökleri büyütülmez;
    # büyütülürse ilgisiz haberler zincirleme aynı "olay"a girer ve kaynak sayısı yanlış çıkar.
    gruplar = []
    for h in haberler:
        en_iyi, puan = None, 0.0
        for g in gruplar:
            ortak = len(h["kok"] & g["kok"])
            oran = ortak / max(1, min(len(h["kok"]), len(g["kok"])))
            if ortak >= 3 and oran >= 0.3 and oran > puan:
                en_iyi, puan = g, oran
        if en_iyi:
            en_iyi["haberler"].append(h)
        else:
            gruplar.append({"kok": h["kok"], "haberler": [h]})
    sonuc, tekler = [], []
    for g in gruplar:
        kaynaklar = {h["kaynak"] for h in g["haberler"]}
        if len(kaynaklar) >= args.en_az:
            sonuc.append((len(kaynaklar), g))
        elif len(kaynaklar) == 1 and kaynaklar & TEK_KAYNAK_YETERLI:
            tekler.append(g["haberler"][0])
    sonuc.sort(key=lambda x: -x[0])
    tekler.sort(key=lambda h: h["zaman"] or sinir, reverse=True)

    print(f"{len(haberler)} haber okundu, {len(sonuc)} olay en az {args.en_az} kaynakta geçiyor.\n")
    for i, (sayi, g) in enumerate(sonuc[:30], 1):
        print(f"### Olay {i} ({sayi} kaynak)")
        gorulen = set()
        for h in g["haberler"]:
            if h["kaynak"] in gorulen:
                continue
            gorulen.add(h["kaynak"])
            zaman = h["zaman"].astimezone().strftime("%H:%M") if h["zaman"] else "?"
            print(f"- [{h['kaynak']}] {zaman} {h['baslik']}\n  {h['link']}")
        print()

    print(f"## Tek güvenilir kaynaktan haberler ({len(tekler)}; ikinci kaynak gerekmez)\n")
    for h in tekler[:args.tek_kaynak]:
        zaman = h["zaman"].astimezone().strftime("%H:%M") if h["zaman"] else "?"
        print(f"- [{h['kaynak']}] {zaman} {h['baslik']}\n  {h['link']}")


if __name__ == "__main__":
    main()
