#!/usr/bin/env python3
"""
haftalik_rapor.py - @sabahabertr için haftalık performans raporu (ig-audit skill'inin Türkçe uyarlaması).

Sadece okur: Instagram'da hiçbir şey paylaşmaz, silmez, yanıtlamaz. Sadece standart kütüphane kullanır.

Kullanım:
  python3 araclar/haftalik_rapor.py                 # 15 Reel'den azsa "BEKLE" yazar ve çıkar
  python3 araclar/haftalik_rapor.py --esik 15 --cikti instagram/rapor/haftalik-2026-12-21.md

Atahan'ın kuralı (14 Aralık 2026): "Şimdiden kur. Ama hemen kullanmaya başlama. 15 tane videodan sonra
kullanmaya başla." Hesaptaki Reel sayısı eşiğin altındaysa araç rapor üretmez, dosya yazmaz, "BEKLE" satırı
basar ve 0 koduyla çıkar.

ig-audit'ten alınan ölçüler (ham izlenme yerine):
  - Sıra dışılık katı: izlenme / hesabın kendi medyan izlenmesi
  - Gönderme oranı: paylaşım (gönderme) / erişim  -> en güçlü sinyal
  - Kaydetme oranı, takip oranı (takip / erişim), ortalama izlenme süresi
İlk 3 saniyede kalma oranı ve takipçi olmayan erişim payı Reel başına API'de yok; raporda bu açıkça yazılır.
Gün ve saat en son bakılır; genelde sebep o değildir.
"""
import argparse
import datetime
import json
import os
import statistics
import sys
import urllib.error
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ig_yukle  # noqa: E402  (anahtar okuma ve hesap izin listesi aynı yerden gelsin)

METRIKLER = ["views", "reach", "saved", "shares", "total_interactions", "likes", "comments",
             "follows", "ig_reels_avg_watch_time"]
GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"]


def get(yol, token):
    """Hata olursa çıkmak yerine (None, mesaj) döner; rapor eksik veriyle de devam edebilsin."""
    url = yol if yol.startswith("http") else f"{ig_yukle.HOST}/{ig_yukle.API_SURUM}/{yol}"
    req = urllib.request.Request(url)
    req.add_header("Authorization", "Bearer " + token)
    try:
        with urllib.request.urlopen(req, timeout=60) as yanit:
            return json.loads(yanit.read().decode("utf-8")), None
    except urllib.error.HTTPError as e:
        try:
            mesaj = json.loads(e.read().decode("utf-8")).get("error", {}).get("message", str(e))
        except Exception:
            mesaj = str(e)
        return None, f"({e.code}) {mesaj}"
    except urllib.error.URLError as e:
        return None, f"bağlantı: {e.reason}"


def tum_medya(uid, token):
    alanlar = "id,caption,media_type,media_product_type,timestamp,permalink,like_count,comments_count"
    yol = f"{uid}/media?fields={alanlar}&limit=100"
    liste = []
    while yol:
        veri, hata = get(yol, token)
        if hata:
            ig_yukle.hata("Medya listesi alınamadı: " + hata)
        liste.extend(veri.get("data", []))
        yol = (veri.get("paging") or {}).get("next")
    return liste


def reel_mi(m):
    return m.get("media_product_type") == "REELS" or m.get("media_type") == "VIDEO"


def icgoruler(mid, token):
    """Önce hepsini tek istekte dener; olmazsa tek tek. Döner: (değerler, eksik metrikler, son hata)."""
    degerler, eksik, son_hata = {}, [], ""
    veri, hata = get(f"{mid}/insights?metric={','.join(METRIKLER)}", token)
    if veri is not None:
        for d in veri.get("data", []):
            degerler[d["name"]] = (d.get("values") or [{}])[0].get("value")
    else:
        for met in METRIKLER:
            v, h = get(f"{mid}/insights?metric={met}", token)
            if v is None:
                eksik.append(met)
                son_hata = h
            else:
                for d in v.get("data", []):
                    degerler[d["name"]] = (d.get("values") or [{}])[0].get("value")
    return degerler, eksik, son_hata


def tur_bul(caption):
    # Bülten adı ilk satırda (eski) ya da kancadan sonraki ikinci satırda (25 Aralık 2026'dan beri) durur.
    for satir in (caption or "").strip().split("\n")[:2]:
        for tur in ("Sabah bülteni", "Öğle bülteni", "Akşam bülteni", "Gece bülteni"):
            if satir.strip().lower().startswith(tur.lower()):
                return tur
    return "Elle haber / diğer"


def oran(pay, payda):
    if pay is None or not payda:
        return None
    return pay / payda


def yuzde(x):
    return "-" if x is None else f"%{x * 100:.1f}"


