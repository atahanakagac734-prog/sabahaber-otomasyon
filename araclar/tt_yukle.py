#!/usr/bin/env python3
"""
tt_yukle.py - SabaHaber TikTok hesabına resmi TikTok Content Posting API ile video yükleme aracı.

Sadece standart Python kütüphanesi kullanır. Ücretsizdir. Yapı yt_yukle.py'ye benzer.

Anahtarlar .env.local (laptop) ya da ortam değişkenlerinden (bulut) okunur, asla ekrana yazılmaz:
  TT_CLIENT_KEY=...       (TikTok for Developers > uygulama > Client key)
  TT_CLIENT_SECRET=...
  TT_REFRESH_TOKEN=...    ("yetki" ya da "arayuz" komutu .env.local'e kendisi yazar)

Kullanım:
  py araclar\\tt_yukle.py arayuz     (laptopta: http://localhost:3000 demo/yönetim arayüzü; TikTok denetim demosu bununla çekilir)
  py araclar\\tt_yukle.py yetki      (sadece izin alıp refresh token kaydeder)
  python3 araclar/tt_yukle.py kontrol
  python3 araclar/tt_yukle.py yukle --video <klasor>/video.mp4 --aciklama-dosyasi <klasor>/aciklama.txt \\
      [--gizlilik SELF_ONLY|PUBLIC_TO_EVERYONE|...] [--taslak] [--otomatik]

"yukle" varsayılan olarak paylaşmadan önce özeti gösterir ve EVET bekler. --otomatik (rutin bülten, bulutta;
Atahan'ın isteği, 17 Aralık 2026) EVET sormaz ama şu kontroller geçmeden yüklemez: instagram/otomatik.txt ilk
satırı ACIK, son yüklemenin üstünden en az 2 saat, günde en fazla 3 yükleme, açıklamada "Kaynak" satırı ve yasak
ifade yok. Varsayılan olarak video TikTok TASLAKLARINA gider (video.upload, denetim gerekmez; Atahan telefonda
yayınlar). TikTok denetimi geçince TT_DIREKT=1 ortam değişkeniyle doğrudan paylaşıma (video.publish) geçilir;
gizlilik hesabın izin verdiği en açık seviyedir.
Anahtarlar yoksa "TIKTOK AYARLI DEĞİL" yazıp hatasız çıkar; Instagram ve YouTube akışı etkilenmez.
Denetimden geçmemiş uygulamada TikTok tüm paylaşımları zorunlu olarak SELF_ONLY (sadece ben) yapar.
"""
import argparse
import datetime
import html
import http.server
import json
import os
import secrets
import sys
import urllib.error
import urllib.parse
import urllib.request

KLASOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_DOSYASI = os.path.join(KLASOR, ".env.local")
VIDEO_KLASOR = os.path.join(KLASOR, "videolar")
LOG_DOSYASI = os.path.join(KLASOR, "instagram", "log.md")
OTOMATIK_ANAHTAR = os.path.join(KLASOR, "instagram", "otomatik.txt")
LOG_TUR_OTOMATIK = "TikTok otomatik"
OTOMATIK_GUNLUK_EN_FAZLA = 3
OTOMATIK_ARALIK_SAAT = 2
YASAK_IFADELER = ["son dakika", "şok", "flaş", "inanılmaz", "—"]

GERI_DONUS = "https://atahanakagac734-prog.github.io/sabahaber-otomasyon/callback/"
KAPSAMLAR = "user.info.basic,video.publish,video.upload"
YETKI_URL = "https://www.tiktok.com/v2/auth/authorize/"
API = "https://open.tiktokapis.com/v2"
PORT = 3000


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def log_yaz(publish_id, aciklama, tur):
    os.makedirs(os.path.dirname(LOG_DOSYASI), exist_ok=True)
    zaman = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    ilk_satir = (aciklama.splitlines() or [""])[0][:80]
    with open(LOG_DOSYASI, "a", encoding="utf-8") as f:
        f.write(f"- {zaman} | TikTok SabaHaber | {tur} | publish id {publish_id} | {ilk_satir}\n")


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


