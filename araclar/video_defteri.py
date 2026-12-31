#!/usr/bin/env python3
"""
video_defteri.py - her videoda ne yaptığımızı hatırlar, haftalık raporda işe yarayanları listeler.

Defter: instagram/rapor/video-defteri.jsonl (satır başına bir kayıt, sona eklenir; aynı medya için son satır geçerli).
Instagram'da sadece okur.

  python3 araclar/video_defteri.py ekle --medya-id 123 --klasor <video klasörü>   # ig_yukle.py kendisi çağırır
  python3 araclar/video_defteri.py geri-doldur [kök klasör ...]                   # eski videoları kancadan eşleştirir
  python3 araclar/video_defteri.py rapor --ek instagram/rapor/haftalik-<tarih>.md
"""
import argparse
import datetime
import glob
import json
import os
import re
import statistics
import subprocess
import sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KOK, "araclar"))
DEFTER = os.path.join(KOK, "instagram", "rapor", "video-defteri.jsonl")
TR = datetime.timezone(datetime.timedelta(hours=3))


def oku_json(yol):
    try:
        with open(yol, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def sade_metin(m):
    m = (m or "").replace("İ", "i").replace("I", "ı").lower()
    return re.sub(r"[^a-z0-9çğıöşü]+", "", m)


def defter_oku():
    kayit = {}
    if os.path.exists(DEFTER):
        with open(DEFTER, encoding="utf-8") as f:
            for satir in f:
                try:
                    k = json.loads(satir)
                    kayit[str(k["medya_id"])] = k
                except (ValueError, KeyError):
                    continue
    return kayit


def defter_yaz(kayit):
    os.makedirs(os.path.dirname(DEFTER), exist_ok=True)
    with open(DEFTER, "a", encoding="utf-8") as f:
        f.write(json.dumps(kayit, ensure_ascii=False) + "\n")


def yapilan(klasor):
    """Video klasöründeki dosyalardan o videoda ne yapıldığını çıkarır. Bilinmeyen alan boş kalır."""
    ayar, video, haber = (oku_json(os.path.join(klasor, a)) for a in ("ayar.json", "video.json", "haber.json"))
    haber = haber or oku_json(os.path.join(klasor, "post.json"))
    try:
        with open(os.path.join(klasor, "aciklama.txt"), encoding="utf-8") as f:
            aciklama = f.read()
    except OSError:
        aciklama = ""
    ad = os.path.basename(os.path.abspath(klasor)).lower()
    goruntulu = "goruntu" in ad or "Görüntü:" in aciklama
    if ayar.get("cekim"):
        bicim = "sade görüntü (sunucusuz)"
    elif goruntulu:
        bicim = "görüntü + sunucu"
    elif "3d" in ad:
        bicim = "3D çizim"
    elif "avatar" in ad or "avatar" in json.dumps(video, ensure_ascii=False).lower():
        bicim = "sunuculu çizim"
    else:
        bicim = "çizim" if video else ""
    cumleler = [s.get("metin", "").replace(" / ", " ") for s in video.get("seslendirme", []) if isinstance(s, dict)]
    return {
        "bicim": bicim,
        "muzik": ayar.get("muzik") or video.get("muzik") or haber.get("muzik") or "",
        "kanca": haber.get("kanca") or haber.get("baslik") or (cumleler[0] if cumleler else ""),
        "gonderme_cumlesi": haber.get("gonderme_cumlesi", ""),
        "anlatim": cumleler,
        "klasor": os.path.basename(os.path.abspath(klasor)),
    }


def ekle(medya_id, klasor):
    defter_yaz({"medya_id": str(medya_id), **yapilan(klasor)})


def reeller():
    import haftalik_rapor as h
    import ig_yukle
    _, token, uid = ig_yukle.hesap_bilgisi("sabahabertr")
    return h, token, [m for m in h.tum_medya(uid, token) if h.reel_mi(m)]


def geri_doldur(kokler):
    kokler = kokler or [os.path.join(KOK, "elle-haber"), os.path.join(KOK, "animasyon", "kutuphane", "ozel"),
                        os.path.join(KOK, "videolar"), "/mnt/project-files/"]
    adaylar = {}
    for kok in kokler:
        for derinlik in ("*", "*/*"):
            for klasor in sorted(glob.glob(os.path.join(kok, derinlik, ""))):
                if any(os.path.exists(os.path.join(klasor, a))
                       for a in ("haber.json", "video.json", "ayar.json", "post.json")):
                    y = yapilan(klasor)
                    anahtar = sade_metin(y["kanca"])
                    if len(anahtar) >= 12:
                        adaylar[anahtar] = y
    kayit = defter_oku()
    _, _, medya = reeller()
    eklenen = 0
    for m in medya:
        if str(m["id"]) in kayit:
            continue
        ilk = sade_metin((m.get("caption") or "").strip().split("\n")[0])
        uyan = next((y for a, y in adaylar.items() if ilk and (ilk.startswith(a) or a.startswith(ilk))), None)
        if uyan:
            defter_yaz({"medya_id": str(m["id"]), **uyan, "eslesme": "kancadan"})
            eklenen += 1
    print(f"Deftere eklendi: {eklenen} (Instagram'da {len(medya)} Reel).")


def sure_bul(h, token, mid):
    veri, _ = h.get(f"{mid}?fields=media_url", token)
    url = (veri or {}).get("media_url")
    if not url:
        return None
    try:
        s = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", url],
                           capture_output=True, text=True, timeout=60).stdout
        return round(float(s), 1)
    except (ValueError, OSError, subprocess.TimeoutExpired):
        return None


