#!/usr/bin/env python3
"""
ig_yukle.py - Instagram'a resmi API ile Reel yükleme aracı (Instagram API with Instagram Login).

Sadece standart Python kütüphanesi kullanır, ek paket gerekmez.

Kullanım (reel-studio klasöründe, PowerShell'de):
  py araclar\\ig_yukle.py kontrol  --hesap sabahabertr
  py araclar\\ig_yukle.py yukle    --hesap sabahabertr --video videolar\\saba-tanitim.mp4 --aciklama-dosyasi aciklama.txt
  (ya da --video yerine herkese açık bir --video-url verilebilir)
  py araclar\\ig_yukle.py yenile   --hesap sabahabertr
  py araclar\\ig_yukle.py story    --hesap sabahabertr --gorsel <klasor>\\story.jpg   (ya da --video; EVET ister)

Story (Atahan'ın isteği, 14 Aralık 2026): yukle komutuna --story eklenirse Reel paylaşıldıktan hemen sonra
aynı video Story olarak da paylaşılır (otomatik modda da). Story paylaşılamazsa Reel geri alınmaz, sadece uyarı
yazılır. Story'ler log.md'ye "Story" / "Story otomatik" olarak yazılır ve günlük otomatik Reel sınırına sayılmaz.

Otomatik mod (zamanlanmış haber paylaşımı, EVET sormaz ama sıkı kontrol yapar):
  py araclar\\ig_yukle.py yukle --hesap sabahabertr --video <klasor>\\video.mp4 \\
      --aciklama-dosyasi <klasor>\\aciklama.txt --otomatik --rapor <klasor>\\rapor.json --saat 12:30 --story

Anahtarlar .env.local dosyasından okunur (asla ekrana yazılmaz):
  IG_SABAHABERTR_TOKEN=...      (Meta panelinden üretilen erişim anahtarı)
  IG_SABAHABERTR_USER_ID=...    (Meta panelinde hesap adının altındaki numara)
  SUPABASE_URL=...              (videonun geçici olarak konduğu Supabase projesi)
  SUPABASE_SECRET_KEY=...       (Supabase > Project Settings > API Keys > Secret key)

Güvenlik kuralları:
  - Sadece IZINLI_HESAPLAR listesindeki hesaplara paylaşım yapar.
  - Her paylaşımdan önce özeti gösterir ve klavyeden "EVET" yazılmasını bekler.
  - --otomatik modda EVET sorulmaz; onun yerine otomatik_kontrol() geçilmezse hiçbir şey paylaşılmaz:
    instagram/otomatik.txt "ACIK" olmalı, saat paylaşım aralığında olmalı, günde en fazla 3 otomatik
    paylaşım ve aralarında en az 2,5 saat. rapor.json'daki her haber ya TEK_KAYNAK_YETERLI listesindeki
    bir kaynakta (AA, TRT Haber, BBC Türkçe, Reuters gibi) yayımlanmış olmalı ya da en az 2 güvenilir
    sitede ve en az 2 bağımsız kökende (aynı ajansı aktaran siteler tek köken) doğrulanmış olmalı.
"""
import argparse
import datetime
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

import denetim

# Bulutta saat dilimi UTC olur; tarih ve paylaşım saatleri Türkiye saatine göre hesaplanmalı.
os.environ.setdefault("TZ", "Europe/Istanbul")
if hasattr(time, "tzset"):
    time.tzset()

API_SURUM = "v26.0"
# Meta panelindeki "Instagram API (Unified Login)" yapılandırması süresi dolmayan
# sistem kullanıcısı anahtarı verir; bu anahtar graph.facebook.com üzerinden çalışır.
HOST = "https://graph.facebook.com"

# Paylaşım yapılabilecek hesaplar. Kişisel hesaplar BİLEREK burada yok.
IZINLI_HESAPLAR = {"sabahabertr"}