def otomatik_kontrol(aciklama):
    simdi = datetime.datetime.now()
    if not os.path.exists(OTOMATIK_ANAHTAR):
        hata("Otomatik paylaşım kapalı (instagram/otomatik.txt yok).")
    with open(OTOMATIK_ANAHTAR, encoding="utf-8-sig") as f:
        if f.readline().strip().upper() != "ACIK":
            hata("Otomatik paylaşım kapalı (instagram/otomatik.txt içinde ACIK yazmıyor).")
    onceki = log_zamanlari(LOG_TUR_OTOMATIK)
    if onceki and simdi - max(onceki) < datetime.timedelta(hours=OTOMATIK_ARALIK_SAAT):
        hata(f"Son {OTOMATIK_ARALIK_SAAT} saatte TikTok'a otomatik yükleme yapılmış; aynı bülten tekrar yüklenmez.")
    if len([z for z in onceki if z.date() == simdi.date()]) >= OTOMATIK_GUNLUK_EN_FAZLA:
        hata("Bugünkü otomatik TikTok yükleme sınırı doldu.")
    if "Kaynak" not in aciklama:
        hata("Açıklamada 'Kaynak' satırı yok.")
    kucuk = aciklama.lower()
    for ifade in YASAK_IFADELER:
        if ifade in kucuk:
            hata(f"Açıklamada yasak ifade var: {ifade}")
    print("TikTok otomatik kontrolleri geçti.")


def ayarli_mi(env):
    return all(env.get(k) for k in ("TT_CLIENT_KEY", "TT_CLIENT_SECRET", "TT_REFRESH_TOKEN"))


def env_oku():
    """.env.local varsa oradan, yoksa ortam değişkenlerinden okur."""
    veri = {}
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8") as f:
            for satir in f:
                satir = satir.strip()
                if satir and not satir.startswith("#") and "=" in satir:
                    k, v = satir.split("=", 1)
                    veri[k.strip()] = v.strip().strip('"')
    for k in ("TT_CLIENT_KEY", "TT_CLIENT_SECRET", "TT_REFRESH_TOKEN", "TT_DIREKT"):
        if os.environ.get(k):
            veri[k] = os.environ[k]
    return veri


def env_yaz(anahtar, deger):
    """.env.local içindeki tek bir satırı günceller (değeri ekrana yazmaz)."""
    satirlar = []
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8") as f:
            satirlar = f.read().splitlines()
    yeni = [s for s in satirlar if not s.startswith(anahtar + "=")]
    yeni.append(f"{anahtar}={deger}")
    with open(ENV_DOSYASI, "w", encoding="utf-8") as f:
        f.write("\n".join(yeni) + "\n")


def istek(url, veri=None, baslik=None, yontem=None, form=False, ham=None):
    basliklar = dict(baslik or {})
    govde = None
    if form:
        govde = urllib.parse.urlencode(veri).encode()
        basliklar["Content-Type"] = "application/x-www-form-urlencoded"
    elif ham is not None:
        govde = ham
    elif veri is not None:
        govde = json.dumps(veri).encode()
        basliklar["Content-Type"] = "application/json; charset=UTF-8"
    r = urllib.request.Request(url, data=govde, headers=basliklar, method=yontem)
    try:
        with urllib.request.urlopen(r, timeout=120) as a:
            metin = a.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        metin = e.read().decode("utf-8", "replace")
    try:
        return json.loads(metin) if metin else {}
    except ValueError:
        return {"hata_metni": metin[:300]}


def yetki_url(env, durum):
    q = urllib.parse.urlencode({
        "client_key": env.get("TT_CLIENT_KEY", ""),
        "scope": KAPSAMLAR,
        "response_type": "code",
        "redirect_uri": GERI_DONUS,
        "state": durum,
    })
    return f"{YETKI_URL}?{q}"


def kod_degistir(env, kod):
    """Geri dönüş sayfasındaki code ile erişim ve yenileme anahtarını alır, yenileme anahtarını kaydeder."""
    s = istek(f"{API}/oauth/token/", {
        "client_key": env.get("TT_CLIENT_KEY", ""),
        "client_secret": env.get("TT_CLIENT_SECRET", ""),
        "code": kod,
        "grant_type": "authorization_code",
        "redirect_uri": GERI_DONUS,
    }, form=True)
    if not s.get("access_token"):
        raise RuntimeError("Anahtar alınamadı: " + str(s.get("error_description") or s.get("error") or s))
    if s.get("refresh_token"):
        env_yaz("TT_REFRESH_TOKEN", s["refresh_token"])
    return s["access_token"]


