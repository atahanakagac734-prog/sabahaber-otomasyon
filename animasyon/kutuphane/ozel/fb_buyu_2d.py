# Habere özel tam video (15 Aralık 2026): Fenerbahçe stadında büyü iddiası, 2D animasyon (Buffett örneğiyle aynı tarz).
# Kullanım: python3 fb_buyu_2d.py <ses_klasoru> <cikti_klasoru>   (ses_klasoru: s1.wav..s6.wav anlatım dosyaları)
# Kaynak: TV100, Mynet (Serdar Ali Çelikler, NEO Spor yayını). Tek kaynaklı iddia; videoda "iddia" yazar.
import json, math, os, random, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from multiprocessing import Pool
sys.path.insert(0, "/home/user/sabahaber-otomasyon/araclar")
import muzik_uret, sahne_sesleri

W, H, FPS = 1080, 1920, 30
SESD = sys.argv[1] if len(sys.argv) > 1 else "/tmp/fb/ses"
CIK = sys.argv[2] if len(sys.argv) > 2 else "/tmp/fb2"
FD = "/usr/share/fonts/opentype/inter/"
def F(w, s): return ImageFont.truetype(FD + {"b": "Inter-Black.otf", "k": "Inter-Bold.otf", "n": "Inter-Medium.otf"}[w], s)
TUR = (247, 147, 30); BEYAZ = (245, 246, 248); MOR = (170, 70, 255); YESIL = (70, 230, 110); SARI = (255, 205, 40); LACI = (14, 20, 46)

def sure_wav(p):
    w = wave.open(p); return w.getnframes() / w.getframerate()
L = [sure_wav(f"{SESD}/s{i}.wav") for i in range(1, 7)]
T = [0.3]
for d in L[:-1]: T.append(T[-1] + d + 0.35)
END = T[-1] + L[-1] + 1.2
N = int(END * FPS) + 1

def ease(x): x = max(0., min(1., x)); return 1 - (1 - x) ** 3
def eio(x): x = max(0., min(1., x)); return 2 * x * x if x < .5 else 1 - (-2 * x + 2) ** 2 / 2
def eback(x):
    x = max(0., min(1., x)); c1 = 1.9; return 1 + (c1 + 1) * (x - 1) ** 3 + c1 * (x - 1) ** 2
def lerp(a, b, t): return a + (b - a) * t
def win(t, a, b):
    if t < a or t > b: return 0
    return min(ease((t - a) / .3), ease((b - t) / .25))

GY = 1290  # ayakların bastığı çizgi
SPOT = (800, GY + 8)
BURST = T[4] + .4

# ---- hoca yolu
WP = [(0, -170), (T[1] - 1.2, -170), (T[2] + .2, 230), (T[2] + 2.0, 360), (T[2] + 3.6, 360), (T[3] + 1.6, 470), (END + 1, 470)]
def hx(t):
    i = 0
    while i < len(WP) - 2 and t > WP[i + 1][0]: i += 1
    a, b = WP[i], WP[i + 1]
    return lerp(a[1], b[1], eio((t - a[0]) / (b[0] - a[0])))
STEPS = []
def adim_zamanlari():
    last = 0; o = []
    for k in range(int(END * 60)):
        t = k / 60; p = math.floor(hx(t) / 46)
        if p != last and abs(hx(t + .02) - hx(t - .02)) > .4: o.append(t)
        last = p
    return o

# ---- sabit arka plan: gece stadı
def glow(r, renk, guc=1.0):
    s = int(r * 2); y, x = np.mgrid[0:s, 0:s]; d = np.hypot(x - r, y - r) / r
    a = np.clip(1 - d, 0, 1) ** 2 * guc
    im = np.zeros((s, s, 4), np.uint8); im[..., 0], im[..., 1], im[..., 2] = renk; im[..., 3] = (a * 255).astype(np.uint8)
    return Image.fromarray(im, "RGBA")