KLASOR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_DOSYASI = os.path.join(KLASOR, ".env.local")
SUPABASE_KOVA = "reels"
LOG_DOSYASI = os.path.join(KLASOR, "instagram", "log.md")
OTOMATIK_ANAHTAR = os.path.join(KLASOR, "instagram", "otomatik.txt")

# Otomatik paylaşımda kabul edilen haber kaynaklarının alan adları.
GUVENILIR_ALANLAR = {
    "aa.com.tr", "trthaber.com", "bbc.com", "bbc.co.uk", "dw.com", "euronews.com",
    "ntv.com.tr", "haberturk.com", "hurriyet.com.tr", "reuters.com", "apnews.com",
    "trtspor.com.tr", "tff.org", "gov.tr",
    # 3 bağımsız köken kuralı için ek ajans ve yayın kuruluşları (13 Aralık 2026)
    "iha.com.tr", "dha.com.tr", "cnnturk.com", "milliyet.com.tr",
}
# Bu kaynaklardan birinde yayımlanan haber için ikinci kaynak aranmaz (Atahan'ın kuralı,
# 14 Aralık 2026: "haber eğer güvenilir bir kaynaktansa iki tarafa başvurma"). Ajanslar,
# kamu yayıncıları, uluslararası yayıncılar ve resmi kurumların kendi siteleri.
# Diğer sitelerde 2 site + 2 bağımsız köken kuralı devam eder.
TEK_KAYNAK_YETERLI = {
    "aa.com.tr", "trthaber.com", "trtspor.com.tr", "bbc.com", "bbc.co.uk", "reuters.com",
    "apnews.com", "dw.com", "gov.tr", "tff.org",
}
# Otomatik paylaşımın yapılabileceği saat aralıkları (bilgisayarın yerel saati).
# Prime time saatleri: 12:30, 18:00, 21:30 (Atahan'ın isteği, 23 Aralık 2026).
OTOMATIK_ARALIKLAR = [("12:00", "13:30"), ("17:30", "19:00"), ("21:00", "22:30")]
OTOMATIK_GUNLUK_EN_FAZLA = 3
OTOMATIK_EN_AZ_ARA_SAAT = 2.5  # 18:00 ile 21:30 arası 3,5 saat; geç kalan bülten takılmasın
YASAK_IFADELER = ["son dakika", "şok", "flaş", "inanılmaz", "—"]


def _tr_kucuk(metin):
    """Türkçe harflere duyarlı küçük harf: İ -> i, I -> ı (Python lower() İ'yi bozar)."""
    return str(metin).strip().replace("İ", "i").replace("I", "ı").lower()


def hata(mesaj):
    print("HATA: " + mesaj)
    sys.exit(1)


def env_oku():
    """Anahtarları .env.local'den okur; dosya yoksa (bulutta) ortam değişkenlerinden alır."""
    degerler = {}
    if not os.path.exists(ENV_DOSYASI):
        return dict(os.environ)
    with open(ENV_DOSYASI, encoding="utf-8-sig") as f:
        for satir in f:
            satir = satir.strip()
            if not satir or satir.startswith("#") or "=" not in satir:
                continue
            anahtar, deger = satir.split("=", 1)
            degerler[anahtar.strip()] = deger.strip().strip('"').strip("'")
    return degerler


def hesap_bilgisi(hesap):
    hesap = hesap.lower().strip().lstrip("@")
    if hesap not in IZINLI_HESAPLAR:
        hata(f"'{hesap}' izinli hesaplar listesinde değil. İzinli: {', '.join(sorted(IZINLI_HESAPLAR))}")
    env = env_oku()
    on_ek = "IG_" + hesap.upper()
    token = env.get(on_ek + "_TOKEN", "")
    if not token:
        hata(f".env.local içinde {on_ek}_TOKEN yok ya da boş.")
    return hesap, token, env.get(on_ek + "_USER_ID", "")