def erisim_anahtari(env):
    if not env.get("TT_REFRESH_TOKEN"):
        raise RuntimeError("TT_REFRESH_TOKEN yok. Önce 'arayuz' ya da 'yetki' komutunu çalıştır.")
    s = istek(f"{API}/oauth/token/", {
        "client_key": env.get("TT_CLIENT_KEY", ""),
        "client_secret": env.get("TT_CLIENT_SECRET", ""),
        "grant_type": "refresh_token",
        "refresh_token": env["TT_REFRESH_TOKEN"],
    }, form=True)
    if not s.get("access_token"):
        raise RuntimeError("Yenileme başarısız: " + str(s.get("error_description") or s.get("error") or s))
    if s.get("refresh_token") and s["refresh_token"] != env["TT_REFRESH_TOKEN"]:
        env_yaz("TT_REFRESH_TOKEN", s["refresh_token"])
    return s["access_token"]


def yetkili(token):
    return {"Authorization": f"Bearer {token}"}


def yaratici_bilgisi(token):
    """Her paylaşımdan önce zorunlu: hesap adı, izin verilen gizlilik seviyeleri, etkileşim ayarları."""
    s = istek(f"{API}/post/publish/creator_info/query/", {}, yetkili(token), yontem="POST")
    if s.get("error", {}).get("code") not in (None, "ok"):
        raise RuntimeError("Hesap bilgisi alınamadı: " + str(s["error"].get("message")))
    return s.get("data", {})


def video_yukle(token, video, baslik, gizlilik, taslak=False, yorum_kapali=False, duet_kapali=False, stitch_kapali=False):
    boyut = os.path.getsize(video)
    if boyut > 64 * 1024 * 1024:
        raise RuntimeError("Video 64 MB'tan büyük; tek parça yükleme sınırı.")
    kaynak = {"source": "FILE_UPLOAD", "video_size": boyut, "chunk_size": boyut, "total_chunk_count": 1}
    if taslak:
        s = istek(f"{API}/post/publish/inbox/video/init/", {"source_info": kaynak}, yetkili(token), yontem="POST")
    else:
        s = istek(f"{API}/post/publish/video/init/", {
            "post_info": {
                "title": baslik,
                "privacy_level": gizlilik,
                "disable_comment": yorum_kapali,
                "disable_duet": duet_kapali,
                "disable_stitch": stitch_kapali,
                "video_cover_timestamp_ms": 1000,
            },
            "source_info": kaynak,
        }, yetkili(token), yontem="POST")
    if s.get("error", {}).get("code") not in (None, "ok"):
        raise RuntimeError("Başlatılamadı: " + str(s["error"].get("code")) + " " + str(s["error"].get("message")))
    veri = s["data"]
    with open(video, "rb") as f:
        icerik = f.read()
    istek(veri["upload_url"], ham=icerik, yontem="PUT", baslik={
        "Content-Type": "video/mp4",
        "Content-Range": f"bytes 0-{boyut - 1}/{boyut}",
    })
    return veri["publish_id"]


def durum(token, publish_id):
    s = istek(f"{API}/post/publish/status/fetch/", {"publish_id": publish_id}, yetkili(token), yontem="POST")
    return s.get("data", {})


def aciklama_oku(yol):
    with open(yol, encoding="utf-8") as f:
        metin = f.read().strip()
    # TikTok başlığı 2200 karaktere kadar; Kaynak satırı açıklamada kalır.
    return metin[:2200]


# ---------------------------------------------------------------- komutlar

def komut_kontrol(_):
    env = env_oku()
    t = erisim_anahtari(env)
    b = yaratici_bilgisi(t)
    print("TikTok hesabı:", b.get("creator_nickname") or b.get("creator_username"))
    print("İzin verilen gizlilik seviyeleri:", ", ".join(b.get("privacy_level_options", [])))
    print("En uzun video (sn):", b.get("max_video_post_duration_sec"))