G_MOR = glow(260, MOR, .95); G_YES = glow(260, YESIL, .9); G_SARI = glow(420, (255, 200, 110), .5)

def arka_plan():
    g = np.linspace(0, 1, H)[:, None]; zem = np.zeros((H, W, 3), np.uint8)
    for i, (a, b) in enumerate(zip(LACI, (46, 30, 40))): zem[:, :, i] = (a + (b - a) * g).astype(np.uint8)
    im = Image.fromarray(zem).convert("RGBA"); d = ImageDraw.Draw(im); r = random.Random(5)
    # tribün: sarı-lacivert seyirci
    for row in range(9):
        y0 = 640 + row * 62
        d.rectangle((0, y0, W, y0 + 62), fill=(16 + row * 3, 24 + row * 3, 70 + row * 4, 255))
        for k in range(46):
            x = k * 24 + (row % 2) * 12 + r.randint(-3, 3); c = r.random()
            col = SARI if c < .45 else ((235, 235, 240) if c < .62 else (30, 40, 110))
            col = tuple(int(v * (.5 + .08 * row)) for v in col)
            d.ellipse((x, y0 + 12, x + 15, y0 + 27), fill=col + (255,)); d.rectangle((x + 1, y0 + 27, x + 14, y0 + 48), fill=col + (255,))
    # projektör direkleri
    for x in (90, 990):
        d.rectangle((x - 9, 380, x + 9, 760), fill=(40, 46, 66, 255)); d.rectangle((x - 60, 330, x + 60, 385), fill=(255, 248, 225, 255))
        im.alpha_composite(G_SARI, (x - 420, 340 - 420 + 40))
    # saha: çim şeritleri
    d.rectangle((0, 1180, W, H), fill=(22, 90, 40, 255))
    for k in range(-1, 8):
        d.polygon([(k * 170, 1180), (k * 170 + 85, 1180), (k * 170 + 85 - 260 + (k - 3) * 40, 1500), (k * 170 - 260 + (k - 3) * 40, 1500)], fill=(26, 104, 46, 255))
    d.rectangle((0, 1180, W, 1186), fill=(235, 240, 235, 255))
    d.ellipse((330, 1330, 750, 1440), outline=(235, 240, 235, 255), width=5)
    return im
BG = arka_plan()

# ---- karakter
def uzuv(d, p, aci, boy, w, renk):
    q = (p[0] + math.sin(aci) * boy, p[1] + math.cos(aci) * boy)
    d.line([p, q], fill=renk, width=int(w)); d.ellipse((q[0] - w / 2, q[1] - w / 2, q[0] + w / 2, q[1] + w / 2), fill=renk)
    return q
