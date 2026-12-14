#!/usr/bin/env python3
"""
elle_post.py - Atahan'ın elle verdiği tek haber için 1080x1350 tek fotoğraflı post görseli üretir.

Bu araç SADECE elle verilen haberler içindir; rutin Reel bülteni (haber_video.py) ile karıştırılmaz.
Görsel tamamen kodla (Python + Pillow) çizilir; Higgsfield gibi kredi harcayan üretim araçları kullanılmaz.

Fotoğraf varsa (foto_bul.py ile bulunmuş serbest lisanslı bir fotoğraf) üst kısımda fotoğraf, altta haber yazısı
olur ve fotoğrafın atıf satırı görselin üstüne küçük yazılır. Fotoğraf yoksa sade tasarım kart çıkar.

Kullanım (depo klasöründe):
  python3 araclar/elle_post.py elle-haber/2026-12-14-kigili/post.json

post.json:
{
  "baslik": "Abdullah Kiğılı",              (en fazla 40 karakter, büyük yazı)
  "ust_bilgi": "1943 · 2026",               (isteğe bağlı, turuncu kısa satır)
  "ozet": "Kiğılı Yönetim Kurulu Başkanı ... hayatını kaybetti.",   (en fazla 160 karakter)
  "alt_not": "Ailesine ve yakınlarına başsağlığı diliyoruz.",        (isteğe bağlı, en fazla 70 karakter)
  "sessiz": true,                           (isteğe bağlı: vefat gibi üzücü haberlerde Reel'de hareketli müzik
                                             yerine sessizlik olur)
  "foto": "foto.jpg"                        (isteğe bağlı: post.json ile aynı klasörde, foto_bul.py çıktısı;
                                             yanındaki foto.json'dan atıf satırı otomatik okunur)
}

Çıktı: aynı klasöre gorsel.jpg, Story için 1080x1920 story.jpg ve kısa Reel için reel.mp4 (~9 sn, post görseli
bulanık zemin üstünde yavaşça yakınlaşır, muzik_uret.py ile kodla üretilmiş müzik) + kapak.jpg (Reel kapağı).
Takipçi azken tekli haberler Reel olarak paylaşılır (Atahan'ın kararı, 14 Aralık 2026). Fotoğraf kullanıldıysa atıf satırı ekrana da yazılır; açıklamaya
(aciklama.txt) "Kaynak" satırının altına aynen eklenmelidir.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

from PIL import Image, ImageDraw, ImageFilter, ImageFont

GEN, YUK = 1080, 1350
KENAR = 80
ZEMIN = (26, 31, 43)
TURUNCU = (247, 147, 30)
BEYAZ = (245, 246, 248)
GRI = (200, 204, 212)
SOLUK = (150, 156, 168)

FONTLAR = {
    "kalin": ["/usr/share/fonts/opentype/inter/Inter-Bold.otf", "C:/Windows/Fonts/segoeuib.ttf",
              "C:/Windows/Fonts/arialbd.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "yari": ["/usr/share/fonts/opentype/inter/Inter-SemiBold.otf", "C:/Windows/Fonts/seguisb.ttf",
             "C:/Windows/Fonts/arialbd.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "normal": ["/usr/share/fonts/opentype/inter/Inter-Regular.otf", "C:/Windows/Fonts/segoeui.ttf",
               "C:/Windows/Fonts/arial.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"],
}


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def font(tur, boyut):
    for yol in FONTLAR[tur]:
        if os.path.exists(yol):
            return ImageFont.truetype(yol, boyut)
    hata(f"{tur} yazı tipi bulunamadı.")


def satirlar(ciz, metin, f, genislik):
    """Kelimeleri piksel genişliğine göre satırlara böler."""
    sonuc, satir = [], ""
    for kelime in metin.split():
        aday = (satir + " " + kelime).strip()
        if ciz.textlength(aday, font=f) <= genislik:
            satir = aday
        else:
            if satir:
                sonuc.append(satir)
            satir = kelime
    if satir:
        sonuc.append(satir)
    return sonuc


def kapla(resim, w, h, odak_y=0.35):
    """Fotoğrafı w x h alanı dolduracak şekilde kırpar. Yüzler genelde üstte olduğu için odak biraz yukarıda."""
    oran = max(w / resim.width, h / resim.height)
    r = resim.resize((round(resim.width * oran), round(resim.height * oran)), Image.LANCZOS)
    x = (r.width - w) // 2
    y = int(max(0, min(r.height - h, r.height * odak_y - h / 2)))
    return r.crop((x, y, x + w, y + h))


def dikey_kare(img):
    """1080x1920: post görseli ortada (turuncu çerçeveli), zeminde aynı görselin bulanık ve koyu hali."""
    zemin = kapla(img, 1080, 1920, 0.5).resize((270, 480)).filter(ImageFilter.GaussianBlur(12)).resize((1080, 1920))
    zemin = Image.blend(zemin, Image.new("RGB", zemin.size, ZEMIN), 0.55)
    kart = img.resize((920, 1150), Image.LANCZOS)
    zemin.paste(kart, (80, 340))
    ImageDraw.Draw(zemin).rectangle((76, 336, 1003, 1493), outline=TURUNCU, width=4)
    return zemin


def story_yap(img, klasor):
    """Story (1080x1920): dikey kare + üstte kısa etiket. Yazılar x 60-1020 ve y 250-1500 içinde kalır."""
    zemin = dikey_kare(img)
    ciz = ImageDraw.Draw(zemin)
    ciz.rectangle((80, 262, 92, 302), fill=TURUNCU)
    ciz.text((110, 260), "Yeni gönderi  ·  @sabahabertr", font=font("yari", 36), fill=BEYAZ)
    cikti = os.path.join(klasor, "story.jpg")
    zemin.save(cikti, "JPEG", quality=92)
    print(f"Story görseli: {cikti}")


REEL_SURE = 9


def reel_yap(img, klasor, tohum, sessiz=False):
    """Kısa Reel (~9 sn): dikey kare yavaşça yakınlaşır (en fazla %4, yazılar güvenli alanda kalır),
    kodla üretilmiş müzik. kapak.jpg Reel kapağı olur (ig_yukle.py videonun yanındaki kapak.jpg'yi gönderir)."""
    if not shutil.which("ffmpeg"):
        print("UYARI: ffmpeg yok, Reel üretilmedi.")
        return
    kare = dikey_kare(img)
    kare.save(os.path.join(klasor, "kapak.jpg"), "JPEG", quality=92)
    gecici = tempfile.mkdtemp(prefix="elle-reel-")
    try:
        kare_yol = os.path.join(gecici, "kare.png")
        kare.resize((2160, 3840), Image.LANCZOS).save(kare_yol)
        muzik = os.path.join(gecici, "muzik.wav")
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        try:
            if sessiz:
                raise ImportError
            import muzik_uret
            st, _ = muzik_uret.uret(REEL_SURE, tohum)
            muzik_uret.yaz(muzik, st)
        except ImportError:
            if sessiz:
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                                f"anullsrc=r=44100:cl=stereo:d={REEL_SURE}", muzik], check=True)
        if not os.path.exists(muzik):
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                            f"sine=f=220:d={REEL_SURE},volume=0.05", muzik], check=True)
        kareler = REEL_SURE * 30
        vf = (f"zoompan=z='1+0.04*on/{kareler}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
              f":d={kareler}:s=1080x1920:fps=30,fade=t=in:d=0.4,fade=t=out:st={REEL_SURE - 0.5}:d=0.5,format=yuv420p")
        cikti = os.path.join(klasor, "reel.mp4")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", kare_yol, "-i", muzik, "-vf", vf,
                        "-af", f"volume=0.8,afade=t=out:st={REEL_SURE - 1}:d=1", "-t", str(REEL_SURE),
                        "-c:v", "libx264", "-crf", "20", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
                        cikti], check=True)
        print(f"Reel: {cikti} ({REEL_SURE} sn), kapak: {os.path.join(klasor, 'kapak.jpg')}")
    finally:
        shutil.rmtree(gecici, ignore_errors=True)


