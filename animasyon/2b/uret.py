#!/usr/bin/env python3
"""2B haber videosu üretir (Atahan, 22 Aralık 2026). Klasörde sahne.js ve video.json olmalı; anlatım: BENIOKU.md

  python3 animasyon/2b/uret.py <klasör> --kare 1,3.5,8     sadece bu anların karelerini çizer (kontrol.jpg)
  python3 animasyon/2b/uret.py <klasör>                    video.mp4 + kapak.jpg + kontrol.jpg
  --cikti <klasör>   çıktıyı başka klasöre yaz      --piyasa-yok   piyasa şeridi olmasın (sadece elle haberde)
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile

BU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BU, "..", "..", "araclar"))
import bulten_ritim  # noqa: E402
import haber_video  # noqa: E402
import seslendirme as s  # noqa: E402
from PIL import Image  # noqa: E402


def dur(m):
    print("HATA: " + m)
    sys.exit(1)


def tablo(yollar, hedef, sutun=6):
    w, h = 300, 533
    t = Image.new("RGB", (w * min(sutun, len(yollar)), h * -(-len(yollar) // sutun)))
    for i, y in enumerate(yollar):
        t.paste(Image.open(y).resize((w, h)), (i % sutun * w, i // sutun * h))
    t.save(hedef, quality=88)


def seslendir(v, kl, sure):
    """Kanca ve başlıklar okunur. Gemini cevap vermezse None: video müzik ve efektle yapılır."""
    p = v.get("seslendirme") or []
    if not p:
        return None
    r = s.parcalari_uret({k["ad"]: s.okunus(k["metin"]) for k in p}, os.path.join(kl, "ses"), None,
                         {k["ad"]: s.YONERGE_GOVDE for k in p if not k.get("heyecan")})
    if not r:
        return None
    kon = {}
    for k in p:
        yol = r[k["ad"]][0]
        kon[k["ad"]] = (k["bas"], yol, s.hizlandir(yol, s.HIZ_TABAN if k["ad"] == "kanca" else s.HIZ_GOVDE))
        print(f"  ses {k['ad']}: {k['bas']:.2f} - {k['bas'] + kon[k['ad']][2]:.2f} sn")
    d = sorted(kon.values(), key=lambda a: a[0])
    for a, b in zip(d, d[1:] + [(sure, "", 0)]):
        if a[0] + a[2] > b[0] + 0.02:
            dur(f"seslendirme taşıyor: {a[0]:.2f} sn'de başlayan parça {a[0] + a[2]:.2f} sn'de bitiyor, sıradaki sınır {b[0]:.2f}")
    return kon


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("klasor")
    ap.add_argument("--kare")
    ap.add_argument("--cikti")
    ap.add_argument("--piyasa-yok", action="store_true")
    a = ap.parse_args()
    sahne = os.path.join(a.klasor, "sahne.js")
    cikti = a.cikti or a.klasor
    os.makedirs(cikti, exist_ok=True)
    v = json.load(open(os.path.join(a.klasor, "video.json"), encoding="utf-8"))
    kl = tempfile.mkdtemp(prefix="2b-")
    try:
        piy = os.path.join(kl, "piyasa.txt")
        metin = None if a.piyasa_yok else haber_video.piyasa_getir()
        if metin:
            open(piy, "w", encoding="utf-8").write(metin)
        kare = os.path.join(kl, "kare")
        if subprocess.run(["node", os.path.join(BU, "cek.js"), sahne, kare, a.kare or "tum", piy, str(min(4, os.cpu_count() or 2))]).returncode:
            dur("kareler çizilemedi (yukarıdaki satırlara bak)")
        kontrol = os.path.join(cikti, "kontrol.jpg")
        if a.kare:
            tablo([os.path.join(kare, f"t{float(t):.2f}.jpg") for t in a.kare.split(",")], kontrol)
            print("Kontrol görseli:", kontrol)
            return
        kes = json.load(open(os.path.join(kare, "bilgi.json")))["kes"]
        sure = kes[-1]
        if sure > 18:
            print(f"UYARI: video {sure:.1f} sn, hedef 15-16 sn, en fazla 18: metni kısalt")
        kon = seslendir(v, kl, sure)
        wav = os.path.join(kl, "ses.wav")
        olay = [tuple(o) for o in v.get("sesler", [])]
        muzik = bulten_ritim.ses_yap(wav, sure, v.get("tohum") or os.path.basename(os.path.abspath(a.klasor)), olay, v.get("muzik"), (), kon)
        print("Müzik:", muzik)
        bulten_ritim.muzik_kutuphane.atif_yaz(muzik, cikti)
        gecici = os.path.join(kl, "video.mp4")
        r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", os.path.join(kare, "f%04d.jpg"), "-i", wav,
                            "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "medium", "-crf", "21",
                            "-maxrate", "9M", "-bufsize", "14M", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709",
                            "-color_trc", "bt709", "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-c:a", "aac", "-b:a", "192k",
                            "-t", str(sure), "-movflags", "+faststart", gecici])
        if r.returncode:
            dur("ffmpeg videoyu birleştiremedi")
        shutil.copyfile(gecici, os.path.join(cikti, "video.mp4"))
        n = len(os.listdir(kare)) - 1
        f = lambda t: os.path.join(kare, f"f{min(n - 1, int(t * 30)):04d}.jpg")  # noqa: E731
        shutil.copyfile(f(v.get("kapak_sn", kes[1] * 0.8)), os.path.join(cikti, "kapak.jpg"))
        tablo([f(k0 + (k1 - k0) * o) for k0, k1 in zip(kes, kes[1:]) for o in (0.3, 0.6, 0.85)], kontrol)
        print(f"Tamam: {sure:.1f} sn, seslendirme {'var' if kon else 'YOK'}, piyasa şeridi {'var' if metin else 'YOK'} -> {cikti}")
    finally:
        shutil.rmtree(kl, ignore_errors=True)


if __name__ == "__main__":
    main()