COAT = (52, 56, 74, 255); COAT2 = (36, 40, 56, 255); PANT = (30, 32, 44, 255); SKIN = (222, 165, 130, 255)
def hoca_ciz(d, x, t, GY=GY):
    v = abs(hx(t + .03) - hx(t - .03)) / .06; yur = min(1., v / 160)
    ph = hx(t) / 46 * math.pi
    bob = abs(math.sin(ph)) * 9 * yur
    pray = eio((t - (T[2] + 1.4)) / .5) * (1 - eio((t - (T[2] + 3.4)) / .5))
    dig = eio((t - (T[3] + 3.2)) / .6) * (1 - eio((t - (T[4] + .9)) / .6))
    shrug = eio((t - (T[5] + .6)) / .5)
    yb = GY - bob; hip = (x, yb - 190); lean = dig * .28
    sh = (hip[0] + math.sin(lean) * 130, hip[1] - math.cos(lean) * 130)
    for s in (-1, 1):  # bacaklar
        a = math.sin(ph + (0 if s > 0 else math.pi)) * .65 * yur
        q = uzuv(d, (hip[0], hip[1]), a, 100, 34, PANT); uzuv(d, q, a * .3 + max(0, -a) * .5, 92, 30, PANT)
        d.ellipse((q[0] - 20 + a * 60, yb - 14, q[0] + 38 + a * 60, yb + 6), fill=(18, 18, 24, 255)) if False else None
    d.ellipse((x - 40, GY - 6, x + 50, GY + 14), fill=(0, 0, 0, 70))
    # arka kol
    ab = lerp(-math.sin(ph) * .7 * yur, 2.55, pray); ab = lerp(ab, .35, dig); ab = lerp(ab, 1.5, shrug)
    uzuv(d, (sh[0], sh[1] + 10), ab, 120, 28, COAT2)
    # gövde
    d.rounded_rectangle((min(hip[0], sh[0]) - 50, sh[1] - 12, max(hip[0], sh[0]) + 50, hip[1] + 22), 34, fill=COAT)
    # baş
    hd = (sh[0] + math.sin(lean) * 30 + 6, sh[1] - 56)
    d.ellipse((hd[0] - 46, hd[1] - 46, hd[0] + 46, hd[1] + 46), fill=SKIN)
    d.rounded_rectangle((hd[0] - 50, hd[1] - 60, hd[0] + 44, hd[1] - 22), 14, fill=(235, 232, 225, 255))  # takke
    d.ellipse((hd[0] + 14, hd[1] - 12, hd[0] + 24, hd[1] - 2), fill=(30, 24, 20, 255))
    d.arc((hd[0] + 4, hd[1] + 6, hd[0] + 34, hd[1] + 26), 20, 160, fill=(120, 60, 50, 255), width=4)
    # ön kol + dedektör
    af = lerp(math.sin(ph) * .7 * yur + .35, 2.55, pray); af = lerp(af, .55, dig); af = lerp(af, 1.7, shrug)
    hand = uzuv(d, (sh[0], sh[1] + 10), af, 120, 28, COAT)
    sweep = math.sin(t * 3) * .12 * yur
    rod = lerp(1.15 + sweep + dig * .4, 3.0, pray); rod = lerp(rod, 1.0, shrug)
    q = (hand[0] + math.sin(rod) * 190, hand[1] + math.cos(rod) * 190)
    d.line([hand, q], fill=(205, 208, 215, 255), width=9)
    dx, dy = q
    d.ellipse((dx - 56, dy - 12, dx + 56, dy + 12), fill=(245, 190, 40, 255)); d.ellipse((dx - 40, dy - 6, dx + 40, dy + 6), fill=(255, 225, 120, 255))
    near = max(0., min(1., (t - T[3]) / 2.6)); rate = lerp(1.5, 12, near)
    on = ((t * rate) % 1) < .5 and T[3] - 1 < t < T[4] + .5
    c = (255, 60, 40, 255) if on else (90, 20, 20, 255)
    mx = lerp(hand[0], q[0], .25); my = lerp(hand[1], q[1], .25)
    d.ellipse((mx - 9, my - 9, mx + 9, my + 9), fill=c)
    return q, on

def spark(im, x, y, r, G):
    if r < 2: return
    g = G.resize((int(r * 2), int(r * 2)), Image.BILINEAR); im.alpha_composite(g, (int(x - r), int(y - r)))