def istek(yontem, yol, token, veri=None):
    url = yol if yol.startswith("http") else f"{HOST}/{API_SURUM}/{yol}"
    govde = None
    if veri is not None:
        govde = urllib.parse.urlencode(veri).encode("utf-8")
    req = urllib.request.Request(url, data=govde, method=yontem)
    req.add_header("Authorization", "Bearer " + token)
    try:
        with urllib.request.urlopen(req, timeout=120) as yanit:
            return json.loads(yanit.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        try:
            ayrinti = json.loads(e.read().decode("utf-8")).get("error", {})
            mesaj = ayrinti.get("message", str(e))
        except Exception:
            mesaj = str(e)
        hata(f"Instagram API hatası ({e.code}): {mesaj}")
    except urllib.error.URLError as e:
        hata(f"Bağlantı hatası: {e.reason}")


def kullanici_bul(token, user_id):
    if not user_id:
        hata("USER_ID boş. .env.local içine IG_<HESAP>_USER_ID satırını ekle (Meta panelinde hesap adının altındaki numara).")
    bilgi = istek("GET", f"{user_id}?fields=id,username", token)
    bilgi["user_id"] = bilgi.get("id")
    return bilgi


def kontrol(args):
    hesap, token, user_id = hesap_bilgisi(args.hesap)
    bilgi = kullanici_bul(token, user_id)
    gercek_ad = (bilgi.get("username") or "").lower()
    print(f"Anahtar çalışıyor. Bağlı hesap: @{gercek_ad}")
    print(f"Instagram kullanıcı kimliği (USER_ID): {bilgi.get('user_id')}")
    if gercek_ad != hesap:
        print(f"UYARI: Anahtar @{gercek_ad} hesabına ait, ama --hesap {hesap} verildi. Paylaşım yapılmayacak.")
        return
    uid = user_id
    limit = istek("GET", f"{uid}/content_publishing_limit?fields=quota_usage,config", token)
    veri = (limit.get("data") or [{}])[0]
    kota = (veri.get("config") or {}).get("quota_total", "?")
    print(f"Son 24 saatte API ile yapılan paylaşım: {veri.get('quota_usage', '?')} / {kota}")
    env = env_oku()
    if env.get("SUPABASE_URL") and env.get("SUPABASE_SECRET_KEY"):
        url, anahtar = supabase_ayar()
        test_ad = "baglanti-testi.txt"
        supabase_istek("POST", f"{url}/storage/v1/object/{SUPABASE_KOVA}/{test_ad}", anahtar, b"test",
                       {"Content-Type": "text/plain", "x-upsert": "true"})
        supabase_istek("DELETE", f"{url}/storage/v1/object/{SUPABASE_KOVA}/{test_ad}", anahtar)
        print(f"Supabase çalışıyor: '{SUPABASE_KOVA}' klasörüne yükleme ve silme başarılı.")
    else:
        print("Supabase ayarı yok: --video ile dosya yüklemek için SUPABASE_URL ve SUPABASE_SECRET_KEY gerekli.")


def supabase_ayar():
    env = env_oku()
    url = env.get("SUPABASE_URL", "").rstrip("/")
    anahtar = env.get("SUPABASE_SECRET_KEY", "")
    if not url or not anahtar:
        hata(".env.local içinde SUPABASE_URL ve SUPABASE_SECRET_KEY olmalı.")
    return url, anahtar


def supabase_istek(yontem, url, anahtar, govde=None, basliklar=None):
    req = urllib.request.Request(url, data=govde, method=yontem)
    req.add_header("apikey", anahtar)
    for k, v in (basliklar or {}).items():
        req.add_header(k, v)
    try:
        with urllib.request.urlopen(req, timeout=300) as yanit:
            return yanit.read()
    except urllib.error.HTTPError as e:
        hata(f"Supabase hatası ({e.code}): {e.read().decode('utf-8', 'replace')[:300]}")
    except urllib.error.URLError as e:
        hata(f"Supabase bağlantı hatası: {e.reason}")


def videoyu_yukle(dosya, icerik_turu="video/mp4"):
    url, anahtar = supabase_ayar()
    boyut = os.path.getsize(dosya)
    if boyut > 50 * 1024 * 1024:
        hata(f"Video {boyut // (1024 * 1024)} MB; ücretsiz Supabase sınırı 50 MB.")
    zaman = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    ad = f"{zaman}-{os.path.basename(dosya)}".replace(" ", "-")
    with open(dosya, "rb") as f:
        veri = f.read()
    supabase_istek("POST", f"{url}/storage/v1/object/{SUPABASE_KOVA}/{ad}", anahtar, veri,
                   {"Content-Type": icerik_turu, "x-upsert": "true"})
    return ad, f"{url}/storage/v1/object/public/{SUPABASE_KOVA}/{ad}"


def videoyu_sil(ad):
    url, anahtar = supabase_ayar()
    try:
        supabase_istek("DELETE", f"{url}/storage/v1/object/{SUPABASE_KOVA}/{ad}", anahtar)
        print("Geçici video Supabase'den silindi.")
    except SystemExit:
        print(f"UYARI: Geçici video silinemedi, Supabase > Storage > {SUPABASE_KOVA} içinden elle silebilirsin: {ad}")


def log_yaz(hesap, medya_id, aciklama, tur="Reel"):
    os.makedirs(os.path.dirname(LOG_DOSYASI), exist_ok=True)
    zaman = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    ilk_satir = (aciklama.splitlines() or [""])[0][:80]
    with open(LOG_DOSYASI, "a", encoding="utf-8") as f:
        f.write(f"- {zaman} | @{hesap} | {tur} | medya id {medya_id} | {ilk_satir}\n")


def otomatik_paylasimlar():
    """log.md'deki otomatik paylaşımların zamanlarını döndürür."""
    zamanlar = []
    if os.path.exists(LOG_DOSYASI):
        with open(LOG_DOSYASI, encoding="utf-8") as f:
            for satir in f:
                if "| Reel otomatik |" in satir:
                    try:
                        zamanlar.append(datetime.datetime.strptime(satir[2:18], "%Y-%m-%d %H:%M"))
                    except ValueError:
                        pass
    return zamanlar


def aralikta(simdi):
    hm = simdi.strftime("%H:%M")
    return any(bas <= hm <= bit for bas, bit in OTOMATIK_ARALIKLAR)


def alan_adi(url):
    ad = urllib.parse.urlparse(url).hostname or ""
    ad = ad.lower()
    for guvenilir in GUVENILIR_ALANLAR:
        if ad == guvenilir or ad.endswith("." + guvenilir):
            return guvenilir
    return None


def otomatik_kontrol(args, aciklama):
    """Otomatik paylaşımdan önceki tüm kontroller. Biri bile geçmezse paylaşım iptal."""
    if not os.path.exists(OTOMATIK_ANAHTAR):
        hata("Otomatik paylaşım kapalı (instagram/otomatik.txt yok).")
    with open(OTOMATIK_ANAHTAR, encoding="utf-8-sig") as f:
        if f.readline().strip().upper() != "ACIK":
            hata("Otomatik paylaşım kapalı (instagram/otomatik.txt içinde ACIK yazmıyor).")
    if not args.video:
        hata("Otomatik modda --video verilmeli.")
    engel = denetim.sorun(args.video)
    if engel:
        hata(engel)
    if not args.rapor or not os.path.isfile(args.rapor):
        hata("Otomatik modda --rapor dosyası gerekli.")
    with open(args.rapor, encoding="utf-8") as f:
        rapor = json.load(f)

    haberler = rapor.get("haberler") or []
    # Tek haber denemesi (Atahan, 15 Aralık 2026): sadece 16 Aralık 2026'da bülten tek haberdir.
    # 17 Aralık 2026'dan itibaren instagram/tek-haber.txt ilk satırı ACIK ise tek haber modu açıktır.
    try:
        with open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "instagram", "tek-haber.txt"), encoding="utf-8") as _f:
            _acik = _f.readline().strip().upper() == "ACIK"
    except OSError:
        _acik = False
    tek_gun = _acik or time.strftime("%Y-%m-%d") in {"2026-12-16"}
    if tek_gun:
        # İşe yarar rehberde adımlar ayrı slayt olabilir (Atahan, 18 Aralık 2026): 3-4 kayıt, hepsi "İŞE YARAR".
        rehber = all(_tr_kucuk(h.get("kategori", "")) == "işe yarar" for h in haberler)
        if not (len(haberler) == 1 or (rehber and 3 <= len(haberler) <= 4)):
            hata("Tek haber modu açık: rapor.json'da tam 1 haber (işe yarar rehberde 3-4 slayt) olmalı.")
    elif not (3 <= len(haberler) <= 4):
        hata("rapor.json'da 3-4 haber olmalı.")
    konular = [_tr_kucuk(h.get("kategori", "")) for h in haberler]
    for konu in set(konular):
        if konu and konu != "işe yarar" and konular.count(konu) > 2:
            hata(f"Bültende aynı konudan ({konu}) 2'den fazla haber var.")
    for i, h in enumerate(haberler, 1):
        alanlar, kokenler = set(), set()
        for k in h.get("kaynaklar", []):
            alan = alan_adi(k.get("url", ""))
            if not alan:
                hata(f"{i}. haberin kaynağı güvenilir listede değil: {k.get('url')}")
            alanlar.add(alan)
            koken = (k.get("koken") or "").strip().lower()
            if not koken:
                hata(f"{i}. haberde bir kaynağın 'koken' alanı boş.")
            kokenler.add(koken)
        if not alanlar:
            hata(f"{i}. haberin hiç kaynağı yok.")
        if not (alanlar & TEK_KAYNAK_YETERLI):
            if len(alanlar) < 2:
                hata(f"{i}. haber için en az 2 farklı güvenilir site gerekli, {len(alanlar)} var "
                     "(ya da tek kaynak yeterli listesinden bir site).")
            if len(kokenler) < 2:
                hata(f"{i}. haber yeterli kökene ({', '.join(kokenler)}) dayanmıyor; en az 2 bağımsız köken "
                     "ya da tek kaynak yeterli listesinden bir site gerekli.")
        if h.get("hassas_konu") is not False:
            hata(f"{i}. haberde hassas_konu false değil. Paylaşım yapılmadı.")
        if h.get("siyasi") is not False:
            hata(f"{i}. haberde siyasi false değil. Siyasi haber paylaşılmaz.")
        if h.get("celiski") is not False:
            hata(f"{i}. haberde kaynaklar arası çelişki işaretli ya da boş. Paylaşım yapılmadı.")

    if "Kaynak" not in aciklama:
        hata("Açıklamada 'Kaynak' satırı yok.")
    if len(aciklama) > 2000 or aciklama.count("#") > 5:
        hata("Açıklama çok uzun ya da 5'ten fazla hashtag var.")
    kucuk = aciklama.lower()
    for ifade in YASAK_IFADELER:
        if ifade in kucuk:
            hata(f"Açıklamada yasak ifade var: {ifade}")

    simdi = datetime.datetime.now()
    if not aralikta(simdi):
        hata(f"Saat {simdi:%H:%M}: otomatik paylaşım aralığında değil.")
    gecmis = otomatik_paylasimlar()
    bugun = [z for z in gecmis if z.date() == simdi.date()]
    if len(bugun) >= OTOMATIK_GUNLUK_EN_FAZLA:
        hata("Bugünkü otomatik paylaşım sınırı doldu.")
    if gecmis and simdi - max(gecmis) < datetime.timedelta(hours=OTOMATIK_EN_AZ_ARA_SAAT):
        hata(f"Son otomatik paylaşımdan bu yana {OTOMATIK_EN_AZ_ARA_SAAT} saat geçmedi.")
    print(f"Otomatik kontroller geçti: {len(haberler)} haber, her biri güvenilir bir kaynakla doğrulandı; "
          f"bugün {len(bugun)} otomatik paylaşım yapılmış.")


