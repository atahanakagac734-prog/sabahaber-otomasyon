#!/usr/bin/env python3
"""
yt_deneme.py - YouTube elle yükleme denemesi (27 Aralık 2026 - 2 Ocak 2027) için günün videosunu hazırlar.

Sadece okur, hiçbir şey paylaşmaz. Dün 21:00 ile bugün 21:00 arasında paylaşılan Reel'lerden, YouTube
kanalında henüz olmayan ve Instagram'da en çok izleneni indirir; yanına YouTube başlığı ve açıklamasını yazar.

Kullanım: python3 araclar/yt_deneme.py <cikti_klasoru> [--gun 2026-12-27]
"""
import argparse
import datetime
import glob
import os
import shutil
import sys
import urllib.request

import haftalik_rapor as hr
import ig_yukle
import yt_yukle


def ilk_satir(metin):
    return " ".join(yt_yukle.temizle((metin or "").strip().split("\n")[0]).split()).casefold()


def youtube_ilk_satirlar():
    """Kanaldaki videoların açıklama ilk satırları (aynı video ikinci kez yüklenmesin)."""
    token = yt_yukle.erisim_anahtari(yt_yukle.env_oku())
    baslik = {"Authorization": "Bearer " + token}

    def al(yol):
        return yt_yukle.http_istek(yt_yukle.API_URL + yol, basliklar=baslik)[2]

    liste = al("/channels?part=contentDetails&mine=true")["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    videolar = al(f"/playlistItems?part=snippet&maxResults=50&playlistId={liste}").get("items", [])
    return {ilk_satir(v["snippet"].get("description")) for v in videolar}


ORIJINALLER = "/mnt/project-files/yt-deneme/orijinal/"


def orijinal_bul(satir):
    """Açıklamasının ilk satırı aynı olan, üretim oturumunun sakladığı tam kalite video (yoksa None)."""
    for txt in sorted(glob.glob(ORIJINALLER + "*.txt"), reverse=True):
        with open(txt, encoding="utf-8") as f:
            if ilk_satir(f.read()) == satir and os.path.isfile(txt[:-4] + ".mp4"):
                return txt[:-4] + ".mp4"
    return None


def main():
    p = argparse.ArgumentParser(description="Günün en iyi videosunu YouTube'a elle yükleme için hazırlar")
    p.add_argument("cikti")
    p.add_argument("--gun", help="YYYY-AA-GG (varsayılan bugün)")
    args = p.parse_args()

    gun = datetime.date.fromisoformat(args.gun) if args.gun else datetime.date.today()
    # yt_yukle, saat dilimini Europe/Istanbul yapar.
    bitis = datetime.datetime.combine(gun, datetime.time(21, 0)).astimezone()
    baslangic = bitis - datetime.timedelta(days=1)

    _, token, uid = ig_yukle.hesap_bilgisi("sabahabertr")
    youtubeda = youtube_ilk_satirlar()
    try:
        with open(os.path.join(ig_yukle.KLASOR, "instagram", "yt-deneme-haric.txt"), encoding="utf-8") as f:
            haric = {satir.split()[0] for satir in f if satir.strip()}
    except FileNotFoundError:
        haric = set()
    adaylar = []
    for m in hr.tum_medya(uid, token):
        zaman = datetime.datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z")
        if m["id"] in haric or not (hr.reel_mi(m) and baslangic <= zaman < bitis) or ilk_satir(m.get("caption")) in youtubeda:
            continue
        degerler, _, _ = hr.icgoruler(m["id"], token)
        adaylar.append((degerler.get("views") or 0, m))
    if not adaylar:
        print("ADAY YOK: bu aralıkta YouTube'da olmayan Reel bulunamadı.")
        sys.exit(1)

    adaylar.sort(key=lambda a: a[0], reverse=True)
    for izlenme, m in adaylar:
        print(f"  {izlenme:>7} | {m['timestamp'][:16]} | {ilk_satir(m.get('caption'))[:70]}")
    izlenme, secilen = adaylar[0]
    os.makedirs(args.cikti, exist_ok=True)
    video = os.path.join(args.cikti, f"youtube-{gun:%Y-%m-%d}.mp4")
    orijinal = orijinal_bul(ilk_satir(secilen.get("caption")))
    if orijinal:
        shutil.copyfile(orijinal, video)
        print("Kaynak: orijinal dosya")
    else:
        veri, hata = hr.get(f"{secilen['id']}?fields=media_url", token)
        if hata or not (veri or {}).get("media_url"):
            ig_yukle.hata(f"Video adresi alınamadı: {hata or 'media_url yok'}")
        urllib.request.urlretrieve(veri["media_url"], video)
        print("Kaynak: Instagram kopyası (720p)")

    aciklama = yt_yukle.temizle(secilen.get("caption") or "")
    baslik = yt_yukle.baslik_yap(aciklama.split("\n")[0])
    with open(os.path.join(args.cikti, f"youtube-{gun:%Y-%m-%d}.txt"), "w", encoding="utf-8") as f:
        f.write(f"BAŞLIK:\n{baslik}\n\nAÇIKLAMA:\n{aciklama}\n")
    print(f"SEÇİLEN: {izlenme} izlenme | {baslik}\nVideo: {video}")


if __name__ == "__main__":
    main()