def sahne(t):
    im = BG.copy(); d = ImageDraw.Draw(im)
    x = hx(t)
    # tek ışık odağı: hocanın etrafında sıcak havuz
    spark(im, x + 60, GY - 150, 380, G_SARI)
    # büyü noktası
    act = eio((t - (T[3] + 1.6)) / 1.8)
    if t < BURST and act > 0:
        pulse = 1 + .12 * math.sin(t * 7); spark(im, SPOT[0], SPOT[1] - 30, 260 * act * pulse, G_MOR)
        for k in range(3):  # bip halkaları
            ph = (t * 1.6 + k / 3) % 1
            r = 40 + 200 * ph; d.ellipse((SPOT[0] - r, SPOT[1] - r * .22, SPOT[0] + r, SPOT[1] + r * .22), outline=MOR + (int(200 * (1 - ph) * act),), width=5)
    elif t >= BURST:
        tt = t - BURST; a = max(0, 1 - tt / 3.2)
        if a > 0: spark(im, SPOT[0], SPOT[1] - 30, (200 + tt * 90), G_YES)
    # paket (materyal)
    pk = eback((t - (T[3] + 3.4)) / .5) * (1 if t < BURST else max(0, 1 - (t - BURST) / .12))
    if pk > .01:
        s = pk; d.rounded_rectangle((SPOT[0] - 38 * s, SPOT[1] - 60 * s, SPOT[0] + 38 * s, SPOT[1]), 10, fill=(52, 14, 74, 255), outline=MOR + (255,), width=4)
        d.line([(SPOT[0], SPOT[1] - 60 * s), (SPOT[0], SPOT[1])], fill=MOR + (255,), width=4)
    # hoca
    SC = 1.45; LY = 560; lay = Image.new("RGBA", (800, 620), (0, 0, 0, 0))
    q, on = hoca_ciz(ImageDraw.Draw(lay), 400, t, LY)
    big = lay.resize((int(800 * SC), int(620 * SC)), Image.BILINEAR)
    im.alpha_composite(big, (int(x - 400 * SC), int(GY - LY * SC)))
    d = ImageDraw.Draw(im); q = (x + (q[0] - 400) * SC, GY + (q[1] - LY) * SC)
    if on: spark(im, q[0], q[1], 40, glow(60, (255, 70, 40), 1.0))
    # büyü orbları
    for i in range(14):
        a0 = i / 14 * 6.283
        if act > 0 and t < BURST:
            ang = a0 + t * (1 + 3 * act); rad = 80 + 90 * ((i % 4) / 4) + 60 * (1 - act)
            yy = SPOT[1] - 40 - ((i * .37 + t * .5 * act) % 1.6) * 240 * act
            r = (9 + 6 * ((i % 3) / 3)) * act
            ox, oy = SPOT[0] + math.cos(ang) * rad, yy + math.sin(ang) * rad * .18
            spark(im, ox, oy, r * 3, G_MOR); d.ellipse((ox - r, oy - r, ox + r, oy + r), fill=(245, 210, 255, 255))
        elif BURST <= t < BURST + 1.0:
            tt = (t - BURST) / 1.0; dd = 520 * (1 - (1 - tt) ** 3)
            ox = SPOT[0] + math.cos(a0) * dd; oy = SPOT[1] - 60 - abs(math.sin(a0)) * dd * .9
            r = 16 * (1 - tt * tt); 
            if r > 1: spark(im, ox, oy, r * 3, G_MOR); d.ellipse((ox - r, oy - r, ox + r, oy + r), fill=(250, 230, 255, 255))
    if BURST < t < BURST + .35:
        k = (t - BURST) / .35
        for i in range(16):
            a = i / 16 * 6.283; r0 = 60 + 360 * ease(k); r1 = r0 + 90 * (1 - k)
            d.line([(SPOT[0] + math.cos(a) * r0, SPOT[1] - 80 + math.sin(a) * r0 * .7), (SPOT[0] + math.cos(a) * r1, SPOT[1] - 80 + math.sin(a) * r1 * .7)], fill=(255, 255, 255, int(255 * (1 - k))), width=8)
    # yeşil parıltılar (temizlendi)
    if BURST + .5 < t < BURST + 3.6:
        for i in range(14):
            tt = (t - BURST - .5 - i * .05) / 2.0
            if tt < 0 or tt > 1: continue
            a = i * 2.4 + tt * 3; r = 40 + 90 * tt + 40 * ((i % 3) / 3)
            ox = SPOT[0] + math.cos(a) * r; oy = SPOT[1] - 30 - tt * 330; s = 8 * math.sin(math.pi * tt) + 1
            spark(im, ox, oy, s * 3, G_YES); d.ellipse((ox - s, oy - s, ox + s, oy + s), fill=(210, 255, 220, 255))
    # nazar boncuğu
    nz = eback((t - (T[4] + 4.4)) / .6)
    if nz > .01:
        cx, cy = 210, 960 + 12 * math.sin(t * 2.6); sw = math.sin(t * 2.2) * 4
        for rr, col in ((120, (20, 50, 190)), (92, (245, 245, 245)), (64, (80, 170, 255)), (32, (10, 10, 20))):
            r = rr * nz; d.ellipse((cx - r + sw, cy - r, cx + r + sw, cy + r), fill=col + (255,))
        d.ellipse((cx - 70 * nz, cy - 110 * nz, cx - 30 * nz, cy - 90 * nz), fill=(255, 255, 255, 120))
    # yavaş kamera: odağa yaklaşma
    p = eio(t / END); s = 1 + .07 * p
    fx = lerp(W / 2, 540, .5); fy = 1050
    cw, ch = W / s, H / s; x0 = min(max(fx - cw / 2, 0), W - cw); y0 = min(max(fy - ch / 2, 0), H - ch)
    return im.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((W, H), Image.BILINEAR)

