#!/usr/bin/env python3
"""Gerçek görüntünün üstüne yazı, ok ve soru kutuları çizer.
  python3 uret.py <kaynak.mp4> <çıktı klasörü> [--kare 0.5,3,...]"""
import math
import os
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

KOK = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", ".."))
sys.path[:0] = [os.path.join(KOK, "araclar"), os.path.join(KOK, "animasyon", "2b", "avatar")]
import bulten_ritim  # noqa: E402
import hizala as hz  # noqa: E402
import seslendirme as s  # noqa: E402

W, H, FPS = 1080, 1920, 30
GW, GH, GY = 560, 676, 340              # kaynaktan alınan kutu ve videodaki yeri
GYUK = round(W * GH / GW)
TUR, KREM, LAC = (255, 122, 26), (255, 250, 240), (14, 20, 34)
METIN = [("s1", "Kardan adamın üstüne arabayla daldı!", 0.35),
         ("s2", "Ama içinde bir sürpriz vardı.", 0.25),
         ("s3", "Karın altından direk çıktı!", 0.75),
         ("s4", "Arabanın önü hasar aldı, direk yerinden bile oynamadı.", 0.25),
         ("s5", "Bu görüntü sosyal medyada elden ele dolaşıyor.", 0.2),
         ("s6", "Sizce gerçek mi, yapay zeka mı?", 0.7),
         ("s7", "SabaHaber'i takip et.", 0.35)]
VURGU = {"daldı!", "sürpriz", "direk", "hasar", "oynamadı.", "gerçek", "yapay", "zeka", "takip"}
KLASOR_F = "/usr/share/fonts/opentype/inter/"


def font(b, ad="Inter-Black.otf"):
    return ImageFont.truetype(KLASOR_F + ad, b)


F_BUYUK, F_LOGO, F_KUCUK = font(94), font(40), font(30, "Inter-SemiBold.otf")


def eo(p):
    p = min(1, max(0, p))
    return 1 - (1 - p) ** 3


def ara(t, a, b, x, y):
    p = min(1, max(0, (t - a) / (b - a)))
    return x + (y - x) * p