def saati_bekle(saat):
    hedef = datetime.datetime.combine(datetime.date.today(),
                                      datetime.datetime.strptime(saat, "%H:%M").time())
    kalan = (hedef - datetime.datetime.now()).total_seconds()
    if kalan > 0:
        if kalan > 3 * 3600:
            hata(f"{saat} saatine 3 saatten fazla var, beklenmeyecek.")
        print(f"Paylaşım saati {saat} bekleniyor ({int(kalan // 60)} dk)...")
        time.sleep(kalan)


def yukle(args):
    hesap, token, user_id = hesap_bilgisi(args.hesap)
    if args.aciklama_dosyasi:
        with open(args.aciklama_dosyasi, encoding="utf-8") as f:
            aciklama = f.read().strip()
    else:
        aciklama = (args.aciklama or "").strip()
    if bool(args.video) == bool(args.video_url):
        hata("--video (bilgisayardaki dosya) ya da --video-url seçeneklerinden tam olarak birini ver.")
    if args.video and not os.path.isfile(args.video):
        hata(f"Video dosyası bulunamadı: {args.video}")
    if args.video_url and not args.video_url.startswith("https://"):
        hata("--video-url herkese açık bir https:// bağlantısı olmalı.")

    bilgi = kullanici_bul(token, user_id)
    gercek_ad = (bilgi.get("username") or "").lower()
    if gercek_ad != hesap:
        hata(f"USER_ID @{gercek_ad} hesabına ait, @{hesap} değil. Paylaşım iptal.")
    uid = user_id

    print("=" * 60)
    print(f"Hesap     : @{hesap}")
    print(f"Video     : {args.video or args.video_url}")
    print(f"Ana akışta da göster: {'evet' if args.akista_goster else 'hayır'}")
    print(f"Story olarak da paylaş: {'evet' if args.story else 'hayır'}")
    print("Açıklama  :")
    print(aciklama or "(boş)")
    print("=" * 60)
    if args.otomatik:
        if args.saat:
            saati_bekle(args.saat)
        otomatik_kontrol(args, aciklama)
    else:
        onay = input('Bu Reel\'i ŞİMDİ paylaşmak için büyük harflerle EVET yaz: ').strip().lstrip("\ufeff")
        if onay != "EVET":
            print("İptal edildi, hiçbir şey paylaşılmadı.")
            return

    gecici_ad = None
    video_url = args.video_url
    if args.video:
        print("Video geçici olarak Supabase'e yükleniyor...")
        gecici_ad, video_url = videoyu_yukle(args.video)
    # Kapak: --kapak verilmezse videonun yanındaki kapak.jpg kullanılır (varsa).
    kapak = args.kapak
    if not kapak and args.video:
        aday = os.path.join(os.path.dirname(os.path.abspath(args.video)), "kapak.jpg")
        kapak = aday if os.path.isfile(aday) else None
    kapak_ad, kapak_url = None, None
    if kapak:
        try:
            kapak_ad, kapak_url = videoyu_yukle(kapak, "image/jpeg")
            print(f"Kapak yüklendi: {os.path.basename(kapak)}")
        except SystemExit:
            print("UYARI: Kapak yüklenemedi, Instagram videodan kendisi kapak seçecek.")
    try:
        medya_id = yayinla(uid, token, video_url, aciklama, args.akista_goster, kapak_url)
        print(f"Paylaşıldı. Medya kimliği: {medya_id}")
        log_yaz(hesap, medya_id, aciklama, "Reel otomatik" if args.otomatik else "Reel")
        if args.video:
            # Haftalık rapor bu videoda ne yapıldığını buradan hatırlar. Hata paylaşımı etkilemez.
            try:
                import video_defteri
                video_defteri.ekle(medya_id, os.path.dirname(os.path.abspath(args.video)))
            except Exception as e:
                print(f"UYARI: video defterine yazılamadı: {e}")
        if args.story:
            # Aynı video, geçici bağlantı silinmeden Story olarak da paylaşılır. Hata Reel'i etkilemez.
            try:
                story_id = story_yayinla(uid, token, video_url, video=True)
                print(f"Story paylaşıldı. Medya kimliği: {story_id}")
                log_yaz(hesap, story_id, aciklama, "Story otomatik" if args.otomatik else "Story")
            except SystemExit:
                print("UYARI: Story paylaşılamadı (Reel paylaşıldı). Tekrar denenmeyecek.")
    finally:
        if gecici_ad:
            videoyu_sil(gecici_ad)
        if kapak_ad:
            videoyu_sil(kapak_ad)