def yazi(d, xy, t, f, renk=BEYAZ, anchor="mm", alfa=1.0, golge=True):
    if alfa <= 0: return
    if golge: d.text((xy[0] + 3, xy[1] + 5), t, font=f, fill=(0, 0, 0, int(150 * alfa)), anchor=anchor)
    d.text(xy, t, font=f, fill=tuple(renk[:3]) + (int(255 * alfa),), anchor=anchor, stroke_width=5, stroke_fill=(10, 12, 30, int(255 * alfa)))

def kare(f):
    t = f / FPS; im = sahne(t); d = ImageDraw.Draw(im)
    def blok(satirlar, a0, b0, y, size, renk=BEYAZ):
        a = win(t, a0, b0)
        if a <= 0: return
        dy = int((1 - ease((t - a0) / .3)) * 40)
        for i, s in enumerate(satirlar): yazi(d, (540, y + i * size * 1.2 + dy), s, F("b", size), renk, alfa=a)
    blok(["Statta büyü var mı diye", "hoca çağırdılar"], .1, T[1] + .3, 440, 74)
    a = win(t, T[1] + 1.0, T[2] - .1)
    if a > 0:
        dy = int((1 - ease((t - T[1] - 1.0) / .3)) * 40)
        yazi(d, (540, 440 + dy), "Serdar Ali Çelikler", F("b", 76), alfa=a)
        yazi(d, (540, 530 + dy), "Spor yorumcusu, NEO Spor yayınında iddia etti", F("n", 34), (255, 190, 60), alfa=a)
    blok(["Hoca stadı gezdi,", "dualar okudu"], T[2] + .2, T[3] - .1, 440, 74)
    blok(["Bir noktada büyü", "olduğunu söyledi"], T[3] + .1, T[4] - .1, 440, 74)
    blok(["İmha edildi,", "kurban kesildi"], T[4] + .3, T[5] - .1, 440, 74)
    a = win(t, T[4] + .5, T[5] - .1)
    if a > 0: yazi(d, (540, 650), "(iddiaya göre)", F("n", 38), (255, 190, 60), alfa=a)
    blok(["Kulüpten açıklama yok"], T[5] + .1, END, 440, 64)
    a = win(t, T[5] + .6, END)
    if a > 0:
        s = 1 + .2 * (1 - ease((t - T[5] - .6) / .35)); yazi(d, (540, 620), "İDDİA", F("b", int(150 * s)), TUR, alfa=a)
    # üst şerit + alt satır (Buffett örneğiyle aynı)
    d.rounded_rectangle((60, 250, 1020, 330), 12, fill=(12, 16, 34, 230)); d.rectangle((60, 250, 72, 330), fill=TUR)
    d.text((96, 290), "SabaHaber", font=F("b", 40), fill=BEYAZ + (255,), anchor="lm")
    d.text((996, 290), "SPOR · İDDİA", font=F("k", 30), fill=(120, 200, 255, 255), anchor="rm")
    d.text((60, 1450), "Kaynak: TV100, Mynet · Temsili animasyon", font=F("n", 28), fill=(220, 224, 232, 255), anchor="la")
    if BURST <= t < BURST + .25:
        im.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(190 * (1 - (t - BURST) / .25)))))
    return im.convert("RGB")

