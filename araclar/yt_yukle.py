#!/usr/bin/env python3
"""
yt_yukle.py - SabaHaber YouTube kanalına resmi YouTube Data API v3 ile Shorts yükleme aracı.

Sadece standart Python kütüphanesi kullanır, ek paket gerekmez. Ücretsizdir (YouTube Data API kotası:
günde 100 video yükleme hakkı; bizim ihtiyacımız günde 3).

Kullanım:
  py araclar\\yt_yukle.py yetki                 (laptopta, BİR KEZ: Google giriş ekranı açılır, izin verilir)
  python3 araclar/yt_yukle.py kontrol           (anahtar çalışıyor mu, hangi kanala yüklüyor)
  python3 araclar/yt_yukle.py yukle --video <klasor>/video.mp4 --aciklama-dosyasi <klasor>/aciklama.txt \\
      [--haber <klasor>/haber.json] [--otomatik]

Rutin bülten (Atahan'ın isteği, 14 Aralık 2026): Instagram Reel'i --otomatik ile paylaşıldıktan hemen sonra
aynı video YouTube Shorts olarak da yüklenir. --otomatik modda EVET sorulmaz ama şu kontroller geçmeden
hiçbir şey yüklenmez:
  - instagram/otomatik.txt ilk satırı ACIK olmalı.
  - Instagram şartı yok (Atahan'ın kararı, 16 Aralık 2026): Instagram paylaşımı başarısız ya da engelli olsa
    bile YouTube'a yüklenir. Instagram Reel'i son 2 saatte paylaşıldıysa, o Reel'den sonra YouTube'a
    yükleme yapılmamış olmalı; Reel yoksa son YouTube yüklemesinin üstünden en az 2 saat geçmiş olmalı
    (aynı bülten iki kez gitmez).
  - Günde en fazla 3 otomatik YouTube yüklemesi (12:30, 18:00, 21:30 bültenleri).
  - Açıklamada "Kaynak" satırı olmalı, yasak ifade olmamalı.
YouTube ayarlı değilse (anahtarlar yoksa) araç "YOUTUBE AYARLI DEĞİL" yazar ve hata vermeden çıkar;
Instagram akışı bundan etkilenmez.

Anahtarlar .env.local dosyasından (laptop) ya da ortam değişkenlerinden (bulut) okunur, asla ekrana yazılmaz:
  YT_CLIENT_ID=...       (Google Cloud > Google Auth Platform > Clients > Masaüstü uygulaması)
  YT_CLIENT_SECRET=...
  YT_REFRESH_TOKEN=...   ("yetki" komutu .env.local'e kendisi yazar)
"""
import argparse
import datetime
import http.server
import json
import os
import secrets
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

import denetim

os.environ.setdefault("TZ", "Europe/Istanbul")
if hasattr(time, "tzset"):
    time.tzset()

KLASOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_DOSYASI = os.path.join(KLASOR, ".env.local")
LOG_DOSYASI = os.path.join(KLASOR, "instagram", "log.md")
OTOMATIK_ANAHTAR = os.path.join(KLASOR, "instagram", "otomatik.txt")

YETKI_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
API_URL = "https://www.googleapis.com/youtube/v3"
YUKLEME_URL = "https://www.googleapis.com/upload/youtube/v3/videos"
# youtube.upload: video yükleme; youtube.readonly: "kontrol" komutunun kanal adını okuması için.
KAPSAMLAR = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly"

KATEGORI_HABER = "25"  # YouTube "Haberler ve Politika" kategorisi
OTOMATIK_GUNLUK_EN_FAZLA = 3
REEL_SONRASI_EN_COK_SAAT = 2
YOUTUBE_ARALIK_SAAT = 2
YASAK_IFADELER = ["son dakika", "şok", "flaş", "inanılmaz", "—"]
LOG_TUR_OTOMATIK = "YouTube Short otomatik"

