#!/usr/bin/env python3
"""Görüntülü olay adaylarını tarar (haber_topla.py'nin görmediği yurt/yaşam akışları dahil).
  python3 araclar/olay_tara.py [--saat 72]
Olay sözcüğü geçen, ölüm/dava/siyaset sözcüğü geçmeyen haberleri listeler; sayfasında video olanları başa koyar.
Liste sadece adaydır: doğrulama, ölçüt ve yasak konu kontrolü ayrıca yapılır."""
import argparse
import concurrent.futures
import datetime
import re
import subprocess

import haber_topla as h

EK = {
    "AA": ["https://aa.com.tr/tr/rss/default?cat=guncel", "https://aa.com.tr/tr/rss/default?cat=dunya"],
    "TRT Haber": ["https://www.trthaber.com/turkiye_articles.rss", "https://www.trthaber.com/sondakika_articles.rss",
                  "https://www.trthaber.com/gundem_articles.rss", "https://www.trthaber.com/dunya_articles.rss"],
    "NTV": ["https://www.ntv.com.tr/turkiye.rss", "https://www.ntv.com.tr/yasam.rss", "https://www.ntv.com.tr/dunya.rss"],
    "Habertürk": ["https://www.haberturk.com/rss/yasam.xml", "https://www.haberturk.com/rss"],
    "CNN Türk": ["https://www.cnnturk.com/feed/rss/turkiye/news", "https://www.cnnturk.com/feed/rss/all/news"],
    "Hürriyet": ["https://www.hurriyet.com.tr/rss/anasayfa"],
    "BBC Türkçe": ["https://feeds.bbci.co.uk/turkce/rss.xml"],
    "DW Türkçe": ["https://rss.dw.com/xml/rss-tur-all"],
}
OLAY = re.compile(r"kamera|o anlar|saniye|son anda|kurtar|kurtul|devril|fırla|refleks|mahsur|hortum|\bsel\b|su baskın|"
                  r"çığ|heyelan|toprak kay|çöktü|yaban|\bayı|domuz|yunus|balina|dalga|fırtına|görüntülendi|kayd[ıi]|sürüklen", re.I)
ELE = re.compile(r"öldü|ölü\b|ölüm|hayatını kaybet|can kaybı|can verdi|cenaze|cinayet|silah|bıçak|saldır|savaş|terör|"
                 r"operasyon|gözalt|tutuk|dava|mahkeme|şüpheli|Bakan|Cumhurbaşkan|Erdoğan|Trump|İsrail|Gazze|Rusya|Ukrayna|İran|deprem", re.I)


def video_var(url):
    r = subprocess.run(["curl", "-sfL", "-m", "25", "--proto", "=https", "-A", "Mozilla/5.0", "--", url], capture_output=True)
    m = r.stdout.decode("utf-8", "replace").replace("\\/", "/")
    return bool(re.search(r"""\.(mp4|m3u8)["'?]|"@type"\s*:\s*"VideoObject\"""", m))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--saat", type=float, default=72)
    a = p.parse_args()
    sinir = datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=a.saat)
    aday, gorulen = [], set()
    for kaynak, adresler in EK.items():
        for url in adresler:
            try:
                ogeler = h.akis_oku(url)
            except Exception as e:
                print(f"(uyarı: {kaynak} okunamadı: {e})")
                continue
            for o in ogeler:
                metin = o["baslik"] + " " + o["ozet"]
                if not o["link"].startswith("https://") or o["link"] in gorulen or (o["zaman"] and o["zaman"] < sinir):
                    continue
                gorulen.add(o["link"])
                if OLAY.search(metin) and not ELE.search(metin):
                    o["kaynak"] = kaynak
                    aday.append(o)
    aday.sort(key=lambda o: o["zaman"] or sinir, reverse=True)
    aday = aday[:80]
    with concurrent.futures.ThreadPoolExecutor(8) as havuz:
        for o, v in zip(aday, havuz.map(lambda o: video_var(o["link"]), aday)):
            o["video"] = v
    aday.sort(key=lambda o: not o["video"])
    print(f"{len(aday)} olay adayı (son {a.saat:.0f} saat). [V] = sayfada video var.\n")
    for o in aday:
        zaman = o["zaman"].astimezone().strftime("%d.%m %H:%M") if o["zaman"] else "?"
        print(f"- {'[V] ' if o['video'] else ''}[{o['kaynak']}] {zaman} {o['baslik']}\n  {o['link']}")


if __name__ == "__main__":
    main()