def komut_yetki(_):
    env = env_oku()
    if not env.get("TT_CLIENT_KEY") or not env.get("TT_CLIENT_SECRET"):
        sys.exit("TT_CLIENT_KEY ve TT_CLIENT_SECRET .env.local içinde olmalı.")
    print("Bu adresi tarayıcıda aç, TikTok hesabınla izin ver:\n")
    print(yetki_url(env, secrets.token_urlsafe(12)))
    print("\nİzinden sonra açılan sayfadaki kodu buraya yapıştır.")
    kod = input("Kod: ").strip()
    kod_degistir(env, kod)
    print("Tamam, yenileme anahtarı .env.local'e kaydedildi.")


def komut_yukle(a):
    env = env_oku()
    if a.otomatik and not ayarli_mi(env):
        print("TIKTOK AYARLI DEĞİL: anahtarlar yok, TikTok'a yükleme yapılmadı.")
        return
    if not os.path.isfile(a.video):
        hata("--video bir .mp4 dosyası olmalı.")
    baslik = aciklama_oku(a.aciklama_dosyasi)
    if not baslik:
        hata("Açıklama boş.")
    if a.otomatik:
        otomatik_kontrol(baslik)
    t = erisim_anahtari(env)
    b = yaratici_bilgisi(t)
    secenekler = b.get("privacy_level_options", [])
    gizlilik = a.gizlilik
    if a.otomatik and env.get("TT_DIREKT") != "1":
        a.taslak = True
    elif a.otomatik:
        # Hesabın izin verdiği en açık seviye (denetimden önce yalnızca SELF_ONLY gelir).
        sira = ["PUBLIC_TO_EVERYONE", "MUTUAL_FOLLOW_FRIENDS", "FOLLOWER_OF_CREATOR", "SELF_ONLY"]
        gizlilik = next((x for x in sira if x in secenekler), None)
        if not gizlilik and not a.taslak:
            hata("Hesap hiçbir gizlilik seviyesi sunmuyor.")
    elif not a.taslak and gizlilik not in secenekler:
        hata(f"Bu hesap için izin verilen gizlilik seviyeleri: {secenekler}")
    print(f"Hesap: {b.get('creator_nickname')}\nVideo: {a.video}\nGizlilik: {'TASLAK' if a.taslak else gizlilik}\nBaşlık: {baslik[:200]}")
    if not a.otomatik and input("Paylaşmak için EVET yaz: ").strip() != "EVET":
        hata("İptal edildi.")
    pid = video_yukle(t, a.video, baslik, gizlilik, a.taslak)
    log_yaz(pid + (" (taslak)" if a.taslak else ""), baslik, LOG_TUR_OTOMATIK if a.otomatik else "TikTok")
    print("Gönderildi. publish_id:", pid)
    print("Durum:", durum(t, pid).get("status"))


# ------------------------------------------------------------ yerel arayüz