# Bir haftalık elle yükleme denemesi (Atahan, 27 Aralık 2026): bu tarihlerde (ikisi de dahil) araç hiçbir
# video yüklemez; Atahan günün en iyi videosunu telefondan kendisi yükler. Sonrasında kendiliğinden açılır.
DENEME_ILK = datetime.date(2026, 12, 27)
DENEME_SON = datetime.date(2027, 1, 2)


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def env_oku():
    """Anahtarları .env.local'den okur; dosya yoksa (bulutta) ortam değişkenlerinden alır."""
    if not os.path.exists(ENV_DOSYASI):
        return dict(os.environ)
    degerler = {}
    with open(ENV_DOSYASI, encoding="utf-8-sig") as f:
        for satir in f:
            satir = satir.strip()
            if not satir or satir.startswith("#") or "=" not in satir:
                continue
            anahtar, deger = satir.split("=", 1)
            degerler[anahtar.strip()] = deger.strip().strip('"').strip("'")
    return degerler


def env_yaz(anahtar, deger):
    """.env.local içindeki bir satırı günceller ya da ekler. Değer ekrana yazılmaz."""
    satirlar = []
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8-sig") as f:
            satirlar = f.read().splitlines()
    yeni, bulundu = [], False
    for s in satirlar:
        if s.split("=", 1)[0].strip() == anahtar:
            yeni.append(f"{anahtar}={deger}")
            bulundu = True
        else:
            yeni.append(s)
    if not bulundu:
        yeni.append(f"{anahtar}={deger}")
    with open(ENV_DOSYASI, "w", encoding="utf-8") as f:
        f.write("\n".join(yeni) + "\n")


def http_istek(url, veri=None, yontem=None, basliklar=None, json_govde=None, ham_govde=None, zaman_asimi=120):
    """Basit HTTP isteği. (durum, başlıklar, gövde-sözlüğü) döndürür; hata mesajında anahtar göstermez."""
    govde = None
    basliklar = dict(basliklar or {})
    if veri is not None:
        govde = urllib.parse.urlencode(veri).encode("utf-8")
        basliklar.setdefault("Content-Type", "application/x-www-form-urlencoded")
    elif json_govde is not None:
        govde = json.dumps(json_govde, ensure_ascii=False).encode("utf-8")
        basliklar.setdefault("Content-Type", "application/json; charset=UTF-8")
    elif ham_govde is not None:
        govde = ham_govde
    req = urllib.request.Request(url, data=govde, method=yontem)
    for k, v in basliklar.items():
        req.add_header(k, v)
    try:
        with urllib.request.urlopen(req, timeout=zaman_asimi) as yanit:
            icerik = yanit.read().decode("utf-8") or "{}"
            return yanit.status, yanit.headers, json.loads(icerik)
    except urllib.error.HTTPError as e:
        try:
            ayrinti = json.loads(e.read().decode("utf-8"))
            err = ayrinti.get("error", {})
            if isinstance(err, dict):
                mesaj = err.get("message", str(e))
                nedenler = [x.get("reason", "") for x in err.get("errors", []) if isinstance(x, dict)]
                if nedenler:
                    mesaj += f" ({', '.join(n for n in nedenler if n)})"
            else:
                mesaj = f"{err}: {ayrinti.get('error_description', '')}"
        except Exception:
            mesaj = str(e)
        hata(f"Google API hatası ({e.code}): {mesaj}")
    except urllib.error.URLError as e:
        hata(f"Bağlantı hatası: {e.reason}")


