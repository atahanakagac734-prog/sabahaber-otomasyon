#!/usr/bin/env python3
"""Rutin bültende denetim imzası (Atahan, 29 Aralık 2026: ajan ekibi).

  python3 araclar/denetim.py imzala <klasor> --denetci ajan|ana-oturum --yakalanan "kısa not"
  python3 araclar/denetim.py kontrol <klasor>

imzala: denetim GECTI dedikten sonra denetlenen dosyaların özetini <klasor>/denetim.json'a yazar.
Yükleme araçları videolar/otomatik/ altındaki videoda bunu ister; imzadan sonra dosya değişirse paylaşmaz.
Anahtar instagram/ajan-ekibi.txt: ilk satır ACIK değilse kontrol yapılmaz.
"""
import argparse, hashlib, json, os, sys, time

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOSYALAR = ("haber.json", "aciklama.txt", "rapor.json", "video.json", "ayar.json", "video.mp4")
ZORUNLU = ("haber.json", "aciklama.txt", "rapor.json", "video.mp4")


def acik():
    try:
        with open(os.path.join(KOK, "instagram", "ajan-ekibi.txt"), encoding="utf-8-sig") as f:
            return f.readline().strip().upper() == "ACIK"
    except OSError:
        return False


def ozetler(klasor):
    sonuc = {}
    for ad in DOSYALAR:
        yol = os.path.join(klasor, ad)
        if os.path.isfile(yol):
            with open(yol, "rb") as f:
                sonuc[ad] = hashlib.sha256(f.read()).hexdigest()
    return sonuc


def sorun(video):
    """Video için paylaşımı engelleyen sebep; engel yoksa None."""
    yol = os.path.abspath(video or "")
    if not acik() or f"{os.sep}videolar{os.sep}otomatik{os.sep}" not in yol:
        return None
    klasor = os.path.dirname(yol)
    try:
        with open(os.path.join(klasor, "denetim.json"), encoding="utf-8") as f:
            d = json.load(f)
    except (OSError, ValueError):
        return "Denetim yapılmamış (denetim.json yok). araclar/otomatik-haber.md 'Ajan ekibi'."
    if d.get("sonuc") != "GECTI":
        return "Denetim GECTI değil."
    if d.get("imza") != ozetler(klasor):
        return "Denetimden sonra dosya değişmiş; yeniden denetlenip imzalanmalı."
    return None


def main():
    p = argparse.ArgumentParser(description="Bülten denetim imzası")
    p.add_argument("komut", choices=["imzala", "kontrol"])
    p.add_argument("klasor")
    p.add_argument("--denetci", choices=["ajan", "ana-oturum"])
    p.add_argument("--yakalanan", default="")
    a = p.parse_args()
    if a.komut == "kontrol":
        s = sorun(os.path.join(a.klasor, "video.mp4"))
        sys.exit(f"HATA: {s}" if s else 0)
    eksik = [ad for ad in ZORUNLU if not os.path.isfile(os.path.join(a.klasor, ad))]
    if eksik or not a.denetci:
        sys.exit(f"HATA: eksik: {', '.join(eksik) or '--denetci'}")
    with open(os.path.join(a.klasor, "denetim.json"), "w", encoding="utf-8") as f:
        json.dump({"sonuc": "GECTI", "denetci": a.denetci, "yakalanan": a.yakalanan,
                   "saat": time.strftime("%Y-%m-%d %H:%M"), "imza": ozetler(a.klasor)},
                  f, ensure_ascii=False, indent=1)
    print("Denetim imzalandı.")


if __name__ == "__main__":
    main()
