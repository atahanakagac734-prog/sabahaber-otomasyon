# Habere özel tam video örneği (15 Aralık 2026, Buffett vasiyeti). Bulutta /tmp/anim yolları kullanıldı;
# yeniden kullanırken fotoğraf yolunu, metinleri ve çıktı yolunu habere göre değiştir. Kaynak: AA.
import math, random, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, "/home/user/sabahaber-otomasyon/araclar")
import muzik_uret

W, H, FPS = 1080, 1920, 30
SURE = 18.0
N = int(SURE * FPS)
FD = "/usr/share/fonts/opentype/inter/"
def F(w, s): return ImageFont.truetype(FD + {"b": "Inter-Black.otf", "k": "Inter-Bold.otf", "n": "Inter-Medium.otf"}[w], s)
TUR = (247, 147, 30); ALTIN = (255, 196, 46); KOYU_ALTIN = (196, 132, 10); BEYAZ = (245, 246, 248); YESIL = (86, 170, 96)
LACI = (18, 24, 48)

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def lerp(a, b, t): return a + (b - a) * t

# zemin: lacivertten koyu turuncuya dikey geçiş
g = np.linspace(0, 1, H)[:, None]
zem = np.zeros((H, W, 3), np.uint8)
for i, (a, b) in enumerate(zip(LACI, (92, 44, 12))):
    zem[:, :, i] = (a + (b - a) * g).astype(np.uint8)
ZEMIN = Image.fromarray(zem).convert("RGBA")

foto = Image.open("/tmp/anim/buf.jpg").convert("RGB")
foto = foto.crop((180, 120, 1180, 1120)).resize((620, 620))
maske = Image.new("L", (620, 620), 0); ImageDraw.Draw(maske).ellipse((0, 0, 619, 619), fill=255)
FOTO = Image.new("RGBA", (620, 620)); FOTO.paste(foto, (0, 0), maske)
halka = Image.new("RGBA", (660, 660)); ImageDraw.Draw(halka).ellipse((0, 0, 659, 659), fill=TUR)
halka.alpha_composite(FOTO, (20, 20)); FOTO = halka

def yazi(d, xy, t, f, renk=BEYAZ, anchor="la", alfa=1.0, golge=True):
    if alfa <= 0: return
    r = tuple(renk[:3]) + (int(255 * alfa),)
    if golge: d.text((xy[0] + 3, xy[1] + 4), t, font=f, fill=(0, 0, 0, int(140 * alfa)), anchor=anchor)
    d.text(xy, t, font=f, fill=r, anchor=anchor)

def kelime_kelime(d, x, y, metin, f, t, bas, hiz=0.12, renk=BEYAZ, anchor="la"):
    # kelimeler sırayla aşağıdan kayarak gelir
    kel = metin.split(); cx = x
    tam = d.textlength(metin, font=f)
    if anchor == "ma": cx = x - tam / 2
    for i, k in enumerate(kel):
        p = ease((t - bas - i * hiz) / 0.3)
        if p > 0:
            yazi(d, (cx, y + 40 * (1 - p)), k, f, renk, alfa=p)
        cx += d.textlength(k + " ", font=f)

def para(d, cx, cy, r, aci, alfa=1.0):
    # dönen altın para: genişlik cos ile daralır
    w = max(3, abs(math.cos(aci)) * r)
    a = int(255 * alfa)
    d.ellipse((cx - w, cy - r, cx + w, cy + r), fill=KOYU_ALTIN + (a,))
    w2 = max(2, w - r * 0.12)
    d.ellipse((cx - w2, cy - r * 0.88, cx + w2, cy + r * 0.88), fill=ALTIN + (a,))
    if w > r * 0.45:
        d.text((cx, cy), "$", font=F("b", int(r * 1.1)), fill=KOYU_ALTIN + (a,), anchor="mm")

def banknot(im, cx, cy, aci, alfa):
    b = Image.new("RGBA", (170, 80))
    bd = ImageDraw.Draw(b)
    bd.rounded_rectangle((0, 0, 169, 79), 8, fill=(70, 140, 80, 255), outline=(200, 235, 200, 255), width=4)
    bd.ellipse((60, 14, 110, 66), outline=(200, 235, 200, 255), width=4)
    bd.text((85, 40), "$", font=F("b", 34), fill=(220, 245, 220, 255), anchor="mm")
    b = b.rotate(aci, expand=True, resample=Image.BICUBIC)
    if alfa < 1:
        al = b.getchannel("A").point(lambda v: int(v * alfa)); b.putalpha(al)
    im.alpha_composite(b, (int(cx - b.width / 2), int(cy - b.height / 2)))

