#!/usr/bin/env python3
"""Bölünmüş ekran videosu: üstte anlatım çizimi, altta konuşan avatar (deneme, 23 Aralık 2026). Anlatım: BENIOKU.md

  python3 animasyon/2b/avatar/uret.py <klasör> [--cikti <klasör>] [--kare 1,3.5,8] [--piyasa-yok]
"""
import argparse
import base64
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

BU = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(BU, "..", "..", "..", "araclar"), os.path.join(BU, ".."), BU]
import bulten_ritim  # noqa: E402
import haber_video  # noqa: E402
import hizala as hz  # noqa: E402
import seslendirme as s  # noqa: E402
from importlib import util  # noqa: E402

_u = util.spec_from_file_location("uret2b", os.path.join(BU, "..", "uret.py"))
u2 = util.module_from_spec(_u)
_u.loader.exec_module(u2)
YONERGE = ("Say in Turkish like a warm, lively presenter explaining the news to a friend: steady medium-fast pace, "
           "natural pauses at full stops, no added words, read exactly this text: ")
ARA = 0.24


def coz(metin):
    """'{2 milyon|iki milyon} liraya / patlar' -> [(ekran, [okunan kelimeler], sayfa no)]"""
    cik, sayfa = [], 0
    for p in re.findall(r"\{[^}]*\}[^\s]*|[^\s]+", metin):
        if p == "/":
            sayfa += 1
            continue
        m = re.match(r"\{([^|]*)\|([^}]*)\}(.*)", p)
        e, o = (m[1] + m[3], (m[2] + m[3]).split()) if m else (p, [p])
        cik.append((e, o, sayfa))
    return cik


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("klasor")
    ap.add_argument("--cikti")
    ap.add_argument("--kare")
    ap.add_argument("--piyasa-yok", action="store_true", help="sadece elle haberde")
    a = ap.parse_args()
    a.cikti = a.cikti or a.klasor
    os.makedirs(a.cikti, exist_ok=True)
    v = json.load(open(os.path.join(a.klasor, "video.json"), encoding="utf-8"))
    kl = tempfile.mkdtemp(prefix="avatar-")
    try:
        ara = {p["ad"]: p["ara"] for p in v["seslendirme"] if "ara" in p}
        par = [(p["ad"], coz(p["metin"])) for p in v["seslendirme"]]
        r = s.parcalari_uret({ad: s.okunus(" ".join(w for _, o, _ in t for w in o)) for ad, t in par}, os.path.join(kl, "ses"), None,
                             {ad: YONERGE for ad, _ in par[1:]})
        if not r:
            u2.dur("seslendirme üretilemedi; bu biçim sessiz yapılmaz")
        t, kon, cumle, harf = v.get("on_bosluk", 0.1), {}, [], []     # on_bosluk: önizleme (foreshadowing) kadar konuşmasız başlar
        for ad, tok in par:
            yol = r[ad][0]
            d = s.hizlandir(yol, s.HIZ_TABAN if ad == par[0][0] else s.HIZ_GOVDE)
            soz = [w for _, o, _ in tok for w in o]
            kel, hr, en = hz.hizala(yol, soz)
            i, ks = 0, []
            for e, o, sf in tok:
                ks.append({"m": e, "b": round(t + kel[i][0], 3), "s": round(t + kel[i + len(o) - 1][1], 3), "p": sf})
                i += len(o)
            kon[ad] = (t, yol, d)
            harf.append((t, hr, en))
            cumle.append({"ad": ad, "b": round(t, 3), "s": round(t + d, 3), "k": ks})
            print(f"  {ad}: {t:.2f}-{t + d:.2f}  " + "  ".join(f"{k['m']}@{k['b']:.2f}" for k in ks))
            t += d + ara.get(ad, ARA)
        sure = round((t - ARA + v.get("son_bosluk", 0.35)) * 30) / 30
        veri = {"cumle": cumle, "sure": sure, "agiz": hz.agiz(harf, sure)}
        paket = os.path.join(kl, "sahne.js")
        with open(paket, "w", encoding="utf-8") as f:
            f.write("var KON=" + json.dumps(veri, ensure_ascii=False) + ";\n")
            resim = {"aksam": "studyo3d-aksam.jpg", "gece": "studyo3d-gece.jpg", "on_aksam": "studyo3d-on-aksam.png", "on_gece": "studyo3d-on-gece.png"}
            f.write("var STUDYO3D=" + json.dumps({k: f"data:image/{'png' if y.endswith('png') else 'jpeg'};base64,"
                                                  + base64.b64encode(open(os.path.join(BU, y), "rb").read()).decode() for k, y in resim.items()}) + ";\n")
            for y in (os.path.join(BU, "avatar.js"), os.path.join(BU, "studyo3d.js"), os.path.join(BU, "spiker.js"), os.path.join(a.klasor, "sahne.js")):
                f.write(open(y, encoding="utf-8").read() + "\n")
        piy = os.path.join(kl, "piyasa.txt")
        metin = None if a.piyasa_yok else "Fiyatlar tam üretimde gelir     •     " if a.kare else haber_video.piyasa_getir()
        if metin:
            open(piy, "w", encoding="utf-8").write(metin)
        kare = os.path.join(kl, "kare")
        if subprocess.run(["node", os.path.join(BU, "..", "cek.js"), paket, kare, a.kare or "tum", piy, str(min(4, os.cpu_count() or 2))]).returncode:
            u2.dur("kareler çizilemedi")
        if a.kare:
            for q in a.kare.split(","):
                shutil.copy(os.path.join(kare, f"t{float(q):.2f}.jpg"), a.cikti)
            u2.tablo([os.path.join(kare, f"t{float(q):.2f}.jpg") for q in a.kare.split(",")], os.path.join(a.cikti, "kontrol.jpg"), 4)
            return
        zam = {c["ad"]: c for c in cumle}

        def an(q):          # 's4:3+0.1' -> s4 cümlesinin 3. kelimesinin başı + 0,1 sn
            if not isinstance(q, str):
                return q
            ad, k, o = re.match(r"(\w+):(\d+)([+-][\d.]+)?$", q).groups()
            return max(0, zam[ad]["k"][int(k)]["b"] + float(o or 0))
        wav = os.path.join(kl, "ses.wav")
        muzik = bulten_ritim.ses_yap(wav, sure, v.get("tohum") or os.path.basename(os.path.abspath(a.klasor)), [(an(o[0]), *o[1:]) for o in v.get("sesler", [])], v.get("muzik"), (), kon)
        print("Müzik:", muzik)
        bulten_ritim.muzik_kutuphane.atif_yaz(muzik, a.cikti)
        hedef = os.path.join(kl, "video.mp4")
        if subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", os.path.join(kare, "f%04d.jpg"), "-i", wav,
                           "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-maxrate", "9M",
                           "-bufsize", "14M", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                           "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-t", str(sure), "-movflags", "+faststart",
                           hedef]).returncode:
            u2.dur("ffmpeg videoyu birleştiremedi")
        shutil.copyfile(hedef, os.path.join(a.cikti, "video.mp4"))
        n = int(round(sure * 30))
        f = lambda q: os.path.join(kare, f"f{min(n - 1, int(q * 30)):04d}.jpg")  # noqa: E731
        shutil.copyfile(f(an(v.get("kapak", 1.5))), os.path.join(a.cikti, "kapak.jpg"))
        if v.get("kapak_ozel"):     # sahne.js SAHNE.kapak iken kapağa özel yazı çizer, videoda görünmez
            with open(paket, "a", encoding="utf-8") as g:
                g.write("SAHNE.kapak=true;\n")
            q = an(v.get("kapak", 1.5))
            if subprocess.run(["node", os.path.join(BU, "..", "cek.js"), paket, kare, str(q), piy, "1"]).returncode:
                u2.dur("kapak çizilemedi")
            shutil.copyfile(os.path.join(kare, f"t{q:.2f}.jpg"), os.path.join(a.cikti, "kapak.jpg"))
        u2.tablo([f(sure * (i + .5) / 18) for i in range(18)], os.path.join(a.cikti, "kontrol.jpg"))
        if sure > 18:
            print(f"UYARI: video {sure:.1f} sn, hedef 15-16 sn, en fazla 18: metni kısalt")
        print(f"Tamam: {sure:.1f} sn, seslendirme var, piyasa şeridi {'var' if metin else 'YOK'} -> {a.cikti}")
    finally:
        shutil.rmtree(kl, ignore_errors=True)


if __name__ == "__main__":
    main()