def main():
    if len(sys.argv) != 2:
        hata("Kullanım: python3 araclar/elle_post.py <post.json>")
    yol = os.path.abspath(sys.argv[1])
    klasor = os.path.dirname(yol)
    with open(yol, encoding="utf-8") as f:
        p = json.load(f)
    for alan, sinir in (("baslik", 40), ("ozet", 160), ("ust_bilgi", 30), ("alt_not", 70)):
        if len(p.get(alan) or "") > sinir:
            hata(f"{alan} en fazla {sinir} karakter olmalı.")
    if not p.get("baslik") or not p.get("ozet"):
        hata("baslik ve ozet gerekli.")
    if "—" in json.dumps(p, ensure_ascii=False):
        hata("Em dash (—) kullanma.")

    foto, atif = None, None
    if p.get("foto"):
        foto_yolu = os.path.join(klasor, p["foto"])
        if not os.path.isfile(foto_yolu):
            hata(f"Fotoğraf yok: {foto_yolu}")
        bilgi_yolu = os.path.splitext(foto_yolu)[0] + ".json"
        if not os.path.isfile(bilgi_yolu):
            hata("Fotoğrafın atıf dosyası (.json) yok. Fotoğraf sadece foto_bul.py ile alınır.")
        with open(bilgi_yolu, encoding="utf-8") as f:
            atif = json.load(f)["atif"]
        foto = Image.open(foto_yolu).convert("RGB")

    img = Image.new("RGB", (GEN, YUK), ZEMIN)
    ciz = ImageDraw.Draw(img)
    metin_gen = GEN - 2 * KENAR

    f_baslik = font("kalin", 92)
    f_ust = font("yari", 50)
    f_ozet = font("normal", 38)
    f_not = font("normal", 32)
    f_marka = font("kalin", 34)
    f_atif = font("normal", 20)

    baslik_s = satirlar(ciz, p["baslik"], f_baslik, metin_gen)
    if len(baslik_s) > 2:
        f_baslik = font("kalin", 72)
        baslik_s = satirlar(ciz, p["baslik"], f_baslik, metin_gen)
    ozet_s = satirlar(ciz, p["ozet"], f_ozet, metin_gen)
    if len(baslik_s) > 3 or len(ozet_s) > 4:
        hata("Başlık ya da özet çok uzun, kısalt.")

    # Yazı bloğunun yüksekliği (alttan yukarı yerleşir)
    bh = f_baslik.size + 8
    blok = len(baslik_s) * bh + (70 if p.get("ust_bilgi") else 0) + 30 + len(ozet_s) * 54
    alt_bos = 150 if p.get("alt_not") else 90
    y0 = YUK - alt_bos - blok

    if foto:
        foto_h = max(560, y0 - 30)
        ust = kapla(foto, GEN, foto_h + 200)
        img.paste(ust, (0, 0))
        # Fotoğrafın altını zemine doğru yumuşakça karart (yazı okunaklı kalsın)
        gecis = Image.new("L", (1, 400))
        for i in range(400):
            gecis.putpixel((0, i), int(255 * min(1, (i / 400) ** 1.4)))
        maske = gecis.resize((GEN, 400))
        img.paste(Image.new("RGB", (GEN, 400), ZEMIN), (0, foto_h + 200 - 400), maske)
        img.paste(Image.new("RGB", (GEN, YUK - foto_h - 200), ZEMIN), (0, foto_h + 200))
        # Üstte marka için hafif gölge
        golge = Image.new("L", (1, 220))
        for i in range(220):
            golge.putpixel((0, i), int(150 * (1 - i / 220)))
        img.paste(Image.new("RGB", (GEN, 220), (0, 0, 0)), (0, 0), golge.resize((GEN, 220)))
        ciz = ImageDraw.Draw(img)
        # Atıf: fotoğrafın sağ altında küçük, okunaklı
        atif_s = satirlar(ciz, atif, f_atif, GEN - 2 * 40)
        ay = foto_h - 40 - (len(atif_s) - 1) * 26
        for s in atif_s:
            w = ciz.textlength(s, font=f_atif)
            ciz.text((GEN - 40 - w + 1, ay + 1), s, font=f_atif, fill=(0, 0, 0))
            ciz.text((GEN - 40 - w, ay), s, font=f_atif, fill=(225, 228, 233))
            ay += 26

    # Marka
    ciz.text((KENAR, 92), "SABAHABER", font=f_marka, fill=TURUNCU)
    ciz.rectangle((KENAR, 145, KENAR + 140, 149), fill=TURUNCU)

    y = y0
    for s in baslik_s:
        ciz.text((KENAR, y), s, font=f_baslik, fill=BEYAZ)
        y += bh
    if p.get("ust_bilgi"):
        y += 10
        ciz.text((KENAR, y), p["ust_bilgi"], font=f_ust, fill=TURUNCU)
        y += 60
    y += 30
    for s in ozet_s:
        ciz.text((KENAR, y), s, font=f_ozet, fill=GRI)
        y += 54
    if p.get("alt_not"):
        ciz.line((KENAR, YUK - 130, GEN - KENAR, YUK - 130), fill=(70, 76, 90), width=2)
        ciz.text((KENAR, YUK - 105), p["alt_not"], font=f_not, fill=SOLUK)

    cikti = os.path.join(klasor, "gorsel.jpg")
    img.save(cikti, "JPEG", quality=92)
    print(f"Hazır: {cikti} ({'fotoğraflı' if foto else 'tasarım kart'})")
    story_yap(img, klasor)
    reel_yap(img, klasor, os.path.basename(klasor) + p["baslik"], sessiz=bool(p.get("sessiz")))
    if atif:
        print(f"ATIF (açıklamaya ekle): {atif}")


if __name__ == "__main__":
    main()