ZEM_Y = 1370  # paraların düştüğü "yer"
rnd = random.Random(7)
def yagmur(bas, sayi, tohum):
    r = random.Random(tohum); L = []
    for i in range(sayi):
        L.append(dict(x=(r.uniform(80, 220) if i % 2 else r.uniform(860, 1000)), t0=bas + r.uniform(0, 1.6), v=r.uniform(0.9, 1.3),
                      r=r.uniform(26, 44), w=r.uniform(5, 11), tip="para" if r.random() < 0.65 else "not",
                      rot=r.uniform(-200, 200)))
    return L
YAGMUR1 = yagmur(4.2, 26, 1)
YAGMUR2 = yagmur(12.6, 30, 2)

def yagmur_ciz(im, d, t, L):
    for p in L:
        dt = t - p["t0"]
        if dt < 0: continue
        dus = 0.5 * 2600 * dt * dt * p["v"] - 120
        y = dus
        alfa = 1.0
        if y >= ZEM_Y:
            # yere çarptı: küçük sekme, sonra kaybolur
            tc = math.sqrt((ZEM_Y + 120) / (0.5 * 2600 * p["v"]))
            s = dt - tc
            y = ZEM_Y - max(0, 90 * math.sin(min(math.pi, s * 7))) * math.exp(-s * 2)
            alfa = max(0, 1 - s / 0.9)
            if alfa <= 0: continue
        if p["tip"] == "para":
            para(d, p["x"], y, p["r"], dt * p["w"], alfa)
        else:
            banknot(im, p["x"], y, p["rot"] * dt, alfa)

def insan(d, cx, cy, s, renk, alfa=1.0):
    a = int(255 * alfa)
    d.ellipse((cx - 14 * s, cy - 50 * s, cx + 14 * s, cy - 22 * s), fill=renk + (a,))
    d.rounded_rectangle((cx - 20 * s, cy - 18 * s, cx + 20 * s, cy + 22 * s), int(10 * s), fill=renk + (a,))

def sayac(deger, birim):
    return f"{deger:,.0f}".replace(",", ".") + " " + birim

ATIF = "Fotoğraf: Mark Hirschey / Wikimedia Commons, CC BY-SA 2.0"