def yayinla(uid, token, video_url, aciklama, akista_goster, kapak_url=None):
    veri = {
        "media_type": "REELS",
        "video_url": video_url,
        "caption": aciklama,
        "share_to_feed": "true" if akista_goster else "false",
    }
    kap = None
    if kapak_url:
        try:
            kap = istek("POST", f"{uid}/media", token, dict(veri, cover_url=kapak_url))
        except SystemExit:
            print("UYARI: Instagram kapağı kabul etmedi, kapaksız devam ediliyor.")
    if kap is None:
        kap = istek("POST", f"{uid}/media", token, veri)
    kap_id = kap.get("id")
    if not kap_id:
        hata("Instagram bir kapsayıcı kimliği döndürmedi.")
    print("Video Instagram'a gönderildi, işleniyor...")

    for _ in range(20):  # en fazla ~10 dakika
        time.sleep(30)
        durum = istek("GET", f"{kap_id}?fields=status_code,status", token)
        kod = durum.get("status_code")
        print(f"  durum: {kod}")
        if kod == "FINISHED":
            break
        if kod in ("ERROR", "EXPIRED"):
            hata(f"Video işlenemedi: {durum.get('status', kod)}")
    else:
        hata("Video 10 dakikada hazır olmadı. Daha sonra tekrar dene.")

    sonuc = istek("POST", f"{uid}/media_publish", token, {"creation_id": kap_id})
    return sonuc.get("id")


