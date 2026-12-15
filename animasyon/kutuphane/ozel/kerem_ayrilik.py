# Habere özel tam video (15 Aralık 2026, Kerem Aktürkoğlu ayrılık iddiası). Elle haber, ~15.5 sn.
# Kullanım: python3 animasyon/kutuphane/ozel/kerem_ayrilik.py <klasör>   -> reel.mp4, kapak.jpg, story.jpg
# Hareket/ışık/kamera/ses kararları: elle-haber/2026-12-15-kerem-ayrilik/yonetim.md. Kulüp logosu çizilmez.
import math, os, random, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
sys.path.insert(0, os.path.join(KOK, "araclar"))
import hareket, muzik_uret, sahne_sesleri, sahneler

W, H, FPS, SURE = 1080, 1920, 30, 15.5
FD = "/usr/share/fonts/opentype/inter/"
def F(w, s): return ImageFont.truetype(FD + {"b": "Inter-Black.otf", "k": "Inter-Bold.otf", "n": "Inter-Medium.otf"}[w], s)
TUR = (247, 147, 30); BEYAZ = (245, 246, 248); LACI = (18, 24, 48)
def ease(x): return hareket.ease_out(x)
def lerp(a, b, t): return a + (b - a) * t
def geri_asma(x):  # hedefi biraz aşıp oturur
    x = max(0.0, min(1.0, x)); c = 1.4
    return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2

g = np.linspace(0, 1, H)[:, None]
zem = np.zeros((H, W, 3), np.uint8)
for i, (a, b) in enumerate(zip(LACI, (92, 44, 12))):
    zem[:, :, i] = (a + (b - a) * g).astype(np.uint8)
ZEM = Image.fromarray(zem).convert("RGBA")
ZEM.alpha_composite(Image.fromarray(hareket.isik_havuzu(W, H, 540, 880, guc=0.35, yaricap=0.5), "RGBA"))
m = hareket.odak_maskesi(W, H, 540, 880, 0.75, 0.55)
z = np.asarray(ZEM).copy(); z[..., :3] = (z[..., :3] * m[..., None]).astype(np.uint8)
ZEM = Image.fromarray(z, "RGBA")

def yazi(d, xy, t, f, renk=BEYAZ, anchor="la", alfa=1.0):
    if alfa <= 0: return
    d.text((xy[0] + 3, xy[1] + 4), t, font=f, fill=(0, 0, 0, int(140 * alfa)), anchor=anchor)
    d.text(xy, t, font=f, fill=tuple(renk[:3]) + (int(255 * alfa),), anchor=anchor)

def kelimeler(d, y, satirlar, f, t, bas, renk=BEYAZ, hiz=0.11):
    k = 0
    for s in satirlar:
        tam = d.textlength(s, font=f); cx = 540 - tam / 2
        for kel in s.split():
            p = ease((t - bas - k * hiz) / 0.3)
            if p > 0: yazi(d, (cx, y + 36 * (1 - p)), kel, f, renk, alfa=p)
            cx += d.textlength(kel + " ", font=f); k += 1
        y += f.size + 14

def kart(im, y, alfa=1.0):
    # kişi kartı: turuncu halka, içinde başsız omuz silueti (fotoğraf serbest kaynakta bulunamadı)
    k = Image.new("RGBA", (460, 460), (0, 0, 0, 0)); d = ImageDraw.Draw(k)
    d.ellipse((0, 0, 459, 459), fill=TUR)
    ic = Image.new("RGBA", (420, 420), (0, 0, 0, 0)); di = ImageDraw.Draw(ic)
    di.ellipse((0, 0, 419, 419), fill=(30, 40, 78, 255))
    di.ellipse((140, 80, 280, 220), fill=(120, 136, 190, 255)); di.ellipse((70, 250, 350, 560), fill=(120, 136, 190, 255))
    mk = Image.new("L", (420, 420), 0); ImageDraw.Draw(mk).ellipse((0, 0, 419, 419), fill=255)
    k.paste(ic, (20, 20), mk)
    if alfa < 1: k.putalpha(k.getchannel("A").point(lambda v: int(v * alfa)))
    im.alpha_composite(k, (310, int(y)))

SEG = [0.0, 4.2, 8.4, 12.0, SURE]
SAHNE1 = {"sahne": ["ayrilik"], "sahne_yazi": "İDDİA"}
SAHNE2 = {"sahne": ["futbol"]}
CUMLE = {1: ["Fotomaç iddia etti: Ocak'ta ayrılık", "seçeneği masada, teklif veren kulüp belli değil"],
         2: ["Fanatik'e göre ise teklif gelse bile", "ayrılmayı düşünmüyor"]}