def ayarli_mi(env):
    return all(env.get(k) for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN"))


def erisim_anahtari(env):
    _, _, cevap = http_istek(TOKEN_URL, veri={
        "client_id": env["YT_CLIENT_ID"],
        "client_secret": env["YT_CLIENT_SECRET"],
        "refresh_token": env["YT_REFRESH_TOKEN"],
        "grant_type": "refresh_token",
    })
    token = cevap.get("access_token")
    if not token:
        hata("Google erişim anahtarı alınamadı. 'yetki' komutunu laptopta yeniden çalıştır.")
    return token


# ---------------------------------------------------------------- yetki (bir kez, laptopta)

def yetki(args):
    env = env_oku()
    if not env.get("YT_CLIENT_ID") or not env.get("YT_CLIENT_SECRET"):
        hata(".env.local içinde YT_CLIENT_ID ve YT_CLIENT_SECRET olmalı (Google Cloud > Clients > Masaüstü uygulaması).")
    durum = secrets.token_urlsafe(16)
    sonuc = {}

    class Isleyici(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if "code" not in q and "error" not in q:
                self.send_response(404)
                self.end_headers()
                return
            sonuc["code"] = (q.get("code") or [""])[0]
            sonuc["state"] = (q.get("state") or [""])[0]
            sonuc["error"] = (q.get("error") or [""])[0]
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            mesaj = "Tamam, bu sekmeyi kapatabilirsin." if sonuc["code"] else "İzin verilmedi."
            self.wfile.write(f"<html><body><h2>SabaHaber YouTube: {mesaj}</h2></body></html>".encode("utf-8"))

        def log_message(self, *a):
            pass

    sunucu = http.server.HTTPServer(("127.0.0.1", 0), Isleyici)
    yonlendirme = f"http://127.0.0.1:{sunucu.server_port}"
    url = YETKI_URL + "?" + urllib.parse.urlencode({
        "client_id": env["YT_CLIENT_ID"],
        "redirect_uri": yonlendirme,
        "response_type": "code",
        "scope": KAPSAMLAR,
        "access_type": "offline",
        "prompt": "consent",
        "state": durum,
    })
    print("Tarayıcıda Google giriş ekranı açılıyor. SabaHaber kanalının hesabını seç ve izin ver.")
    print("Açılmazsa bu adresi tarayıcıya yapıştır:\n" + url)
    webbrowser.open(url)
    sunucu.timeout = 10
    son = time.time() + 300
    while not sonuc:
        if time.time() > son:
            hata("5 dakika içinde izin verilmedi. Komutu tekrar çalıştır.")
        sunucu.handle_request()
    sunucu.server_close()
    if sonuc.get("error") or not sonuc.get("code"):
        hata(f"Google izin vermedi: {sonuc.get('error') or 'kod yok'}")
    if sonuc.get("state") != durum:
        hata("Güvenlik kontrolü tutmadı (state). Komutu tekrar çalıştır.")
    _, _, cevap = http_istek(TOKEN_URL, veri={
        "code": sonuc["code"],
        "client_id": env["YT_CLIENT_ID"],
        "client_secret": env["YT_CLIENT_SECRET"],
        "redirect_uri": yonlendirme,
        "grant_type": "authorization_code",
    })
    yenileme = cevap.get("refresh_token")
    if not yenileme:
        hata("Google yenileme anahtarı vermedi. myaccount.google.com/permissions'tan uygulamanın iznini kaldırıp tekrar dene.")
    env_yaz("YT_REFRESH_TOKEN", yenileme)
    print("Tamam: YT_REFRESH_TOKEN .env.local dosyasına yazıldı (ekrana yazılmadı).")
    kanal = kanal_bilgisi(cevap["access_token"])
    print(f"Bağlanan kanal: {kanal}")


def kanal_bilgisi(token):
    _, _, cevap = http_istek(API_URL + "/channels?part=snippet&mine=true",
                             basliklar={"Authorization": "Bearer " + token})
    ogeler = cevap.get("items") or []
    if not ogeler:
        return "(bu Google hesabında YouTube kanalı yok)"
    return ogeler[0]["snippet"].get("title", "?")


def kontrol(args):
    env = env_oku()
    if not ayarli_mi(env):
        print("YOUTUBE AYARLI DEĞİL: YT_CLIENT_ID, YT_CLIENT_SECRET ve YT_REFRESH_TOKEN gerekli.")
        sys.exit(1)
    token = erisim_anahtari(env)
    print(f"Anahtar çalışıyor. Kanal: {kanal_bilgisi(token)}")


# ---------------------------------------------------------------- yükleme

def log_yaz(video_id, aciklama, tur):
    os.makedirs(os.path.dirname(LOG_DOSYASI), exist_ok=True)
    zaman = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    ilk_satir = (aciklama.splitlines() or [""])[0][:80]
    with open(LOG_DOSYASI, "a", encoding="utf-8") as f:
        f.write(f"- {zaman} | YouTube SabaHaber | {tur} | video id {video_id} | {ilk_satir}\n")


def log_zamanlari(etiket):
    zamanlar = []
    if os.path.exists(LOG_DOSYASI):
        with open(LOG_DOSYASI, encoding="utf-8") as f:
            for satir in f:
                if f"| {etiket} |" in satir:
                    try:
                        zamanlar.append(datetime.datetime.strptime(satir[2:18], "%Y-%m-%d %H:%M"))
                    except ValueError:
                        pass
    return zamanlar


def otomatik_kontrol(aciklama, simdi=None):
    simdi = simdi or datetime.datetime.now()
    if not os.path.exists(OTOMATIK_ANAHTAR):
        hata("Otomatik paylaşım kapalı (instagram/otomatik.txt yok).")
    with open(OTOMATIK_ANAHTAR, encoding="utf-8-sig") as f:
        if f.readline().strip().upper() != "ACIK":
            hata("Otomatik paylaşım kapalı (instagram/otomatik.txt içinde ACIK yazmıyor).")
    reeller = [z for z in log_zamanlari("Reel otomatik") if z <= simdi]
    yt = log_zamanlari(LOG_TUR_OTOMATIK)
    son_reel = max(reeller) if reeller else None
    if son_reel and simdi - son_reel <= datetime.timedelta(hours=REEL_SONRASI_EN_COK_SAAT):
        # Instagram Reel'i paylaşılmış: aynı bülten iki kez gitmesin.
        if any(z >= son_reel for z in yt):
            hata("Bu bülten YouTube'a zaten yüklenmiş.")
        instagram_notu = "Instagram Reel'i paylaşılmış"
    else:
        # Atahan'ın kararı (16 Aralık 2026): Instagram paylaşımı olmasa da (API engeli vb.) YouTube'a yüklenir.
        # Aynı bülten iki kez gitmesin diye son yüklemeden en az 2 saat geçmiş olmalı (bültenler en az 5 saat arayla).
        if yt and simdi - max(yt) < datetime.timedelta(hours=YOUTUBE_ARALIK_SAAT):
            hata(f"Son {YOUTUBE_ARALIK_SAAT} saatte YouTube'a otomatik yükleme yapılmış; aynı bülten tekrar yüklenmez.")
        instagram_notu = "Instagram paylaşımı yok, YouTube'a yine de yükleniyor"
    if len([z for z in yt if z.date() == simdi.date()]) >= OTOMATIK_GUNLUK_EN_FAZLA:
        hata("Bugünkü otomatik YouTube yükleme sınırı doldu.")
    if "Kaynak" not in aciklama:
        hata("Açıklamada 'Kaynak' satırı yok.")
    kucuk = aciklama.lower()
    for ifade in YASAK_IFADELER:
        if ifade in kucuk:
            hata(f"Açıklamada yasak ifade var: {ifade}")
    print(f"YouTube otomatik kontrolleri geçti ({instagram_notu}, bülten daha önce yüklenmemiş).")


def temizle(metin):
    # YouTube başlık ve açıklamada < ve > karakterlerini kabul etmez.
    return metin.replace("<", "").replace(">", "").strip()


def baslik_yap(aciklama, haber_dosyasi=None, baslik=None):
    if baslik:
        b = baslik
    else:
        ilk = (aciklama.splitlines() or ["SabaHaber"])[0].strip()
        kanca = ""
        if haber_dosyasi and os.path.isfile(haber_dosyasi):
            with open(haber_dosyasi, encoding="utf-8") as f:
                kanca = str(json.load(f).get("kanca", "")).strip()
        # Açıklamanın ilk satırı zaten kancaysa başlıkta iki kez yazılmaz.
        b = f"{kanca} | {ilk}" if kanca and kanca.rstrip(".!?") != ilk.rstrip(".!?") else (kanca or ilk)
    b = " ".join(temizle(b).split())
    if len(b) > 100:
        b = b[:99].rstrip() + "…"
    return b or "SabaHaber"


def videoyu_yukle(token, dosya, baslik, aciklama):
    boyut = os.path.getsize(dosya)
    meta = {
        "snippet": {
            "title": baslik,
            "description": temizle(aciklama)[:5000],
            "categoryId": KATEGORI_HABER,
            "defaultLanguage": "tr",
            "defaultAudioLanguage": "tr",
        },
        "status": {
            "privacyStatus": "public",
            "selfDeclaredMadeForKids": False,
            "embeddable": True,
        },
    }
    _, basliklar, _ = http_istek(
        YUKLEME_URL + "?uploadType=resumable&part=snippet,status",
        yontem="POST", json_govde=meta,
        basliklar={"Authorization": "Bearer " + token,
                   "X-Upload-Content-Type": "video/mp4",
                   "X-Upload-Content-Length": str(boyut)})
    oturum = basliklar.get("Location")
    if not oturum:
        hata("YouTube yükleme oturumu açılamadı.")
    with open(dosya, "rb") as f:
        veri = f.read()
    _, _, cevap = http_istek(oturum, yontem="PUT", ham_govde=veri, zaman_asimi=600,
                             basliklar={"Authorization": "Bearer " + token,
                                        "Content-Type": "video/mp4",
                                        "Content-Length": str(boyut)})
    if not cevap.get("id"):
        hata("YouTube video id döndürmedi.")
    return cevap


def yukle(args):
    if DENEME_ILK <= datetime.date.today() <= DENEME_SON:
        print(f"YOUTUBE DENEMESİ: {DENEME_SON:%d.%m.%Y} dahil otomatik yükleme kapalı, video yüklenmedi.")
        return
    env = env_oku()
    if not ayarli_mi(env):
        print("YOUTUBE AYARLI DEĞİL: anahtarlar yok, YouTube'a yükleme yapılmadı.")
        return
    if not args.video or not os.path.isfile(args.video):
        hata("--video bir .mp4 dosyası olmalı.")
    if args.aciklama_dosyasi:
        with open(args.aciklama_dosyasi, encoding="utf-8") as f:
            aciklama = f.read().strip()
    else:
        aciklama = (args.aciklama or "").strip()
    if not aciklama:
        hata("Açıklama boş.")
    baslik = baslik_yap(aciklama, args.haber, args.baslik)

    if args.otomatik:
        engel = denetim.sorun(args.video)
        if engel:
            hata(engel)
        otomatik_kontrol(aciklama)
    print("YouTube Shorts özeti")
    print(f"  Başlık : {baslik}")
    print(f"  Video  : {args.video} ({os.path.getsize(args.video) // 1024} KB)")
    print("  Görünürlük: herkese açık, kategori Haberler, çocuklara özel değil")
    if not args.otomatik:
        onay = input("Bu videoyu ŞİMDİ YouTube'a yüklemek için büyük harflerle EVET yaz: ").strip().lstrip("\ufeff")
        if onay != "EVET":
            hata("Onay verilmedi, yükleme yapılmadı.")

    token = erisim_anahtari(env)
    cevap = videoyu_yukle(token, args.video, baslik, aciklama)
    vid = cevap["id"]
    gorunurluk = (cevap.get("status") or {}).get("privacyStatus", "?")
    log_yaz(vid, aciklama, LOG_TUR_OTOMATIK if args.otomatik else "YouTube Short")
    print(f"YouTube'a yüklendi: https://youtube.com/shorts/{vid} (görünürlük: {gorunurluk})")


def main():
    p = argparse.ArgumentParser(description="SabaHaber YouTube Shorts yükleme (resmi YouTube Data API)")
    alt = p.add_subparsers(dest="komut", required=True)
    alt.add_parser("yetki", help="Bir kez, laptopta: Google izni alıp YT_REFRESH_TOKEN'ı .env.local'e yazar")
    alt.add_parser("kontrol", help="Anahtar çalışıyor mu, hangi kanal")
    y = alt.add_parser("yukle", help="Videoyu Shorts olarak yükle")
    y.add_argument("--video", required=True)
    y.add_argument("--aciklama")
    y.add_argument("--aciklama-dosyasi")
    y.add_argument("--haber", help="haber.json: içindeki kanca başlığa eklenir")
    y.add_argument("--baslik", help="Başlığı elle ver (en fazla 100 karakter)")
    y.add_argument("--otomatik", action="store_true",
                   help="Rutin bülten: EVET sormaz, otomatik kontrolleri yapar")
    args = p.parse_args()
    {"yetki": yetki, "kontrol": kontrol, "yukle": yukle}[args.komut](args)


if __name__ == "__main__":
    main()