SAYFA = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>SabaHaber TikTok Publisher</title>
<style>body{{font-family:sans-serif;max-width:720px;margin:30px auto;padding:0 16px}}label{{display:block;margin:12px 0 4px;font-weight:bold}}
input,select,textarea{{width:100%;padding:8px;font-size:15px;box-sizing:border-box}}button{{padding:10px 18px;font-size:16px;margin-top:14px}}
.k{{background:#eee;padding:10px}}</style></head><body><h1>SabaHaber TikTok Publisher</h1>{icerik}</body></html>"""


class Arayuz(http.server.BaseHTTPRequestHandler):
    env = {}
    token = None
    bilgi = None
    mesaj = ""

    def log_message(self, *a):
        pass

    def yanit(self, icerik, kod=200):
        veri = SAYFA.format(icerik=icerik).encode()
        self.send_response(kod)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(veri)

    def do_GET(self):
        c = Arayuz
        if not c.token:
            url = html.escape(yetki_url(c.env, secrets.token_urlsafe(12)))
            self.yanit(f"""<p>{html.escape(c.mesaj)}</p><p>Step 1. Authorize this tool with your own TikTok account.</p>
<p><a href="{url}" target="_blank"><button>Log in with TikTok</button></a></p>
<p>Step 2. After authorizing, copy the code shown on the page you are sent back to and paste it here.</p>
<form method="post" action="/kod"><input name="kod" placeholder="Authorization code" autocomplete="off"><button>Connect</button></form>""")
            return
        b = c.bilgi
        secenek = "".join(f'<option value="{html.escape(x)}">{html.escape(x)}</option>' for x in b.get("privacy_level_options", []))
        videolar = sorted(f for f in os.listdir(VIDEO_KLASOR) if f.endswith(".mp4")) if os.path.isdir(VIDEO_KLASOR) else []
        vsec = "".join(f'<option>{html.escape(v)}</option>' for v in videolar)
        yorum_izin = "" if not b.get("comment_disabled") else " disabled"
        self.yanit(f"""<p>{html.escape(c.mesaj)}</p><p class="k">Posting to TikTok account: <b>{html.escape(str(b.get("creator_nickname")))}</b>
(max video length {b.get("max_video_post_duration_sec")} s)</p>
<form method="post" action="/yukle">
<label>Video file (from the videolar folder)</label><select name="video">{vsec}</select>
<label>Title / caption</label><textarea name="baslik" rows="4" maxlength="2200"></textarea>
<label>Who can view this video</label><select name="gizlilik" required><option value="">Select...</option>{secenek}</select>
<label>Allow users to</label>
<label><input type="checkbox" name="yorum" value="1" style="width:auto"{yorum_izin}> Comment</label>
<label><input type="checkbox" name="duet" value="1" style="width:auto"> Duet</label>
<label><input type="checkbox" name="stitch" value="1" style="width:auto"> Stitch</label>
<label><input type="checkbox" name="ticari" value="1" style="width:auto"> This video promotes a brand or product (commercial content). Not used for SabaHaber news videos.</label>
<label><input type="checkbox" name="onay" value="1" style="width:auto" required> By posting, I agree to TikTok's Music Usage Confirmation. Videos are produced by SabaHaber and the title above is confirmed by me.</label>
<button>Post to TikTok</button></form>""")

    def do_POST(self):
        c = Arayuz
        uzun = int(self.headers.get("Content-Length", 0))
        f = urllib.parse.parse_qs(self.rfile.read(uzun).decode())
        al = lambda k: (f.get(k) or [""])[0]
        try:
            if self.path == "/kod":
                c.token = kod_degistir(c.env, al("kod").strip())
                c.bilgi = yaratici_bilgisi(c.token)
                c.mesaj = "Connected."
            elif self.path == "/yukle" and c.token:
                yol = os.path.join(VIDEO_KLASOR, os.path.basename(al("video")))
                pid = video_yukle(c.token, yol, al("baslik"), al("gizlilik"),
                                  yorum_kapali=not al("yorum"), duet_kapali=not al("duet"), stitch_kapali=not al("stitch"))
                c.mesaj = f"Sent to TikTok. publish_id: {pid}. Status: {durum(c.token, pid).get('status')}"
        except Exception as e:  # kullanıcıya hata göster, anahtar yazdırma
            c.mesaj = f"Error: {e}"
        self.send_response(303)
        self.send_header("Location", "/")
        self.end_headers()


def komut_arayuz(_):
    env = env_oku()
    if not env.get("TT_CLIENT_KEY") or not env.get("TT_CLIENT_SECRET"):
        sys.exit("TT_CLIENT_KEY ve TT_CLIENT_SECRET .env.local içinde olmalı.")
    Arayuz.env = env
    sunucu = http.server.HTTPServer(("127.0.0.1", PORT), Arayuz)
    print(f"Arayüz hazır: http://localhost:{PORT}   (durdurmak için Ctrl+C)")
    try:
        sunucu.serve_forever()
    except KeyboardInterrupt:
        pass


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    alt = p.add_subparsers(dest="komut", required=True)
    alt.add_parser("arayuz").set_defaults(f=komut_arayuz)
    alt.add_parser("yetki").set_defaults(f=komut_yetki)
    alt.add_parser("kontrol").set_defaults(f=komut_kontrol)
    y = alt.add_parser("yukle")
    y.add_argument("--video", required=True)
    y.add_argument("--aciklama-dosyasi", required=True)
    y.add_argument("--gizlilik", default="SELF_ONLY")
    y.add_argument("--taslak", action="store_true")
    y.add_argument("--otomatik", action="store_true", help="Rutin bülten: EVET sormaz, otomatik kontrolleri yapar")
    y.set_defaults(f=komut_yukle)
    a = p.parse_args()
    try:
        a.f(a)
    except RuntimeError as e:
        sys.exit(str(e))


if __name__ == "__main__":
    main()
