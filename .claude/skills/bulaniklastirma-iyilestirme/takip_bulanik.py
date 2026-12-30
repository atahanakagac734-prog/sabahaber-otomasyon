#!/usr/bin/env python3
"""Kutu takipli bulanıklaştırma (numpy + Pillow + ffmpeg).
Kullanım: takip_bulanik.py giris.mp4 cikis.mp4 x y genislik yukseklik
Takip skoru düşen kareleri yazar; çıktı yine de gözle kontrol edilmelidir."""
import json, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter

giris, cikis = sys.argv[1], sys.argv[2]
x, y, w, h = map(int, sys.argv[3:7])
s = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                                        "stream=width,height,r_frame_rate", "-of", "json", giris]))["streams"][0]
W, H, fps = s["width"], s["height"], s["r_frame_rate"]
oku = subprocess.Popen(["ffmpeg", "-v", "error", "-i", giris, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
yaz = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", fps,
                        "-i", "-", "-an", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", cikis], stdin=subprocess.PIPE)


def bul(gri, sablon, cx, cy, r):
    """Kutunun yeni yerini önceki konumun çevresinde arar; (skor, x, y)."""
    a = sablon - sablon.mean()
    na = np.sqrt((a * a).sum()) or 1.0
    iyi = (-1.0, cx, cy)
    for yy in range(max(0, cy - r), min(gri.shape[0] - sablon.shape[0], cy + r) + 1):
        for xx in range(max(0, cx - r), min(gri.shape[1] - sablon.shape[1], cx + r) + 1):
            b = gri[yy:yy + sablon.shape[0], xx:xx + sablon.shape[1]]
            b = b - b.mean()
            sk = float((a * b).sum() / (na * (np.sqrt((b * b).sum()) or 1.0)))
            if sk > iyi[0]:
                iyi = (sk, xx, yy)
    return iyi


K = 4  # arama küçültülmüş karede
sablon, supheli, n = None, [], 0
while True:
    ham = oku.stdout.read(W * H * 3)
    if len(ham) < W * H * 3:
        break
    kare = Image.frombytes("RGB", (W, H), ham)
    gri = np.asarray(kare.convert("L").resize((W // K, H // K), Image.BILINEAR), np.float64)
    if sablon is None:
        sablon = gri[y // K:(y + h) // K, x // K:(x + w) // K].copy()
    else:
        sk, sx, sy = bul(gri, sablon, x // K, y // K, 10)
        if sk < 0.5:
            supheli.append(n)
        else:
            x, y = sx * K, sy * K
            yeni = gri[sy:sy + sablon.shape[0], sx:sx + sablon.shape[1]]
            if sk > 0.8:
                sablon = 0.9 * sablon + 0.1 * yeni
    p = int(max(w, h) * 0.15)
    kutu = (max(0, x - p), max(0, y - p), min(W, x + w + p), min(H, y + h + p))
    kare.paste(kare.crop(kutu).filter(ImageFilter.GaussianBlur(max(w, h) / 5)), kutu)
    yaz.stdin.write(kare.tobytes())
    n += 1
yaz.stdin.close()
yaz.wait()
print(f"{n} kare; takibi şüpheli: {len(supheli)} {supheli[:20]}")