def kare(t):
    im = ZEM.copy(); d = ImageDraw.Draw(im)
    s = max(i for i in range(4) if t >= SEG[i]); lt = t - SEG[s]; parca = SEG[s + 1] - SEG[s]
    a = ease(lt / 0.35) * (1 - ease((lt - (parca - 0.3)) / 0.3))
    if s == 0:
        y = lerp(1500, 600, geri_asma(lt / 0.9)); kart(im, y, min(1, lt / 0.3)); d = ImageDraw.Draw(im)
        kelimeler(d, 360, ["Kerem Aktürkoğlu", "Fenerbahçe'den gidiyor mu?"], F("b", 62), lt, 0.4)
        yazi(d, (540, 1110), "Fenerbahçe'nin kanat oyuncusu,", F("n", 40), TUR, "ma", ease((lt - 1.6) / 0.4) * a)
        yazi(d, (540, 1165), "eski Benfica futbolcusu", F("n", 40), TUR, "ma", ease((lt - 1.8) / 0.4) * a)
    elif s in (1, 2):
        h = SAHNE1 if s == 1 else SAHNE2
        sk = sahneler.ciz(h, lt, parca)
        if sk is not None:
            im.alpha_composite(sk, (60, 640)); d = ImageDraw.Draw(im)
        kelimeler(d, 1200, CUMLE[s], F("k", 44), lt, 0.5)
    else:
        yazi(d, (540, 560), "Henüz kesin değil", F("b", 80), BEYAZ, "ma", ease(lt / 0.5))
        yazi(d, (540, 700), "Resmi açıklama yok", F("b", 64), TUR, "ma", ease((lt - 0.6) / 0.5))
        yazi(d, (540, 850), "Fotomaç: ayrılık seçeneği masada", F("n", 40), BEYAZ, "ma", ease((lt - 1.2) / 0.4))
        yazi(d, (540, 915), "Fanatik: ayrılmayı düşünmüyor", F("n", 40), BEYAZ, "ma", ease((lt - 1.5) / 0.4))
        pb = ease((lt - 2.0) / 0.4)
        d.rounded_rectangle((300, 1030, 780, 1120), 16, fill=TUR + (int(255 * pb),))
        yazi(d, (540, 1075), "@sabahabertr", F("b", 50), BEYAZ, "mm", pb)
    d.rounded_rectangle((60, 250, 1020, 330), 12, fill=(12, 16, 34, 230)); d.rectangle((60, 250, 72, 330), fill=TUR)
    yazi(d, (96, 290), "SabaHaber", F("b", 40), anchor="lm")
    yazi(d, (996, 290), "SPOR · TRANSFER", F("k", 30), (120, 200, 255), "rm")
    d.rounded_rectangle((60, 1370, 1020, 1440), 14, fill=TUR + (235,))
    d.text((540, 1405), "Kesinleşmemiş söylentiler dolaşıyor", font=F("b", 38), fill=(20, 20, 30), anchor="mm")
    d.text((60, 1462), "Kaynak: Fotomaç, Fanatik (Halk TV)  ·  Temsili görüntü", font=F("n", 26), fill=(220, 224, 232))
    return im.convert("RGB")

def sesler():
    ev = [(0.3, "pop", 0.6), (0.9, "cizik", 0.4), (4.2, "cizik", 0.5), (8.4, "cizik", 0.5), (12.0, "cizik", 0.5),
          (12.5, "ping", 0.5), (14.0, "pop", 0.5)]
    for k, ad in ((1, "ayrilik"), (2, "futbol")):
        for o in sahneler.SES_OLAYLARI[ad](SEG[k + 1] - SEG[k]):
            if o[0] < SEG[k + 1] - SEG[k]: ev.append((o[0] + SEG[k],) + tuple(o[1:]))
    return ev

def karistir(yol):
    st, _ = muzik_uret.uret(SURE, "kerem-ayrilik-2026-12-15")
    st = st.astype(np.float64) * 0.55
    sr = muzik_uret.ORNEK; fx = np.zeros(st.shape[0]); rng = np.random.default_rng(5)
    for o in sesler():
        s = sahne_sesleri.uret(o[1], rng, o[3] if len(o) > 3 else None) * o[2]
        b = int(o[0] * sr); e = min(len(fx), b + len(s)); fx[b:e] += s[:e - b]
    st = st + fx[:, None] * 0.8
    st /= max(1.0, np.max(np.abs(st)) / 0.95)
    muzik_uret.yaz(yol, st)

if __name__ == "__main__":
    kl = sys.argv[1]
    if len(sys.argv) > 2 and sys.argv[2] == "kare":
        for x in sys.argv[3:]: kare(float(x)).save(f"/tmp/k{x}.jpg", quality=85)
        sys.exit()
    wav = "/tmp/kerem_muzik.wav"; karistir(wav)
    p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-i", wav, "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                          "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart",
                          os.path.join(kl, "reel.mp4")], stdin=subprocess.PIPE)
    for i in range(int(SURE * FPS)): p.stdin.write(kare(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    kare(1.6).save(os.path.join(kl, "kapak.jpg"), quality=92); kare(1.6).save(os.path.join(kl, "story.jpg"), quality=92)
