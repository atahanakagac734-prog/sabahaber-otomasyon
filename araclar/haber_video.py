#!/usr/bin/env python3
"""
haber_video.py - Bir bülten dosyasından (JSON) kredi harcamadan 1080x1920 haber bülteni Reel'i üretir.

Sadece standart Python kütüphanesi ve ffmpeg kullanır. Arka plan müziği ffmpeg ile burada üretilir
(telifsiz, kimseye ait değil). Yazılar kayarak girer; haberlerin arkasında konuyla ilgili görüntü olabilir.

Kullanım (reel-studio klasöründe):
  python3 araclar/haber_video.py videolar/otomatik/2026-12-14-sabah/haber.json

Bülten dosyası şöyle olmalı:
{
  "tur": "sabah",                         (sabah ya da aksam)
  "tarih": "2026-12-14",                  (bugünün tarihi olmalı)
  "haberler": [                           (3-4 haber)
    {
      "kategori": "SPOR",                 (GÜNDEM, EKONOMİ, SPOR, HAVA DURUMU, DÜNYA, BİLİM, EĞİTİM...)
      "baslik": "Kısa, somut başlık",     (en fazla 60 karakter)
      "detaylar": ["Somut bilgi 1", "Somut bilgi 2"],   (1-2 cümle, her biri en fazla 120 karakter)
      "kaynaklar": ["AA", "TRT Spor", "NTV"],           (videoda yazacak kaynak adları)
      "arka_plan": "arka-1.mp4"           (isteğe bağlı: haber.json ile aynı klasörde, gorsel_bul.py ile
                                           indirilmiş telifsiz video; yoksa düz koyu zemin kullanılır)
    }
  ]
}

Çıktı (haber.json ile aynı klasöre):
  video.mp4, kapak.png ve kontrol için kare-giris.png, kare-1.png ... kare-son.png
"""
import datetime
import json
import os
import shutil
import subprocess
import sys
import tempfile
import textwrap
import time

# Bulutta saat dilimi UTC olur; tarih ve paylaşım saatleri Türkiye saatine göre hesaplanmalı.
os.environ.setdefault("TZ", "Europe/Istanbul")
if hasattr(time, "tzset"):
    time.tzset()

GEN, YUK = 1080, 1920
ZEMIN = "0x15171C"
MUREKKEP = "0xFFFFFF"
KIRMIZI = "0xE3343C"
GRI = "0xC9CCD2"

AYLAR = ["OCAK", "ŞUBAT", "MART", "NİSAN", "MAYIS", "HAZİRAN", "TEMMUZ",
         "AĞUSTOS", "EYLÜL", "EKİM", "KASIM", "ARALIK"]

