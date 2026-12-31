#!/usr/bin/env python3
"""Sade olay videosu: tam ekran gerçek görüntü, dikey SabaHaber etiketi, yer etiketi, kısa başlık, sonda soru. Sunucu, seslendirme ve ses efekti yok.
Ses: görüntünün kendi sesi (varsa) önde, müzik altında; görüntüde ses yoksa yalnız müzik.
python3 uret.py <kaynak.mp4> <ayar.json> <çıktı klasörü> [--kare 0,1.5,9]   (--kare: video yerine sadece o saniyelerin kareleri, hızlı kontrol)
Başka olay: ayar.json kopyalanır, içindeki sayılar ve yazılar değiştirilir (alanlar yonetim.md'de). Kaynak video depoya konmaz."""
import argparse
import json
import os
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

BU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BU, "..", "..", "..", "araclar"))
import bulten_ritim  # noqa: E402
import muzik_kutuphane  # noqa: E402

W, H, FPS, SS = 1080, 1920, 30, 2
LAC, MER, KREM, BEYAZ = (18, 48, 74), (240, 82, 43), (251, 241, 220), (255, 255, 255)   # SabaHaber renkleri (avatarlı olay videolarıyla aynı)
eo = lambda v: 1 - (1 - min(1, max(0, v))) ** 3  # noqa: E731


def yumusat(d, sigma):
    """Kareler boyunca yumuşatma: kamera ve hız köşeli değil, yavaş kalkıp yavaş durur."""
    if sigma <= 0 or len(d) < 3:
        return d
    r = int(sigma * 3) + 1
    c = np.exp(-.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    return np.convolve(np.pad(d, r, mode="reflect", reflect_type="odd"), c / c.sum(), "valid")


def logo_ayir(tek, kutular, bx, by):
    """Görüntüye basılı sabit kırmızı ajans logosu ara karelerde dağılmasın: önce altı doldurulur, ara karelerden sonra aynen geri konur."""
    geri, tek = [], [k.copy() for k in tek]
    for x0, y0, x1, y1 in kutular:
        dl = (slice(y0 - by, y1 - by), slice(x0 - bx, x1 - bx))
        yer = np.stack([k[dl] for k in tek]).astype(np.float32)
        ort = np.median(yer, 0)
        m = np.clip((ort[..., 0] - ort[..., 1:].max(-1) - 25) / 45, 0, 1)
        genis = np.asarray(Image.fromarray((m > 0).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5))) > 0
        for k in tek:
            p, ag = k[dl].astype(np.float32), (~genis).astype(np.float32)
            top, agt = np.zeros_like(p), np.zeros_like(ag)
            for r in (2, 5, 12):                    # en yakın temiz piksellerden doldur
                r = min(r, (min(m.shape) - 1) // 6)      # çekirdek kutudan uzun olamaz
                ck = np.exp(-.5 * (np.arange(-3 * r, 3 * r + 1) / r) ** 2)
                ck = (ck / ck.sum()).astype(np.float32)
                b = lambda q: np.apply_along_axis(np.convolve, 0, np.apply_along_axis(np.convolve, 1, q, ck, "same"), ck, "same")  # noqa: E731,B023
                w = b(ag)
                yeni = (agt < .03) & (w > .03)
                for c in range(3):
                    top[..., c][yeni] = (b(p[..., c] * ag) / np.maximum(w, 1e-6))[yeni]
                agt[yeni] = 1
            p[genis] = top[genis]
            k[dl] = p.clip(0, 255).astype(np.uint8)
        geri.append((x0 - bx, y0 - by, Image.fromarray(ort.astype(np.uint8)), Image.fromarray((m * 255).astype(np.uint8))))
    return tek, geri


def film_hazirla(kaynak, a, g):
    """Kaynağın tekrar karelerini atar, ara karelerle çoğaltır. Döner: kare yolları, kaynak kare numaraları, geri konacak logolar."""
    k0, k1 = a["kaynak_kare"]
    x, y, w, h = a["bolge"]
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", kaynak, "-vf",
                          f"trim=start_frame={k0}:end_frame={k1 + 1},setpts=PTS-STARTPTS,format=rgb24,crop={w}:{h}:{x}:{y}", "-fps_mode", "passthrough",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE, check=True).stdout
    kareler = np.frombuffer(ham, np.uint8).reshape(-1, h, w, 3)
    tek, no = [], []
    for i, k in enumerate(kareler):
        if tek and np.abs(k.astype(np.int16) - tek[-1]).mean() < a.get("tekrar_esik", .1):
            continue
        tek.append(k)
        no.append(k0 + i)
    kat = a.get("ara_kare", 8)
    tek, geri = logo_ayir(tek, a.get("sabit_logo", []), x, y)
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", "10", "-i", "-", "-vf",
                        f"{a.get('temizle', 'null')},minterpolate=fps={10 * kat}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none",
                        "-start_number", "0", os.path.join(g, "%05d.png")], input=np.stack(tek).tobytes())
    if p.returncode:
        sys.exit("HATA: ara kareler üretilemedi")
    n = len([f for f in os.listdir(g) if f.endswith(".png")])
    print(f"{len(kareler)} kaynak kare, {len(tek)} tekil, {n} ara kareli")
    return [os.path.join(g, f"{i + 1:05d}.png" if not os.path.exists(os.path.join(g, "00000.png")) else f"{i:05d}.png") for i in range(n)], \
        np.interp(np.arange(n) / kat, np.arange(len(no)), no), geri