def main():
    kaynak, cikti = sys.argv[1:3]
    kareler = [float(q) for q in sys.argv[4].split(",")] if len(sys.argv) > 4 else None
    kl = tempfile.mkdtemp(prefix="kardan-")
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-vf", f"crop={GW}:{GH}:80:342,fps=30", "-f", "rawvideo", "-pix_fmt",
                          "rgb24", "-"], capture_output=True, check=True).stdout
    film = np.frombuffer(ham, np.uint8).reshape(-1, GH, GW, 3)
    r = s.parcalari_uret({a: s.okunus(m) for a, m, _ in METIN}, os.path.join(kl, "ses"), None, {a: s.YONERGE_GOVDE for a, _, _ in METIN[1:]})
    if not r:
        sys.exit("HATA: seslendirme üretilemedi")
    t, kon, K = 0.1, {}, {}
    for ad, m, bosluk in METIN:
        yol = r[ad][0]
        d = s.hizlandir(yol, s.HIZ_TABAN if ad == "s1" else s.HIZ_GOVDE)
        kel, _, _ = hz.hizala(yol, m.split())
        kon[ad] = (t, yol, d)
        K[ad] = [(w, t + k[0]) for w, k in zip(m.split(), kel)]
        print(ad, f"{t:.2f}-{t + d:.2f}", " ".join(f"{w}@{b:.2f}" for w, b in K[ad]))
        t += d + bosluk
    sure = round(t * FPS) / FPS
    bas = {a: kon[a][0] for a in kon}
    direk = K["s3"][2][1]

    def kaynak_an(t):
        """videonun saniyesi -> kaynak görüntünün saniyesi"""
        if t < bas["s2"]:
            return min(6.72, 5.45 + t * 0.95)                       # dalış, direk görünmeden donar
        if t < bas["s2"] + 0.55:
            return 6.72 - (6.72 - 4.35) * eo((t - bas["s2"]) / 0.55)  # geri sarma
        if t < bas["s3"]:
            return min(5.3, 4.35 + (t - bas["s2"] - 0.55) * 0.5)
        if t < direk:
            return ara(t, bas["s3"], direk, 5.7, 6.95)
        if t < bas["s4"]:
            return min(8.2, 6.95 + (t - direk) * 0.45)               # ağır çekim
        if t < bas["s5"]:
            return min(9.8, 7.9 + (t - bas["s4"]) * 0.5)
        if t < bas["s6"]:
            return min(7.7, 5.2 + (t - bas["s5"]) * 1.0)
        return min(10.1, 8.6 + (t - bas["s6"]) * 0.3)

    def kamera(t):
        """(yakınlık, odak x, odak y) kaynak pikselinde"""
        if t < bas["s2"]:
            return 1 + 0.10 * eo(t / 1.6), 230, 400
        if t < bas["s3"]:
            p = eo((t - bas["s2"] - 0.5) / 1.4)
            return 1.05 + 0.25 * p, 150, 420
        if t < bas["s4"]:
            return 1.12 + 0.13 * eo((t - direk) / 1.2), 200, 430
        if t < bas["s5"]:
            return 1.2 + 0.12 * eo((t - bas["s4"]) / 1.5), 235, 350
        return 1.0 + 0.05 * ara(t, bas["s5"], sure, 0, 1), 280, 380

    def goruntu(t):
        i = min(len(film) - 2, kaynak_an(t) * 30)
        a, p = int(i), i - int(i)
        g = Image.fromarray(film[a])
        if p > 0.05:
            g = Image.blend(g, Image.fromarray(film[a + 1]), p)
        z, ox, oy = kamera(t)
        for an, guc in ((0.85, 5), (direk, 7)):
            if 0 <= t - an < 0.4:
                q = guc * (1 - (t - an) / 0.4)
                ox, oy, z = ox + q * math.sin(t * 90), oy + q * math.cos(t * 77), z + 0.02
        w, h = GW / z, GH / z
        x = min(GW - w, max(0, ox - w / 2))
        y = min(GH - h, max(0, oy - h / 2))
        return g.resize((W, GYUK), Image.BICUBIC, (x, y, x + w, y + h)), lambda px, py: ((px - x) * W / w, GY + (py - y) * GYUK / h)

    # değişmeyen katman: üstte koyu geçiş, yazı görüntünün üstünde okunur
    golge = np.zeros((GYUK, W, 4), np.uint8)
    golge[:, :, :3] = LAC
    golge[:, :, 3] = (np.clip(1 - np.arange(GYUK) / 620, 0, 1) ** 0.8 * 195).astype(np.uint8)[:, None]
    golge = Image.fromarray(golge, "RGBA")

    def yaz(d, x, y, m, f, renk, st=9):
        d.text((x, y), m, font=f, fill=renk, stroke_width=st, stroke_fill=LAC)

    def satirla(kel):
        st, son = [], []
        for w in kel:
            if son and F_BUYUK.getlength(" ".join(q[0] for q in son + [w])) > 930:
                st.append(son)
                son = []
            son.append(w)
        return st + [son]

    def cumle(im, t):
        ad = [a for a in bas if t >= bas[a] - 0.02][-1:] or ["s1"]
        ad = ad[0]
        d = ImageDraw.Draw(im)
        for j, st in enumerate(satirla(K[ad])):
            x = (W - F_BUYUK.getlength(" ".join(q[0] for q in st))) / 2
            for w, b in st:
                if ad == "s1":
                    b = -1                                    # kanca ilk karede tam okunur
                p = eo((t - b + 0.08) / 0.16)
                if p > 0:
                    yaz(d, x, GY + 34 + j * 112 + (1 - p) * 34, w, F_BUYUK, TUR if w in VURGU or (ad == "s7" and "Saba" in w) else KREM)
                x += F_BUYUK.getlength(w + " ")
        return ad

    def ciz(t):
        g, yer = goruntu(t)
        im = g.resize((68, 82)).filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BICUBIC).point(lambda v: v * 0.33)
        im.paste(g, (0, GY))
        im.paste(golge, (0, GY), golge)
        d = ImageDraw.Draw(im)
        d.rounded_rectangle((60, 252, 330, 318), 16, fill=TUR)
        d.text((195, 285), "SabaHaber", font=F_LOGO, fill=LAC, anchor="mm")
        d.text((1020, 285), "Görüntü: sosyal medya", font=F_KUCUK, fill=KREM, anchor="rm")
        ad = cumle(im, t)
        if ad == "s2" and t > bas["s2"] + 0.6:               # kardan adamın içinde soru işareti
            p = eo((t - bas["s2"] - 0.6) / 0.35)
            x, y = yer(118, 400)
            y += 8 * math.sin(t * 4)
            q = 105 * p
            d.ellipse((x - q, y - q, x + q, y + q), fill=TUR, outline=KREM, width=8)
            if p > 0.5:
                d.text((x, y), "?", font=font(int(150 * p)), fill=LAC, anchor="mm")
        if ad == "s3" and t > direk + 0.45:          # direği gösteren ok
            p = eo((t - direk - 0.45) / 0.35)
            x, y = yer(178, 385)
            y0 = min(1480, y + 330)
            x0 = max(170, x - 60)
            ux, uy = x0 + (x - 10 - x0) * p, y0 + (y + 60 - y0) * p
            d.line((x0, y0, ux, uy), fill=LAC, width=30)
            d.line((x0, y0, ux, uy), fill=TUR, width=16)
            if p > 0.9:
                aci = math.atan2(uy - y0, ux - x0)
                uc = [(ux + 34 * math.cos(aci), uy + 34 * math.sin(aci))] + [(ux + 38 * math.cos(aci + e), uy + 38 * math.sin(aci + e)) for e in (2.0, -2.0)]
                d.polygon(uc, fill=TUR, outline=LAC)
            d.rounded_rectangle((x0 - 110, y0 - 5, x0 + 110, y0 + 85), 18, fill=TUR, outline=LAC, width=6)
            d.text((x0, y0 + 40), "DİREK", font=font(54), fill=LAC, anchor="mm")
        if ad in ("s6", "s7"):
            for k, (m, w0) in enumerate((("GERÇEK", 1), ("YAPAY ZEKA", 3))):
                p = eo((t - K["s6"][w0][1]) / 0.3) if ad == "s6" else 1
                if p <= 0:
                    continue
                cx, cy, g2 = (300, 780)[k], 1410 + (1 - p) * 120, 220
                d.rounded_rectangle((cx - g2, cy - 65, cx + g2, cy + 65), 30, fill=(KREM, TUR)[k], outline=LAC, width=8)
                d.text((cx, cy), m, font=font(58), fill=LAC, anchor="mm")
        return im

    os.makedirs(cikti, exist_ok=True)
    if kareler:
        k = Image.new("RGB", (360 * min(5, len(kareler)), 640 * -(-len(kareler) // 5)))
        for i, q in enumerate(kareler):
            k.paste(ciz(q).resize((360, 640)), (i % 5 * 360, i // 5 * 640))
        k.save(os.path.join(cikti, "kontrol.jpg"), quality=88)
        print("süre", sure)
        return
    ol = [(0.0, "motor", 0.55, 0.9), (0.78, "vurus", 0.9), (0.8, "pat", 0.6), (bas["s2"], "whoosh", 0.7), (bas["s2"] + 0.62, "pop", 0.6),
          (bas["s3"], "motor", 0.45, 0.8), (direk - 0.02, "vurus", 1.0), (direk, "damga", 0.7), (direk + 0.45, "pop", 0.5),
          (bas["s4"], "whoosh", 0.4), (K["s4"][2][1], "citirti", 0.3, 0.8), (bas["s5"], "whoosh", 0.5), (bas["s5"] + 1.2, "vurus", 0.5),
          (K["s6"][1][1], "pop", 0.6), (K["s6"][3][1], "pop", 0.6), (bas["s6"] + 1.6, "zil", 0.4), (bas["s7"], "whoosh", 0.4)]
    wav = os.path.join(kl, "ses.wav")
    print("Müzik:", bulten_ritim.ses_yap(wav, sure, "kardan-adam", ol, "ritimli", (), kon))
    hedef = os.path.join(kl, "video.mp4")
    p = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-", "-i", wav,
                          "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-maxrate", "9M",
                          "-bufsize", "14M", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                          "-af", "loudnorm=I=-14:TP=-1.5", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-t", str(sure), "-movflags", "+faststart",
                          hedef], stdin=subprocess.PIPE)
    for i in range(round(sure * FPS)):
        p.stdin.write(ciz(i / FPS).tobytes())
    p.stdin.close()
    if p.wait():
        sys.exit("HATA: ffmpeg")
    shutil.copyfile(hedef, os.path.join(cikti, "video.mp4"))
    ciz(0.6).save(os.path.join(cikti, "kapak.jpg"), quality=92)
    print(f"Tamam: {sure:.1f} sn")
    shutil.rmtree(kl, ignore_errors=True)


if __name__ == "__main__":
    main()