def kare(t):
    im = ZEMIN.copy()
    d = ImageDraw.Draw(im)

    # 1. sahne: fotoğraf + başlık (0-4.2 sn)
    if t < 4.6:
        p = ease(t / 0.8); cik = ease((t - 3.9) / 0.6)
        y = lerp(-700, 400, p) - 900 * cik
        im.alpha_composite(FOTO, (210, int(y)))
        d = ImageDraw.Draw(im)
        a = 1 - cik
        if a > 0:
            kelime_kelime(d, 540, 1120, "Buffett'ın vasiyeti", F("b", 78), t, 0.7, anchor="ma")
            kelime_kelime(d, 540, 1215, "ortaya çıktı", F("b", 78), t, 1.0, renk=TUR, anchor="ma")
            yazi(d, (540, 1340), "ABD basınına göre Nebraska'da mahkemeye sunuldu", F("n", 34), anchor="ma", alfa=a * ease((t - 1.8) / 0.5))
    # 2. sahne: para yağmuru + asistan ve finans direktörü (4.2-8.6)
    if 4.2 <= t < 8.8:
        yagmur_ciz(im, d, t, YAGMUR1); d = ImageDraw.Draw(im)
        lt = t - 4.2; a = 1 - ease((t - 8.3) / 0.4)
        yazi(d, (540, 470), "Uzun yıllardır asistanı olan", F("k", 44), anchor="ma", alfa=a * ease(lt / 0.4))
        yazi(d, (540, 530), "Debbie Bosanek'e", F("k", 44), TUR, anchor="ma", alfa=a * ease(lt / 0.4))
        v = 3_000_000 * ease((lt - 0.4) / 1.4)
        yazi(d, (540, 640), sayac(v, "$"), F("b", 120), ALTIN, anchor="ma", alfa=a * ease((lt - 0.3) / 0.3))
        yazi(d, (540, 900), "Finans direktörü", F("k", 44), anchor="ma", alfa=a * ease((lt - 2.0) / 0.4))
        yazi(d, (540, 960), "Marc Hamburg'a", F("k", 44), TUR, anchor="ma", alfa=a * ease((lt - 2.0) / 0.4))
        v2 = 2_000_000 * ease((lt - 2.4) / 1.2)
        yazi(d, (540, 1070), sayac(v2, "$"), F("b", 120), ALTIN, anchor="ma", alfa=a * ease((lt - 2.3) / 0.3))
    # 3. sahne: 24 çalışan, her birine para düşer (8.6-12.8)
    if 8.6 <= t < 13.0:
        lt = t - 8.6; a = 1 - ease((t - 12.5) / 0.4)
        yazi(d, (540, 430), "Genel merkezde en az 6 aydır", F("k", 46), anchor="ma", alfa=a * ease(lt / 0.4))
        yazi(d, (540, 495), "çalışan yaklaşık 24 kişiye", F("k", 46), anchor="ma", alfa=a * ease(lt / 0.4))
        for i in range(24):
            sx, sy = 150 + (i % 6) * 156, 760 + (i // 6) * 150
            gp = ease((lt - 0.3 - i * 0.05) / 0.3)
            if gp <= 0: continue
            insan(d, sx, sy + 30 * (1 - gp), 1.5, (200, 210, 235), a * gp)
            pt = lt - 1.0 - i * 0.06
            if pt > 0:
                py = min(sy - 110, -80 + 0.5 * 3000 * pt * pt)
                para(d, sx, py, 24, pt * 9, a)
        yazi(d, (540, 1330), "kişi başı en az 100 bin $", F("b", 70), ALTIN, anchor="ma", alfa=a * ease((lt - 1.8) / 0.4))
    # 4. sahne: aile (12.6-16)
    if 12.6 <= t < 16.2:
        yagmur_ciz(im, d, t, YAGMUR2); d = ImageDraw.Draw(im)
        lt = t - 12.6; a = 1 - ease((t - 15.8) / 0.4)
        yazi(d, (540, 430), "Ailesine de pay ayrıldı", F("k", 48), anchor="ma", alfa=a * ease(lt / 0.4))
        # büyüyen sütunlar
        sut = [("Eşi", 100, "~100 milyon $"), ("3 çocuğu", 20, "20'şer milyon $")]
        for i, (ad, deg, et) in enumerate(sut):
            x0 = 230 + i * 380; p = ease((lt - 0.4 - i * 0.4) / 1.0)
            h = 520 * deg / 100 * p
            if p > 0:
                d.rounded_rectangle((x0, 1260 - h, x0 + 240, 1260), 14, fill=ALTIN + (int(255 * a),))
                yazi(d, (x0 + 120, 1280), ad, F("k", 44), anchor="ma", alfa=a)
                yazi(d, (x0 + 120, 1260 - h - 70), et, F("b", 40), anchor="ma", alfa=a * ease((lt - 1.2 - i * 0.4) / 0.3))
    # 5. sahne: kapanış (15.8-18)
    if t >= 15.8:
        lt = t - 15.8; a = ease(lt / 0.4)
        im.alpha_composite(FOTO.resize((330, 330)), (375, 420))
        d = ImageDraw.Draw(im)
        yazi(d, (540, 820), "Buffett 1 Aralık'ta", F("k", 52), anchor="ma", alfa=a)
        yazi(d, (540, 885), "96 yaşında hayatını kaybetti", F("k", 52), anchor="ma", alfa=a)
        yazi(d, (540, 990), "Serveti: yaklaşık 157 milyar $", F("b", 56), ALTIN, anchor="ma", alfa=ease((lt - 0.4) / 0.4))
        d.rounded_rectangle((300, 1150, 780, 1240), 16, fill=TUR + (int(255 * ease((lt - 0.8) / 0.3)),))
        yazi(d, (540, 1195), "@sabahabertr", F("b", 50), anchor="mm", alfa=ease((lt - 0.8) / 0.3), golge=False)
    d = ImageDraw.Draw(im)
    # üst şerit
    d.rounded_rectangle((60, 250, 1020, 330), 12, fill=(12, 16, 34, 230))
    d.rectangle((60, 250, 72, 330), fill=TUR)
    yazi(d, (96, 290), "SabaHaber", F("b", 40), anchor="lm", golge=False)
    yazi(d, (996, 290), "EKONOMİ · DÜNYA", F("k", 30), (120, 200, 255), anchor="rm", golge=False)
    # alt satır
    yazi(d, (60, 1450), "Kaynak: AA", F("n", 28), (220, 224, 232), golge=False)
    yazi(d, (60, 1488), ATIF, F("n", 24), (200, 204, 212), golge=False)
    return im.convert("RGB")

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "kare":
        for s in sys.argv[2:]:
            kare(float(s)).save(f"/tmp/anim/k{s}.jpg", quality=85)
        sys.exit()
    st, _ = muzik_uret.uret(SURE, "buffett-2026-12-15")
    st *= 0.7
    muzik_uret.yaz("/tmp/anim/muzik.wav", st)
    out = sys.argv[1]
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", "/tmp/anim/muzik.wav", "-c:v", "libx264", "-preset", "medium",
                          "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-shortest",
                          "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    for i in range(N):
        p.stdin.write(kare(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    kare(1.9).save(out.replace("reel.mp4", "kapak.jpg"), quality=92)