def plan(a):
    """Her video karesi için (kaynak kare no, sol, üst, genişlik)."""
    out = []
    for c in a["cekim"]:
        t0, t1 = c["zaman"][0][0], c["zaman"][-1][0]
        t = np.arange(round(t0 * FPS), round(t1 * FPS)) / FPS
        z = np.array(c["zaman"], float)
        n = yumusat(np.interp(t, z[:, 0], z[:, 1]), c.get("hiz_yumusat", 4))
        k = np.array(c["kadraj"], float)
        s = c.get("kamera_yumusat", 9)
        out += list(zip(n, *[yumusat(np.interp(n, k[:, 0], k[:, j]), s) for j in (1, 2, 3)]))
    bx, by, bw, bh = a["bolge"]
    for i, (n, x, y, w) in enumerate(out):
        h = w * H / W
        if x < bx - .6 or y < by - .6 or x + w > bx + bw + .6 or y + h > by + bh + .6:
            sys.exit(f"HATA: {i / FPS:.2f} sn (kare {n:.0f}) kadraj bölgenin dışında: {x:.0f},{y:.0f} {w:.0f}x{h:.0f}")
        for ad, n0, n1, (ax, ay, cx, cy) in a.get("yasak", []):     # başka kanalın logosu gibi, hiç görünmemesi gereken yerler
            if n0 <= n <= n1 and x < cx and x + w > ax and y < cy and y + h > ay:
                sys.exit(f"HATA: {i / FPS:.2f} sn (kare {n:.0f}) kadrajda '{ad}' görünüyor: {x:.0f}..{x + w:.0f}")
    return out


def bulandir(im, n, a):
    """im: bölgenin tamamı; konumlar kaynak pikseli. Her iz: [kare no, x, y, yarı en, yarı boy]."""
    bx, by = a["bolge"][:2]
    for iz in a.get("bulanik", []):
        p = np.array(iz["yol"], float)
        if not p[0, 0] - .5 <= n <= p[-1, 0] + .5:
            continue
        x, y, w, h = (np.interp(n, p[:, 0], p[:, j]) for j in (1, 2, 3, 4))
        x, y, s = x - bx, y - by, iz.get("guc", 9)
        kut = [int(v) for v in (max(0, x - w - 3 * s), max(0, y - h - 3 * s), min(im.width, x + w + 3 * s), min(im.height, y + h + 3 * s))]
        if kut[2] <= kut[0] or kut[3] <= kut[1]:
            continue
        par = im.crop(kut)
        m = Image.new("L", par.size, 0)
        kk = (x - w - kut[0], y - h - kut[1], x + w - kut[0], y + h - kut[1])
        d = ImageDraw.Draw(m)
        d.rounded_rectangle(kk, 5, fill=255) if iz.get("bicim") == "kutu" else d.ellipse(kk, fill=255)
        im.paste(Image.composite(par.filter(ImageFilter.GaussianBlur(s)), par, m.filter(ImageFilter.GaussianBlur(2))), kut[:2])
    return im