def sayi(x):
    return "-" if x is None else f"{x:,}".replace(",", ".")


def guven(n):
    if n < 10:
        return "çok az veri, sadece ipucu"
    if n < 30:
        return "eğilim var ama kesin değil"
    return "güvenilir bir örüntü"


def grup_ozeti(reeller, anahtar, olcu):
    gruplar = {}
    for r in reeller:
        gruplar.setdefault(anahtar(r), []).append(r)
    satirlar = []
    for ad, liste in sorted(gruplar.items(), key=lambda kv: -len(kv[1])):
        degerler = [olcu(r) for r in liste if olcu(r) is not None]
        ort = statistics.mean(degerler) if degerler else None
        satirlar.append((ad, len(liste), ort))
    return satirlar


def rapor_yaz(reeller, takipci, eksik_metrikler, son_hata, bugun):
    satir = []
    izlenme_var = any(r["views"] is not None for r in reeller)
    taban_ad = "izlenme" if izlenme_var else "beğeni + yorum"

    def taban(r):
        if izlenme_var:
            return r["views"]
        return (r["likes"] or 0) + (r["comments"] or 0)

    degerler = [taban(r) for r in reeller if taban(r) is not None]
    medyan = statistics.median(degerler) if degerler else 0
    for r in reeller:
        r["kat"] = (taban(r) / medyan) if (medyan and taban(r) is not None) else None
        r["gonderme"] = oran(r["shares"], r["reach"])
        r["kaydetme"] = oran(r["saved"], r["reach"])
        r["takip"] = oran(r["follows"], r["reach"])

    n = len(reeller)
    ilk = min(r["tarih"] for r in reeller).strftime("%d.%m")
    son = max(r["tarih"] for r in reeller).strftime("%d.%m")
    satir.append(f"# Haftalık performans raporu, {bugun.strftime('%d.%m.%Y')}")
    satir.append("")
    satir.append(f"@sabahabertr · {n} Reel · {ilk} - {son} · medyan {taban_ad}: {sayi(round(medyan))}"
                 + (f" · takipçi: {sayi(takipci)}" if takipci is not None else ""))
    satir.append(f"Veri miktarı: {guven(n)} (n={n}).")
    satir.append("")
    if eksik_metrikler:
        satir.append("**Eksik veri:** Instagram şu ölçüleri vermedi: " + ", ".join(sorted(eksik_metrikler))
                     + f". Son hata: {son_hata}. Anahtarda `instagram_manage_insights` izni yoksa Meta panelinden"
                     " sistem kullanıcısı anahtarına bu izin eklenip yeni anahtar üretilmeli. O zamana kadar"
                     " sıralama beğeni + yorum sayısıyla yapılır ve gönderme/kaydetme/takip oranları boş kalır.")
        satir.append("")
    satir.append("API'de Reel başına olmayan iki ölçü: ilk 3 saniyede kalma oranı ve takipçi olmayan erişim payı."
                 " Bunlar için Instagram uygulamasında en iyi ve en kötü Reel'in istatistik ekranına bakmak gerekir.")
    satir.append("")

    def tablo(baslik, liste):
        satir.append(f"## {baslik}")
        satir.append("")
        satir.append("| Kat | Tarih | Tür | İzlenme | Erişim | Gönderme | Kaydetme | Takip | Ort. izlenme sn | İlk satır |")
        satir.append("|---|---|---|---|---|---|---|---|---|---|")
        for r in liste:
            kat = "-" if r["kat"] is None else f"{r['kat']:.1f}x"
            sure = "-" if r["watch"] is None else f"{r['watch'] / 1000:.1f}"
            satir.append(f"| {kat} | {r['tarih'].strftime('%d.%m %H:%M')} | {r['tur']} | {sayi(r['views'])} | "
                         f"{sayi(r['reach'])} | {yuzde(r['gonderme'])} | {yuzde(r['kaydetme'])} | "
                         f"{yuzde(r['takip'])} | {sure} | [{r['ilk_satir'][:45]}]({r['link']}) |")
        satir.append("")

    sirali = sorted(reeller, key=lambda r: ((r["kat"] or 0), (r["gonderme"] or 0)), reverse=True)
    k = min(5, max(1, n // 3))
    tablo(f"En iyi {k} (sıra dışılık katına göre)", sirali[:k])
    tablo(f"En zayıf {k}", list(reversed(sirali[-k:])))

    satir.append("## Gruplar")
    satir.append("")
    satir.append("Tür (bülten / elle haber):")
    for ad, adet, ort in grup_ozeti(reeller, lambda r: r["tur"], lambda r: r["kat"]):
        satir.append(f"- {ad}: {adet} Reel, ortalama kat {'-' if ort is None else f'{ort:.2f}x'}")
    if any(r["gonderme"] is not None for r in reeller):
        satir.append("")
        satir.append("Gönderme oranı (tür bazında):")
        for ad, adet, ort in grup_ozeti(reeller, lambda r: r["tur"], lambda r: r["gonderme"]):
            satir.append(f"- {ad}: {yuzde(ort)} (n={adet})")
    satir.append("")
    satir.append("Gün (en son bakılacak ölçü, çoğu zaman sebep bu değildir):")
    for ad, adet, ort in grup_ozeti(reeller, lambda r: GUNLER[r["tarih"].weekday()], lambda r: r["kat"]):
        satir.append(f"- {ad}: {adet} Reel, ortalama kat {'-' if ort is None else f'{ort:.2f}x'}")
    satir.append("")

    # Erişim var ama takip yoksa sorun kanca değil profil (ig-audit'in ana ayrımı).
    if any(r["takip"] is not None for r in reeller):
        erisim_ort = statistics.mean([r["reach"] for r in reeller if r["reach"] is not None])
        yuksek_erisim_dusuk_takip = [r for r in reeller if r["reach"] and r["reach"] > erisim_ort
                                     and (r["takip"] or 0) < 0.001]
        satir.append("## Kanca mı, profil mi?")
        satir.append("")
        satir.append(f"Ortalamanın üstünde erişip neredeyse hiç takip getirmeyen Reel: {len(yuksek_erisim_dusuk_takip)}"
                     f" / {n}. Bu sayı yüksekse sorun videoların açılışı değil, profil (biyografi, öne çıkanlar).")
        satir.append("")

    hafta = [r for r in reeller if (bugun - r["tarih"].date()).days <= 7]
    satir.append(f"## Bu hafta paylaşılanlar ({len(hafta)})")
    satir.append("")
    for r in sorted(hafta, key=lambda r: r["tarih"]):
        kat = "-" if r["kat"] is None else f"{r['kat']:.1f}x"
        satir.append(f"- {r['tarih'].strftime('%d.%m %H:%M')} · {r['tur']} · {kat} · {r['ilk_satir'][:60]}")
    satir.append("")
    satir.append("## Yorum")
    satir.append("")
    satir.append("{{YORUM}}")
    satir.append("")
    return "\n".join(satir)


def main():
    p = argparse.ArgumentParser(description="@sabahabertr haftalık performans raporu (sadece okur)")
    p.add_argument("--hesap", default="sabahabertr")
    p.add_argument("--esik", type=int, default=15, help="Bu kadar Reel olmadan rapor üretme (varsayılan 15)")
    p.add_argument("--cikti", help="Raporun yazılacağı .md dosyası")
    args = p.parse_args()

    hesap, token, uid = ig_yukle.hesap_bilgisi(args.hesap)
    if not uid:
        ig_yukle.hata("USER_ID boş.")
    medya = tum_medya(uid, token)
    reel_listesi = [m for m in medya if reel_mi(m)]
    if len(reel_listesi) < args.esik:
        print(f"BEKLE: hesapta {len(reel_listesi)} Reel var, rapor {args.esik} Reel'den sonra başlıyor. Rapor üretilmedi.")
        return

    hesap_bilgi, _ = get(f"{uid}?fields=followers_count", token)
    takipci = (hesap_bilgi or {}).get("followers_count")

    reeller, eksik, son_hata = [], set(), ""
    for m in reel_listesi:
        d, e, h = icgoruler(m["id"], token)
        eksik.update(e)
        son_hata = h or son_hata
        tarih = datetime.datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z").astimezone()
        caption = m.get("caption") or ""
        reeller.append({
            "id": m["id"], "link": m.get("permalink", ""), "tarih": tarih, "tur": tur_bul(caption),
            "ilk_satir": caption.strip().split("\n")[0].replace("|", "/"),
            "views": d.get("views"), "reach": d.get("reach"), "saved": d.get("saved"),
            "shares": d.get("shares"), "follows": d.get("follows"),
            "watch": d.get("ig_reels_avg_watch_time"),
            "likes": d.get("likes", m.get("like_count")),
            "comments": d.get("comments", m.get("comments_count")),
        })

    metin = rapor_yaz(reeller, takipci, eksik, son_hata, datetime.date.today())
    if args.cikti:
        os.makedirs(os.path.dirname(os.path.abspath(args.cikti)), exist_ok=True)
        with open(args.cikti, "w", encoding="utf-8") as f:
            f.write(metin)
        print(f"Rapor yazıldı: {args.cikti}")
    print(metin)


if __name__ == "__main__":
    main()