def story_yayinla(uid, token, medya_url, video):
    """Herkese açık bir video/görsel bağlantısını Instagram Story olarak paylaşır (resmi API, media_type=STORIES)."""
    veri = {"media_type": "STORIES", ("video_url" if video else "image_url"): medya_url}
    kap_id = istek("POST", f"{uid}/media", token, veri).get("id")
    if not kap_id:
        hata("Instagram Story için kapsayıcı kimliği döndürmedi.")
    for _ in range(20 if video else 6):
        time.sleep(15 if video else 5)
        kod = istek("GET", f"{kap_id}?fields=status_code", token).get("status_code")
        if kod == "FINISHED":
            break
        if kod in ("ERROR", "EXPIRED"):
            hata(f"Story işlenemedi: {kod}")
    else:
        hata("Story zamanında hazır olmadı.")
    return istek("POST", f"{uid}/media_publish", token, {"creation_id": kap_id}).get("id")


def story(args):
    """Tek bir görseli (1080x1920 .jpg) ya da videoyu Story olarak paylaşır. Her zaman EVET ister."""
    hesap, token, user_id = hesap_bilgisi(args.hesap)
    dosya = args.gorsel or args.video
    if bool(args.gorsel) == bool(args.video):
        hata("--gorsel ya da --video seçeneklerinden tam olarak birini ver.")
    if not os.path.isfile(dosya):
        hata(f"Dosya bulunamadı: {dosya}")
    bilgi = kullanici_bul(token, user_id)
    if (bilgi.get("username") or "").lower() != hesap:
        hata(f"USER_ID @{hesap} hesabına ait değil. Paylaşım iptal.")
    print("=" * 60)
    print(f"Hesap : @{hesap}")
    print(f"Story : {dosya}")
    print("=" * 60)
    onay = input("Bu Story'yi ŞİMDİ paylaşmak için büyük harflerle EVET yaz: ").strip().lstrip("\ufeff")
    if onay != "EVET":
        print("İptal edildi, hiçbir şey paylaşılmadı.")
        return
    gecici_ad, url = videoyu_yukle(dosya, "video/mp4" if args.video else "image/jpeg")
    try:
        story_id = story_yayinla(user_id, token, url, video=bool(args.video))
    finally:
        videoyu_sil(gecici_ad)
    print(f"Story paylaşıldı. Medya kimliği: {story_id}")
    log_yaz(hesap, story_id, os.path.basename(dosya), "Story")


