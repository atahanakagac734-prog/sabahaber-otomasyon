#!/usr/bin/env python3
"""Sağ üstte geri sayan saat (Atahan, 2 Ocak 2027: "insanlar sonunu görmek istiyor, bi süre deneyelim").
2B ve avatarlı videolarda aynısını animasyon/2b/ortak.js geriSay() çizer. Sade olay videosu (animasyon/2b/sade/uret.py) bu dosyadaki ciz()'i kullanır.
Sayacı olmayan hazır bir videoya (3D, yedek Ritim biçimi) eklemek için:
  python3 araclar/sayac.py <video.mp4> <cikti.mp4> [--x 906] [--y 298] [--r 48]
Denemeyi kapatmak: buradaki ACIK = False ve ortak.js'te GERI_SAY=false."""
import argparse
import json
import math
import os
import subprocess
import sys

from PIL import Image, ImageDraw

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ACIK = True
SS = 3
KOYU, SARI, SON, BEYAZ = (29, 37, 64), (255, 198, 58), (255, 122, 92), (255, 255, 255)


def resim(t, sure, r=48):
    """t anındaki sayaç, şeffaf zeminli."""
    import bulten_ritim
    k = max(0.0, sure - t)
    o, R, p = min(1, k / sure), r * SS, 4 * SS
    c = R + p
    im = Image.new("RGBA", (2 * c, 2 * c), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    tam = (c - R, c - R, c + R, c + R)
    d.ellipse(tam, fill=BEYAZ)
    d.pieslice(tam, -90, -90 + 360 * o, fill=SARI if o > .2 else SON)
    i = R * .76
    d.ellipse((c - i, c - i, c + i, c + i), fill=BEYAZ)
    d.ellipse(tam, outline=KOYU, width=int(R * .1))
    d.text((c, c), str(max(1, math.ceil(k - .001))), font=bulten_ritim.font("siyah", int(R * .86)), fill=KOYU, anchor="mm")
    return im.resize((2 * c // SS, 2 * c // SS), Image.LANCZOS)


def ciz(kare, t, sure, x=906, y=298, r=48):
    """Kareye yerinde çizer; (x, y) sayacın ortası."""
    if ACIK:
        im = resim(t, sure, r)
        kare.paste(im, (x - im.width // 2, y - im.height // 2), im)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("video")
    p.add_argument("cikti")
    p.add_argument("--x", type=int, default=906)
    p.add_argument("--y", type=int, default=298)
    p.add_argument("--r", type=int, default=48)
    a = p.parse_args()
    if not ACIK:
        sys.exit("Sayaç kapalı (ACIK = False).")
    if os.path.abspath(a.video) == os.path.abspath(a.cikti):
        sys.exit("HATA: çıktı, girdiyle aynı dosya olamaz")
    b = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate,nb_frames:format=duration",
                                   "-of", "json", a.video], capture_output=True, text=True, check=True).stdout)
    fps = b["streams"][0]["r_frame_rate"]
    u, v = map(int, fps.split("/"))
    sure = float(b["format"]["duration"])
    ilk = resim(0, sure, a.r)
    f = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-i", a.video, "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{ilk.width}x{ilk.height}", "-r", fps, "-i", "-",
                          "-filter_complex", f"[0:v][1:v]overlay={a.x - ilk.width // 2}:{a.y - ilk.height // 2}:eof_action=repeat[v]", "-map", "[v]", "-map", "0:a?",
                          "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", a.cikti],
                         stdin=subprocess.PIPE)
    for i in range(math.ceil(sure * u / v)):
        f.stdin.write(resim(i * v / u, sure, a.r).tobytes())
    f.stdin.close()
    if f.wait():
        sys.exit("HATA: sayaç eklenemedi")
    print("Tamam:", a.cikti)


if __name__ == "__main__":
    main()