def font(p):
    return bulten_ritim.font("siyah", int(p * SS))


def kutu(metin, p, zemin, renk, bx=24, by=20):
    f = font(p)
    ust, alt = f.getbbox("ĞH")[3] - f.getbbox("H")[3] + f.getbbox("H")[1], f.getbbox("H")[3]
    en = f.getlength(metin)
    im = Image.new("RGBA", (int(en + 2 * bx * SS), int(alt - ust + 2 * by * SS)), zemin + (255,))
    ImageDraw.Draw(im).text((bx * SS, by * SS - ust), metin, font=f, fill=renk)
    return im


def kucult(im):
    return im.resize((round(im.width / SS), round(im.height / SS)), Image.LANCZOS)


def logo():
    """Dikey SabaHaber etiketi: bütün olay videolarındaki mercan etiketin sağ kenarda dik duran hali."""
    f = font(36)
    im = Image.new("RGBA", (int(f.getlength("SabaHaber") + 44 * SS), 56 * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, im.width - 1, im.height - 1), 13 * SS, fill=MER + (255,))
    d.text((im.width / 2, im.height / 2 - 1), "SabaHaber", font=f, fill=BEYAZ, anchor="mm")
    return kucult(im.rotate(-90, expand=True))


def yer_etiketi(ad):
    k = kutu(ad, 38, LAC, KREM, 18, 14)
    h = k.height
    im = Image.new("RGBA", (h + k.width, h), MER + (255,))
    im.paste(k, (h, 0))
    d, c, r = ImageDraw.Draw(im), h / 2, h * .19
    d.ellipse((c - r, h * .4 - r, c + r, h * .4 + r), fill=BEYAZ)
    d.polygon([(c - r * .93, h * .4 + r * .4), (c + r * .93, h * .4 + r * .4), (c, h * .82)], fill=BEYAZ)
    d.ellipse((c - r * .42, h * .4 - r * .42, c + r * .42, h * .4 + r * .42), fill=MER)
    return kucult(im)


def ac(kare, im, x, y, k):
    """Etiket soldan açılır (k 0-1)."""
    if k > 0:
        im = im.crop((0, 0, max(1, round(im.width * k)), im.height))
        kare.paste(im, (int(x), int(y)), im)


class Etiketler:
    def __init__(s, a):
        s.a, s.logo, s.yer = a, logo(), yer_etiketi(a["yer"])
        s.yazi = [(y, [kucult(kutu(m, y["boy"], LAC, KREM)) for m in y["satir"]]) for y in a["yazi"]]
        s.kapak = [kucult(kutu(m, a["kapak"]["boy"], LAC, KREM, 30, 26)) for m in a["kapak"]["satir"]]
        for ad, l in [("yazi", i) for _, i in s.yazi] + [("kapak", s.kapak)]:
            if max(i.width for i in l) + 74 > 960:
                sys.exit(f"HATA: {ad} satırı güvenli alana sığmıyor, 'boy' küçült ya da satırı böl")

    def baslik(s, kare, imler, alt, t0, t1, t):
        """Mercan çizgi iner, satırlar arkasından açılır; kapanış aynı yoldan."""
        y = alt - sum(i.height for i in imler)
        cik = eo((t1 - t) / .22) if t1 else 1
        c = eo((t - t0) / .2) * cik
        if c <= 0:
            return
        top = alt - y
        kare.paste(MER, (60, int(y), 74, int(y + top * c)))
        for i, im in enumerate(imler):
            ac(kare, im, 74, y, eo((t - t0 - .08 - .07 * i) / .3) * cik)
            y += im.height

    def ciz(s, kare, t, kapak=False):
        a = s.a
        kare.paste(s.logo, (1020 - s.logo.width, 250), s.logo)
        g = Image.new("RGBA", (420, 60), (0, 0, 0, 0))
        f = bulten_ritim.font("kalin", 28)
        ImageDraw.Draw(g).text((10, 30), a["goruntu"], font=f, fill=(0, 0, 0, 200), anchor="lm")
        g = g.filter(ImageFilter.GaussianBlur(4))
        ImageDraw.Draw(g).text((10, 30), a["goruntu"], font=f, fill=BEYAZ + (235,), anchor="lm")
        kare.paste(g, (50, 1440), g)
        if kapak:
            if not a["kapak"].get("yer_yok"):
                kare.paste(s.yer, (60, 250), s.yer)
            s.baslik(kare, s.kapak, a["kapak"].get("alt", 1400), -9, None, 0)
            return
        ac(kare, s.yer, 60, 250, eo((t - a["yer_zaman"][0]) / .35) * eo((a["yer_zaman"][1] - t) / .22))
        for y, imler in s.yazi:
            s.baslik(kare, imler, y.get("alt", 1400), y["zaman"][0], y["zaman"][1], t)