def isle(f):
    kare(f).save(f"{CIK}/fr/f{f:04d}.jpg", quality=93)

def ses_uret():
    sr = muzik_uret.ORNEK; n = int(sr * (END + .3)); y = np.zeros(n); rng = np.random.default_rng(4)
    def ekle(t, s, g=1.0):
        i = int(t * sr)
        if i < 0 or i >= n: return
        s = np.asarray(s)[:n - i]; y[i:i + len(s)] += s * g
    st, _ = muzik_uret.uret(END + .3, "fb-buyu-2026-12-15"); st = np.asarray(st); st = st.mean(axis=1) if st.ndim == 2 else st; m = np.zeros(n); m[:min(n, len(st))] = st[:n]
    vo = np.zeros(n)
    for i, t in enumerate(T):
        w = wave.open(f"{SESD}/s{i+1}.wav"); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.; r = w.getframerate()
        if r != sr: a = np.interp(np.arange(int(len(a) * sr / r)) / sr * r, np.arange(len(a)), a)
        j = int(t * sr); vo[j:j + len(a)] += a[:n - j] * 1.4
    for s in adim_zamanlari(): ekle(s, sahne_sesleri.uret("adim", rng), .7)
    t_ = T[3] - 1
    while t_ < T[4] + .3:
        near = min(1, max(0, (t_ - T[3]) / 2.6)); ekle(t_, sahne_sesleri.uret("bip", rng), .5); t_ += .5 / (1 + near * 7) + .05
    ekle(T[3] + 1.6, sahne_sesleri.uret("yukari", rng), .7); ekle(T[3] + 3.4, sahne_sesleri.uret("pop", rng), .9)
    ekle(BURST, sahne_sesleri.uret("pat", rng), 1.0); ekle(BURST, sahne_sesleri.uret("kapi", rng), .8)
    for i in range(6): ekle(BURST + .5 + i * .13, sahne_sesleri.uret("ping", rng), .3)
    ekle(T[4] + 1.8, sahne_sesleri.uret("ping", rng), .6); ekle(T[4] + 4.4, sahne_sesleri.uret("pop", rng), 1.0)
    ekle(T[5] + .6, sahne_sesleri.uret("damga", rng), 1.0); ekle(T[2] + 3.3, sahne_sesleri.uret("cizik", rng), .6)
    for t in (T[1] + .5, T[3] + .3, T[4] + 2.6): ekle(t, sahne_sesleri.uret("cizik", rng), .5)
    env = np.convolve(np.abs(vo), np.ones(2205) / 2205, "same"); duck = 1 - .6 * np.clip(env * 8, 0, 1)
    mix = (m * .38 + y * .9) * duck + vo
    mix = np.tanh(mix * .9); mix *= np.minimum(1, (END + .3 - np.arange(n) / sr) / .5)
    muzik_uret.yaz(f"{CIK}/ses.wav", np.stack([mix, mix], axis=1))

if __name__ == "__main__":
    os.makedirs(f"{CIK}/fr", exist_ok=True)
    if len(sys.argv) > 3 and sys.argv[3] == "kare":
        for s in sys.argv[4:]: kare(int(float(s) * FPS)).save(f"{CIK}/k{s}.jpg", quality=88)
        sys.exit()
    json.dump({"T": T, "END": END}, open(f"{CIK}/cfg.json", "w"))
    ses_uret()
    with Pool(4) as p: p.map(isle, range(N), chunksize=8)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", f"{CIK}/fr/f%04d.jpg", "-i", f"{CIK}/ses.wav", "-vf", "format=yuv420p",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", f"{CIK}/reel.mp4"], check=True)
    kare(int((T[4] + 5.6) * FPS)).save(f"{CIK}/kapak.jpg", quality=92)