FONT_ADAYLARI = {
    "kalin": ["C:/Windows/Fonts/arialbd.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
    "normal": ["C:/Windows/Fonts/arial.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"],
}

GIRIS_SURE = 4.5
HABER_SURE = 8.0
SON_SURE = 4.0

# Yazı boyutları, satır genişlikleri (karakter) ve satır araları
BASLIK_PUNTO, BASLIK_GEN, BASLIK_ARA = 74, 21, 6
DETAY_PUNTO, DETAY_GEN, DETAY_ARA = 50, 33, 4


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def font_bul(tur):
    for yol in FONT_ADAYLARI[tur]:
        if os.path.exists(yol):
            return yol
    hata(f"{tur} yazı tipi bulunamadı.")


def buyuk(metin):
    return metin.replace("i", "İ").replace("ı", "I").upper()


def satirla(metin, genislik):
    return textwrap.wrap(metin, width=genislik, break_long_words=False) or [metin]


def dogrula(b, tarih_kontrol=True):
    for alan in ("tur", "tarih", "haberler"):
        if alan not in b:
            hata(f"haber.json içinde '{alan}' yok.")
    if b["tur"] not in ("sabah", "aksam"):
        hata("tur 'sabah' ya da 'aksam' olmalı.")
    if tarih_kontrol and b["tarih"] != datetime.date.today().isoformat():
        hata(f"tarih bugünün tarihi değil: {b['tarih']} (bugün {datetime.date.today().isoformat()}).")
    if not (3 <= len(b["haberler"]) <= 4):
        hata("Bültende 3-4 haber olmalı.")
    for i, h in enumerate(b["haberler"], 1):
        for alan in ("kategori", "baslik", "detaylar", "kaynaklar"):
            if alan not in h:
                hata(f"{i}. haberde '{alan}' yok.")
        if not (5 <= len(h["baslik"]) <= 60):
            hata(f"{i}. haberin başlığı 5-60 karakter olmalı.")
        if not (1 <= len(h["detaylar"]) <= 2):
            hata(f"{i}. haberde 1-2 detay cümlesi olmalı.")
        for d in h["detaylar"]:
            if not (10 <= len(d) <= 120):
                hata(f"{i}. haberin detayı 10-120 karakter olmalı: {d}")
        if len(satirla(h["baslik"], BASLIK_GEN)) > 3:
            hata(f"{i}. haberin başlığı 3 satırı geçiyor, kısalt.")
        if sum(len(satirla(d, DETAY_GEN)) for d in h["detaylar"]) > 7:
            hata(f"{i}. haberin detayları 7 satırı geçiyor, kısalt.")
        if not h["kaynaklar"]:
            hata(f"{i}. haberde kaynak yok.")
    if "—" in json.dumps(b, ensure_ascii=False):
        hata("Em dash (—) kullanma.")


PIYASA_ADRES = "https://finans.truncgil.com/v4/today.json"
SERIT_Y, SERIT_H, SERIT_ETIKET_W = 1432, 60, 180
KAYNAK_Y = 1380


def tl(sayi, basamak=2):
    """51210.5 -> '51.210,50' (Türkçe sayı biçimi)."""
    metin = f"{sayi:,.{basamak}f}"
    return metin.replace(",", "X").replace(".", ",").replace("X", ".")


def piyasa_getir():
    """Dolar, euro ve gram altın satış fiyatlarını bülten anında çeker.
    Alınamazsa ya da değerler mantıksızsa None döner (şerit gösterilmez, uydurma fiyat yazılmaz)."""
    import urllib.request
    try:
        istek = urllib.request.Request(PIYASA_ADRES, headers={"User-Agent": "sabahaber-bulten/1.0"})
        with urllib.request.urlopen(istek, timeout=15) as yanit:
            veri = json.loads(yanit.read().decode("utf-8"))
        kalemler = [("DOLAR", veri["USD"], 2, (5, 500)),
                    ("EURO", veri["EUR"], 2, (5, 500)),
                    ("GRAM ALTIN", veri["GRA"], 0, (500, 100000))]
        parcalar = []
        for ad, k, basamak, (alt, ust) in kalemler:
            fiyat = float(k["Selling"])
            if not alt <= fiyat <= ust:
                raise ValueError(f"{ad} fiyatı mantıksız: {fiyat}")
            degisim = float(k.get("Change") or 0)
            isaret = "▲" if degisim > 0 else ("▼" if degisim < 0 else "■")
            parcalar.append(f"{ad}  {tl(fiyat, basamak)} TL  {isaret} %{tl(abs(degisim))}")
        saat = str(veri.get("Update_Date", ""))[11:16]
        if saat:
            parcalar.append(f"Satış fiyatları, saat {saat}")
        return "     •     ".join(parcalar) + "     •     "
    except Exception as e:
        print(f"UYARI: Piyasa fiyatları alınamadı, şerit gösterilmeyecek ({type(e).__name__}: {e})")
        return None


def muzik_ifadesi():
    """Am-F-C-G akorlarıyla sakin, telifsiz bir haber müziği (ffmpeg aevalsrc ifadesi)."""
    akorlar = [(110, 130.81, 164.81), (87.31, 110, 130.81), (130.81, 164.81, 196), (98, 123.47, 146.83)]
    k = "mod(floor(t/4),4)"

    def nota(j):
        return "(" + "+".join(f"{a[j]}*eq({k},{i})" for i, a in enumerate(akorlar)) + ")"
    zarf = "min(1,min(mod(t,4)*3,(4-mod(t,4))*3))"
    ped = "+".join(f"{w}*sin(2*PI*{nota(j)}*t)" for j, w in enumerate((0.5, 0.3, 0.3)))
    ped += f"+0.12*sin(2*PI*2*{nota(0)}*t)"
    bas = f"0.6*sin(2*PI*{nota(0)}/2*t)*exp(-4*mod(t,1))"
    tik = "0.25*sin(2*PI*1760*t)*exp(-40*mod(t+0.5,1))"
    return f"({ped})*{zarf}*0.35+{bas}*0.5+{tik}*0.3"


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        hata("Kullanım: py araclar\\haber_video.py <haber.json>")
    haber_yolu = os.path.abspath(args[0])
    cikti = os.path.dirname(haber_yolu)
    with open(haber_yolu, encoding="utf-8") as f:
        b = json.load(f)
    dogrula(b, tarih_kontrol="--tarih-serbest" not in sys.argv)
    if not shutil.which("ffmpeg"):
        hata("ffmpeg bulunamadı.")

    yil, ay, gun = (int(x) for x in b["tarih"].split("-"))
    tur_adi = "SABAH ÖZETİ" if b["tur"] == "sabah" else "AKŞAM BÜLTENİ"
    etiket = f"{tur_adi}  ·  {gun} {AYLAR[ay - 1]} {yil}"
    haberler = b["haberler"]
    n = len(haberler)
    sure = GIRIS_SURE + HABER_SURE * n + SON_SURE

    is_klasoru = tempfile.mkdtemp(prefix="sabahaber-")
    try:
        shutil.copy(font_bul("kalin"), os.path.join(is_klasoru, "kalin.ttf"))
        shutil.copy(font_bul("normal"), os.path.join(is_klasoru, "normal.ttf"))
        sayac = [0]
        piyasa = None if "--piyasa-yok" in sys.argv else piyasa_getir()
        if piyasa:
            # Kesintisiz kayması için metin iki kez yazılır, yarı uzunlukta başa döner.
            with open(os.path.join(is_klasoru, "piyasa.txt"), "w", encoding="utf-8") as pf:
                pf.write(piyasa + piyasa)

        def yazi(metin, font, boyut, renk, x, y, bas, bit, satir_arasi=0, kayarak=True):
            sayac[0] += 1
            ad = f"y{sayac[0]}.txt"
            with open(os.path.join(is_klasoru, ad), "w", encoding="utf-8") as f:
                f.write(metin)
            alfa = f"if(lt(t,{bas}+0.35),(t-{bas})/0.35,if(gt(t,{bit}-0.25),({bit}-t)/0.25,1))"
            kay = f"{x}-90*pow(max(0,1-(t-{bas})/0.45),3)" if kayarak else str(x)
            return (f"drawtext=fontfile={font}.ttf:textfile={ad}:fontsize={boyut}:fontcolor={renk}"
                    f":x='{kay}':y={y}:line_spacing={satir_arasi}"
                    f":shadowcolor=black@0.6:shadowx=0:shadowy=3"
                    f":enable='between(t,{bas},{bit})':alpha='{alfa}'")

        f = []
        # Sabit üst kısım
        f.append(f"drawbox=x=60:y=262:w=34:h=34:color={KIRMIZI}:t=fill")
        f.append(yazi("SabaHaber", "kalin", 52, MUREKKEP, 112, 252, 0, sure, kayarak=False))
        f.append(yazi(etiket, "kalin", 34, KIRMIZI, 60, 350, 0, sure, kayarak=False))
        f.append(f"drawbox=x=60:y=410:w=960:h=4:color={MUREKKEP}:t=fill")
        if piyasa:
            f.append(f"drawbox=x=60:y={SERIT_Y}:w={SERIT_ETIKET_W}:h={SERIT_H}:color={KIRMIZI}:t=fill")
            f.append(yazi("PİYASA", "kalin", 32, MUREKKEP, 82, SERIT_Y + 13, 0, sure, kayarak=False))

        # Giriş: bugünün başlıkları
        kareler = [("kare-giris.png", GIRIS_SURE - 1.0)]
        f.append(yazi(f"Bugün {n} haber", "kalin", 96, MUREKKEP, 60, 480, 0.1, GIRIS_SURE))
        y = 650
        for i, h in enumerate(haberler, 1):
            satirlar = satirla(h["baslik"], 30)
            bas = 0.3 + i * 0.25
            f.append(yazi(f"{i}", "kalin", 52, KIRMIZI, 60, y, bas, GIRIS_SURE))
            f.append(yazi("\n".join(satirlar), "normal", 50, MUREKKEP, 120, y, bas, GIRIS_SURE, 4))
            y += len(satirlar) * 60 + 40

        # Haberler
        for i, h in enumerate(haberler):
            bas = GIRIS_SURE + i * HABER_SURE
            bit = bas + HABER_SURE
            f.append(yazi(f"{i + 1}/{n}", "kalin", 56, KIRMIZI, 60, 470, bas, bit))
            f.append(yazi(buyuk(h["kategori"]), "kalin", 34, GRI, 200, 486, bas, bit))
            bas_satir = satirla(h["baslik"], BASLIK_GEN)
            f.append(yazi("\n".join(bas_satir), "kalin", BASLIK_PUNTO, MUREKKEP, 60, 580, bas + 0.1, bit, BASLIK_ARA))
            y = 580 + len(bas_satir) * (BASLIK_PUNTO + BASLIK_ARA + 12) + 30
            f.append(f"drawbox=x=60:y={y}:w=120:h=6:color={KIRMIZI}:t=fill:enable='between(t,{bas},{bit})'")
            y += 46
            # Detaylar kaynak satırının üstünde bitmeli (altta piyasa şeridi var); sığmazsa yazı küçülür.
            for punto in (DETAY_PUNTO, 46, 42, 38):
                gen = int(DETAY_GEN * DETAY_PUNTO / punto)
                bloklar = [satirla(d, gen) for d in h["detaylar"]]
                son = y + sum(len(b) * (punto + DETAY_ARA + 10) + 30 for b in bloklar) - 30
                if son <= KAYNAK_Y - 12:
                    break
            else:
                hata(f"{i + 1}. haberin başlığı ve detayları ekrana sığmıyor (kaynak satırına taşıyor). "
                     "Başlığı ya da detayları kısaltıp tekrar dene.")
            for d_satir in bloklar:
                f.append(yazi("\n".join(d_satir), "normal", punto, MUREKKEP, 60, y, bas + 0.5, bit, DETAY_ARA))
                y += len(d_satir) * (punto + DETAY_ARA + 10) + 30
            f.append(yazi("Kaynak: " + ", ".join(h["kaynaklar"]), "normal", 36, GRI, 60, KAYNAK_Y, bas + 0.5, bit))
            if h.get("arka_plan") and os.path.isfile(os.path.join(cikti, h["arka_plan"])):
                f.append(yazi("Temsili görüntü", "normal", 30, GRI, 60, 1530, bas + 0.5, bit, kayarak=False))
            kareler.append((f"kare-{i + 1}.png", bit - 1.0))

        # Son kart
        bas = sure - SON_SURE
        f.append(yazi("Günün önemli haberleri için", "normal", 52, GRI, 60, 600, bas + 0.1, sure))
        f.append(yazi("takip et", "kalin", 110, MUREKKEP, 60, 680, bas + 0.1, sure))
        f.append(yazi("@sabahabertr", "kalin", 72, KIRMIZI, 60, 820, bas + 0.2, sure))
        f.append(yazi("Her haber bağımsız kaynaklardan kontrol edilir.", "normal", 36, GRI, 60, KAYNAK_Y, bas + 0.3, sure))
        kareler.append(("kare-son.png", sure - 1.0))
        zincir = ",".join(f)

        # Arka plan: giriş ve son kart koyu zemin, haberlerde varsa konuyla ilgili görüntü
        girdiler, parcalar, arka = [], [], []
        def zemin(d):
            return f"color=c={ZEMIN}:s={GEN}x{YUK}:r=30:d={d},setsar=1,format=yuv420p"
        parcalar.append(zemin(GIRIS_SURE))
        for h in haberler:
            yol = os.path.join(cikti, h["arka_plan"]) if h.get("arka_plan") else None
            if yol and os.path.isfile(yol):
                no = 2 + len(girdiler) // 4  # her görüntü 4 argüman ekler
                girdiler += ["-stream_loop", "-1", "-i", yol]
                parcalar.append(f"[{no}:v]trim=0:{HABER_SURE},setpts=PTS-STARTPTS,fps=30,"
                                f"scale={GEN}:{YUK}:force_original_aspect_ratio=increase,crop={GEN}:{YUK},"
                                f"scale=w='{GEN}*1.06':h='{YUK}*1.06':eval=init,"
                                f"crop={GEN}:{YUK}:x='(iw-{GEN})*t/{HABER_SURE}':y='(ih-{YUK})/2',"
                                f"eq=saturation=0.85,setsar=1,format=yuv420p")
            else:
                parcalar.append(zemin(HABER_SURE))
        parcalar.append(zemin(SON_SURE))
        for i, p in enumerate(parcalar):
            arka.append(f"{p}[p{i}]" if p.startswith("[") else f"{p}[p{i}]")
        birlestir = "".join(f"[p{i}]" for i in range(len(parcalar)))
        arka_filtre = (";".join(arka) + f";{birlestir}concat=n={len(parcalar)}:v=1:a=0,"
                       f"drawbox=x=0:y=0:w=iw:h=ih:color=black@0.55:t=fill[a0]")

        serit_w = 960 - SERIT_ETIKET_W
        if piyasa:
            serit = (f"color=c=0x0B0C10:s={serit_w}x{SERIT_H}:r=30:d={sure},"
                     f"drawtext=fontfile=kalin.ttf:textfile=piyasa.txt:expansion=none:fontsize=32:fontcolor={MUREKKEP}"
                     f":x='-mod(t*110,tw/2)':y=(h-th)/2[serit];"
                     f"[z0][serit]overlay=x={60 + SERIT_ETIKET_W}:y={SERIT_Y}[z];")
        else:
            serit = "[z0]null[z];"
        filtre = (f"{arka_filtre};[a0]{zincir}[z0];{serit}"
                  f"color=c=0x5A5D66:s=960x6:r=30:d={sure}[iz];"
                  f"color=c={KIRMIZI}:s=960x6:r=30:d={sure}[bar];"
                  f"[iz][bar]overlay=x='-960+960*t/{sure}':y=0[cubuk];"
                  f"[z][cubuk]overlay=x=60:y=1494:shortest=1[v];"
                  f"[1:a]lowpass=f=2500,volume=0.9,afade=t=in:d=1.5,afade=t=out:st={sure - 2}:d=2,"
                  f"aformat=channel_layouts=stereo[m]")
        video = os.path.join(cikti, "video.mp4")
        komut = ["ffmpeg", "-y", "-loglevel", "error",
                 "-f", "lavfi", "-i", f"color=c={ZEMIN}:s={GEN}x{YUK}:r=30:d={sure}",
                 "-f", "lavfi", "-i", f"aevalsrc='{muzik_ifadesi()}':d={sure}:s=44100",
                 *girdiler,
                 "-filter_complex", filtre, "-map", "[v]", "-map", "[m]", "-t", f"{sure}",
                 "-c:v", "libx264", "-pix_fmt", "yuv420p", "-profile:v", "high", "-crf", "20",
                 "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart",
                 video]
        sonuc = subprocess.run(komut, cwd=is_klasoru, capture_output=True, text=True, errors="replace")
        if sonuc.returncode != 0:
            hata("ffmpeg video üretemedi:\n" + sonuc.stderr[-1500:])

        for ad, zaman in kareler:
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{zaman:.2f}", "-i", video,
                            "-frames:v", "1", os.path.join(cikti, ad)], check=True)
        shutil.copy(os.path.join(cikti, "kare-giris.png"), os.path.join(cikti, "kapak.png"))
    finally:
        shutil.rmtree(is_klasoru, ignore_errors=True)

    print(f"Video hazır: {video} ({sure:.1f} sn)")
    print("Kontrol kareleri: " + ", ".join(ad for ad, _ in kareler))


if __name__ == "__main__":
    main()
