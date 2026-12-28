"""Atahan'ın elle attığı haberlerin sırası. Kurallar: CLAUDE.md "Elle haber sırası".

Sıra dosyası depoda değil, ortak klasörde durur: /mnt/project-files/sira/sira.json

  python3 araclar/sira.py liste
  python3 araclar/sira.py ekle --link URL [--not "..."] [--durum bilgi_bekliyor] [--saat "2026-12-28 15:00"]
  python3 araclar/sira.py siradaki
  python3 araclar/sira.py guncelle NO [--durum D] [--not "..."] [--saat "..."]
  python3 araclar/sira.py one-al NO
"""
import argparse
import json
import os
from datetime import datetime, timedelta, timezone
from pathlib import Path

DOSYA = Path(os.environ.get("SIRA_DOSYASI", "/mnt/project-files/sira/sira.json"))
TR = timezone(timedelta(hours=3))
BICIM = "%Y-%m-%d %H:%M"
DURUMLAR = ["bekliyor", "bilgi_bekliyor", "hazirlaniyor", "planli", "paylasildi", "iptal"]
EN_AZ_ARA = timedelta(hours=2, minutes=30)  # sıradan çıkan iki paylaşım arası
GUNLUK_SINIR = 2  # sıradan günde en fazla


def oku():
    return json.loads(DOSYA.read_text(encoding="utf-8")) if DOSYA.exists() else []


def yaz(sira):
    DOSYA.parent.mkdir(parents=True, exist_ok=True)
    gecici = DOSYA.with_suffix(".tmp")
    gecici.write_text(json.dumps(sira, ensure_ascii=False, indent=1), encoding="utf-8")
    gecici.replace(DOSYA)


def satir(h):
    saat = f" | {h['saat']}" if h.get("saat") else ""
    return f"#{h['no']} [{h['durum']}]{saat} {h['link']} {h.get('not', '')}".rstrip()


def siradaki(sira, simdi):
    """(haber, None) ya da (None, neden)."""
    zamanlar = [datetime.strptime(h["saat"], BICIM).replace(tzinfo=TR)
                for h in sira if h.get("saat") and h["durum"] in ("planli", "paylasildi")]
    if sum(z.date() == simdi.date() for z in zamanlar) >= GUNLUK_SINIR:
        return None, "bugünün sıra hakkı doldu"
    yakin = [z for z in zamanlar if abs(z - simdi) < EN_AZ_ARA]
    if yakin:
        return None, f"{yakin[0]:%H:%M} paylaşımına 2,5 saatten yakın"
    for h in sira:
        if h["durum"] != "bekliyor":
            continue
        # Atahan'ın saat verdiği haber o saatten önce çıkmaz
        if h.get("saat") and datetime.strptime(h["saat"], BICIM).replace(tzinfo=TR) > simdi:
            continue
        return h, None
    return None, "sırada hazır haber yok"


def main():
    ap = argparse.ArgumentParser()
    alt = ap.add_subparsers(dest="komut", required=True)
    alt.add_parser("liste")
    alt.add_parser("siradaki")
    e = alt.add_parser("ekle")
    e.add_argument("--link", required=True)
    g = alt.add_parser("guncelle")
    g.add_argument("no", type=int)
    for p in (e, g):
        p.add_argument("--not", dest="aciklama")
        p.add_argument("--durum", choices=DURUMLAR)
        p.add_argument("--saat")
    o = alt.add_parser("one-al")
    o.add_argument("no", type=int)
    a = ap.parse_args()

    if getattr(a, "saat", None):
        datetime.strptime(a.saat, BICIM)  # yanlış biçimde dur
    sira = oku()
    if a.komut == "liste":
        print("\n".join(satir(h) for h in sira if h["durum"] not in ("paylasildi", "iptal")) or "Sıra boş.")
        return
    if a.komut == "siradaki":
        h, neden = siradaki(sira, datetime.now(TR))
        print(satir(h) if h else f"BEKLE: {neden}")
        return
    if a.komut == "ekle":
        anahtar = a.link.split("?")[0].rstrip("/")
        for h in sira:
            if h["link"].split("?")[0].rstrip("/") == anahtar:
                print("ZATEN SIRADA: " + satir(h))
                return
        h = {"no": max((x["no"] for x in sira), default=0) + 1, "link": a.link,
             "durum": a.durum or "bekliyor", "not": a.aciklama or "",
             "saat": a.saat, "eklendi": datetime.now(TR).strftime(BICIM)}
        sira.append(h)
    else:
        h = next((x for x in sira if x["no"] == a.no), None)
        if h is None:
            raise SystemExit(f"#{a.no} sırada yok")
        if a.komut == "one-al":
            sira.remove(h)
            sira.insert(0, h)
        else:
            for alan, deger in (("not", a.aciklama), ("durum", a.durum), ("saat", a.saat)):
                if deger is not None:
                    h[alan] = deger
    yaz(sira)
    print(satir(h))


if __name__ == "__main__":
    main()