def yenile(args):
    hesap_bilgisi(args.hesap)
    print("Bu anahtar türü (sistem kullanıcısı anahtarı) süresi dolmayan bir anahtardır, yenilemeye gerek yok.")
    print("Anahtar çalışmazsa Meta panelinde 'Generate token' ile yenisini üret ve .env.local'e koy.")


def main():
    p = argparse.ArgumentParser(description="Instagram resmi API ile Reel yükleme")
    alt = p.add_subparsers(dest="komut", required=True)

    k = alt.add_parser("kontrol", help="Anahtarı ve günlük paylaşım hakkını kontrol et")
    k.add_argument("--hesap", required=True)
    k.set_defaults(fonk=kontrol)

    y = alt.add_parser("yukle", help="Bir Reel paylaş (onay ister)")
    y.add_argument("--hesap", required=True)
    y.add_argument("--video", help="Bilgisayardaki .mp4 dosyası (geçici olarak Supabase'e yüklenir, sonra silinir)")
    y.add_argument("--video-url", help="Ya da herkese açık https:// video bağlantısı (mp4)")
    y.add_argument("--aciklama", help="Açıklama metni")
    y.add_argument("--aciklama-dosyasi", help="Açıklamanın bulunduğu .txt dosyası")
    y.add_argument("--sadece-reels", dest="akista_goster", action="store_false",
                   help="Reel'i ana akışta (profil ızgarası) gösterme")
    y.add_argument("--otomatik", action="store_true",
                   help="Zamanlanmış haber paylaşımı: EVET sormaz, otomatik kontrolleri uygular")
    y.add_argument("--rapor", help="Otomatik modda doğrulama raporu (rapor.json)")
    y.add_argument("--kapak", help="Kapak görseli (.jpg). Verilmezse videonun yanındaki kapak.jpg kullanılır")
    y.add_argument("--saat", help="Otomatik modda bu saate (SS:DD) kadar bekleyip paylaş")
    y.add_argument("--story", action="store_true", help="Reel'den hemen sonra aynı videoyu Story olarak da paylaş")
    y.set_defaults(fonk=yukle)

    st = alt.add_parser("story", help="Bir görseli ya da videoyu Story olarak paylaş (onay ister)")
    st.add_argument("--hesap", required=True)
    st.add_argument("--gorsel", help="1080x1920 .jpg görsel")
    st.add_argument("--video", help=".mp4 video (en fazla 60 sn)")
    st.set_defaults(fonk=story)

    r = alt.add_parser("yenile", help="Anahtar yenileme bilgisi")
    r.add_argument("--hesap", required=True)
    r.set_defaults(fonk=yenile)

    args = p.parse_args()
    args.fonk(args)


if __name__ == "__main__":
    main()