class Goruntu:
    def __init__(s, yollar, nolar, geri, a):
        s.y, s.n, s.geri, s.a, s.son = yollar, nolar, geri, a, (None, None)

    def kare(s, n, x, y, w):
        i = int(np.argmin(np.abs(s.n - n)))
        if s.son[0] != i:
            r = s.a.get("renk", {})
            im = bulandir(Image.open(s.y[i]).convert("RGB"), s.n[i], s.a)
            for gx, gy, l, m in s.geri:
                im.paste(l, (gx, gy), m)
            im = ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(r.get("doygunluk", 1))).enhance(r.get("kontrast", 1))
            s.son = (i, im)
        im, (bx, by) = s.son[1], s.a["bolge"][:2]
        x, y = max(0, min(x - bx, im.width - w)), max(0, min(y - by, im.height - w * H / W))
        k = im.resize((W, H), Image.BICUBIC, box=(x, y, x + w, y + w * H / W))
        return k.filter(ImageFilter.UnsharpMask(3.2, s.a.get("keskin", 85), 2))


SR = 48000


def ses_oku(yol, on=(), filtre=None):
    """Sesi 48 kHz stereo diziye okur; ses yoksa boş dizi."""
    k = ["ffmpeg", "-v", "error", *on, "-i", yol, "-map", "0:a:0?", "-vn"] + (["-af", filtre] if filtre else [])
    p = subprocess.run(k + ["-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    return np.frombuffer(p.stdout, np.float32).reshape(-1, 2).astype(np.float64)


def ortam_sesi(kaynak, a, n_ornek):
    """Görüntünün kendi sesi, `cekim` zaman anahtarlarıyla görüntüye eşlenir (ağır çekimde ses de uzar, tekrarda yeniden duyulur). Ses yoksa None."""
    fps = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=avg_frame_rate", "-of", "csv=p=0", kaynak],
                         capture_output=True, text=True, check=True).stdout.strip().strip(",")
    pay, payda = map(int, fps.split("/"))
    fps = pay / payda
    iz = np.zeros((n_ornek, 2))
    for c in a["cekim"]:
        for (t0, n0), (t1, n1) in zip(c["zaman"], c["zaman"][1:]):
            bas, son = int(round(t0 * SR)), min(n_ornek, int(round(t1 * SR)))
            oran = (n1 - n0) / fps / (t1 - t0)      # 1: normal hız, 0.25: dört kat ağır
            if son <= bas or oran <= .02:            # donan kare sessiz kalır
                continue
            f, o = [], oran
            while o < .5:                            # atempo perdeyi korur, tek adımda en az 0.5
                f.append("atempo=0.5")
                o /= .5
            f.append(f"atempo={min(o, 100):.6f}")
            s = ses_oku(kaynak, ["-ss", f"{n0 / fps:.4f}", "-t", f"{(n1 - n0) / fps:.4f}"], ",".join(f))[:son - bas]
            g = min(len(s) // 2, int(.015 * SR))     # parça eklerinde tık olmasın
            if g:
                r = np.linspace(0, 1, g)[:, None]
                s[:g] *= r
                s[-g:] *= r[::-1]
            iz[bas:bas + len(s)] += s
    return iz if np.sqrt(np.mean(iz ** 2)) > 10 ** (-60 / 20) else None


def ses_karistir(yol, kaynak, a):
    """Müzik dosyasının üstüne görüntü sesini koyar. Döner: görüntü sesi kullanıldı mı."""
    if not a.get("ortam_sesi", True):
        return False
    muzik = ses_oku(yol)
    iz = ortam_sesi(kaynak, a, len(muzik))
    if iz is None:
        return False
    rms = lambda q: np.sqrt(np.mean(q ** 2)) or 1e-9  # noqa: E731
    iz *= min(10 ** (-16 / 20) / rms(iz), 8)         # kısık kayıt yükseltilir, ama dip gürültüsü patlamasın (en çok +18 dB)
    k = muzik * min(1, rms(iz) * 10 ** (-12 / 20) / rms(muzik)) + iz    # müzik görüntü sesinin 12 dB altında
    k /= max(1.0, np.abs(k).max() / .95)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-", yol], input=k.astype(np.float32).tobytes(), check=True)
    return True


def main():
    p = argparse.ArgumentParser()
    p.add_argument("kaynak")
    p.add_argument("ayar")
    p.add_argument("cikti")
    p.add_argument("--kare")
    q = p.parse_args()
    with open(q.ayar, encoding="utf-8") as f:
        a = json.load(f)
    os.makedirs(q.cikti, exist_ok=True)
    kareler = plan(a)
    sure = len(kareler) / FPS
    if sure > 18:
        sys.exit(f"HATA: video {sure:.1f} sn, en fazla 18")
    kesme = [c["zaman"][0][0] for c in a["cekim"][1:]]
    et = Etiketler(a)
    with tempfile.TemporaryDirectory() as g:
        gor = Goruntu(*film_hazirla(q.kaynak, a, g), a)

        def ciz(i):
            t, im = i / FPS, gor.kare(*kareler[i])
            for k in kesme:                      # kesmede kısa beyaz geçiş
                if 0 <= t - k < .16:
                    im = Image.blend(im, Image.new("RGB", im.size, "white"), .6 * (1 - (t - k) / .16) ** 2)
            et.ciz(im, t)
            return im

        kp = a["kapak"]
        im = gor.kare(kp["kare"], *kp["kadraj"])
        et.ciz(im, 0, True)
        im.save(os.path.join(q.cikti, "kapak.jpg"), quality=93)
        if q.kare:
            for t in q.kare.split(","):
                ciz(min(len(kareler) - 1, int(float(t) * FPS))).save(os.path.join(q.cikti, f"kare_{float(t):05.2f}.jpg"), quality=93)
            return
        ses = os.path.join(g, "ses.wav")
        b = bulten_ritim.ses_yap(ses, sure, a["tohum"], [], a["muzik"])   # ses efekti yok (Atahan, 31 Aralık 2026)
        muzik_kutuphane.atif_yaz(b, q.cikti)
        print("Görüntü sesi:", "VAR (müzik altında)" if ses_karistir(ses, q.kaynak, a) else "YOK, yalnız müzik")
        f = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-i", ses, "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "17", "-preset", "slow", "-pix_fmt", "yuv420p",
                              "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-af", "loudnorm=I=-14:TP=-1.5",
                              "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-t", f"{sure:.3f}", "-movflags", "+faststart",
                              os.path.join(q.cikti, "video.mp4")], stdin=subprocess.PIPE)
        for i in range(len(kareler)):
            f.stdin.write(ciz(i).tobytes())
        f.stdin.close()
        if f.wait():
            sys.exit("HATA: video yazılamadı")
    print(f"{sure:.1f} sn ->", os.path.join(q.cikti, "video.mp4"))


if __name__ == "__main__":
    main()