def orta(liste, alan):
    d = [r[alan] for r in liste if r.get(alan) is not None]
    return statistics.median(d) if d else None


def yaz(x, bicim="{:.2f}"):
    return "-" if x is None else bicim.format(x)


def rapor(ek):
    h, token, medya = reeller()
    kayit = defter_oku()
    liste = []
    for m in medya:
        d, _, _ = h.icgoruler(m["id"], token)
        k = kayit.get(str(m["id"]), {})
        sure = sure_bul(h, token, m["id"])
        izl = d.get("ig_reels_avg_watch_time")
        zaman = datetime.datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z").astimezone(TR)
        liste.append({
            "zaman": zaman, "ilk": (m.get("caption") or "").strip().split("\n")[0].replace("|", "/")[:55],
            "views": d.get("views") or 0, "sure": sure, "izl": izl / 1000 if izl else None,
            "tutma": izl / 1000 / sure if izl and sure else None,
            "gonderme": d.get("shares", 0) / d["reach"] * 100 if d.get("reach") else None,
            "link": m.get("permalink", ""), **{a: k.get(a, "") for a in ("bicim", "muzik", "gonderme_cumlesi")},
        })
    if not liste:
        return
    medyan = statistics.median(r["views"] for r in liste)
    esik = max(500, 3 * medyan)
    simdi = datetime.datetime.now(TR)
    son = [r for r in liste if (simdi - r["zaman"]).days < 14]
    iyi = sorted((r for r in son if r["views"] >= esik), key=lambda r: -r["views"])
    diger = [r for r in son if r["views"] < esik]
    s = ["## İşe yarayanlar ve o videoda ne yaptık (son 14 gün)", "",
         f"Ölçüt: en az {int(esik)} izlenme (hesabın ortancası {int(medyan)}). {len(son)} videonun {len(iyi)} tanesi.", "",
         "| İzlenme | Tarih, saat | Açılış | Biçim | Müzik | Süre | Ortalama izleme | Sondaki söz |",
         "|---|---|---|---|---|---|---|---|"]
    for r in iyi:
        s.append(f"| {r['views']} | {r['zaman']:%d.%m %H:%M} | [{r['ilk']}]({r['link']}) | {r['bicim'] or 'kayıt yok'} | "
                 f"{r['muzik'] or '-'} | {yaz(r['sure'], '{:.0f} sn')} | {yaz(r['izl'], '{:.1f} sn')} | "
                 f"{r['gonderme_cumlesi'] or '-'} |")
    s += ["", "## Tutanlar ve tutmayanlar (ortanca değerler)", "",
          "| Grup | Video | Süre | Ortalama izleme / süre | Gönderme % |", "|---|---|---|---|---|"]
    for ad, g in (("Tutan", iyi), ("Tutmayan", diger)):
        s.append(f"| {ad} | {len(g)} | {yaz(orta(g, 'sure'), '{:.1f} sn')} | {yaz(orta(g, 'tutma'))} | "
                 f"{yaz(orta(g, 'gonderme'))} |")
    for baslik, alan in (("Biçim", lambda r: r["bicim"] or "kayıt yok"), ("Saat", lambda r: f"{r['zaman']:%H}:00"),
                         ("Müzik", lambda r: r["muzik"] or "kayıt yok")):
        gruplar = {}
        for r in son:
            gruplar.setdefault(alan(r), []).append(r)
        s += ["", f"{baslik} (tutan / toplam):"]
        s += [f"- {ad}: {sum(r['views'] >= esik for r in g)} / {len(g)}" for ad, g in sorted(gruplar.items())]
    metin = "\n".join(s) + "\n\n"
    if ek:
        with open(ek, encoding="utf-8") as f:
            eski = f.read()
        yer = eski.find("## Yorum")
        eski = eski[:yer] + metin + eski[yer:] if yer >= 0 else eski + "\n" + metin
        with open(ek, "w", encoding="utf-8") as f:
            f.write(eski)
    print(metin)


def main():
    p = argparse.ArgumentParser(description="Video defteri")
    alt = p.add_subparsers(dest="komut", required=True)
    e = alt.add_parser("ekle")
    e.add_argument("--medya-id", required=True)
    e.add_argument("--klasor", required=True)
    g = alt.add_parser("geri-doldur")
    g.add_argument("kokler", nargs="*")
    r = alt.add_parser("rapor")
    r.add_argument("--ek", help="Bölümlerin ekleneceği haftalık rapor dosyası")
    a = p.parse_args()
    if a.komut == "ekle":
        ekle(a.medya_id, a.klasor)
    elif a.komut == "geri-doldur":
        geri_doldur(a.kokler)
    else:
        rapor(a.ek)


if __name__ == "__main__":
    main()
