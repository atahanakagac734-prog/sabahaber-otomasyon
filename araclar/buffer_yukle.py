#!/usr/bin/env python3
"""
buffer_yukle.py - SabaHaber videosunu Buffer'ın resmi API'si üzerinden TikTok'a yayınlar.

Neden Buffer (Atahan'ın kararı, 22 Aralık 2026): kendi TikTok uygulamamız denetimden geçmedi; Buffer'ın TikTok
bağlantısı onaylı olduğu için video telefondan bir şeye basmadan yayınlanır. Ücretsiz plan yeter.
Sadece standart Python kütüphanesi kullanır.

Anahtar ortam değişkeninden (bulut) ya da .env.local'den (laptop) okunur, asla ekrana yazılmaz:
  BUFFER_API_KEY=...   (publish.buffer.com/settings/api)

Kullanım:
  python3 araclar/buffer_yukle.py kontrol
  python3 araclar/buffer_yukle.py yukle --video <klasor>/video.mp4 --aciklama-dosyasi <klasor>/aciklama.txt [--otomatik]

"yukle" paylaşmadan önce özeti gösterir ve EVET bekler. --otomatik (rutin bülten) EVET sormaz ama
tt_yukle.py'deki kontrollerin hepsi geçmeden yayınlamaz: instagram/otomatik.txt ACIK, son TikTok yüklemesinden
en az 2 saat, günde en fazla 3, "Kaynak" satırı var, yasak ifade yok. Anahtar yoksa "BUFFER AYARLI DEĞİL"
yazıp hatasız çıkar. --otomatik ayrıca instagram/tiktok.txt ilk satırında ACIK ister. Hata olursa tekrar denemez (aynı video iki kez gitmesin).
"""
import argparse
import base64
import json
import os
import time
import urllib.error
import urllib.request

import denetim
from tt_yukle import ENV_DOSYASI, LOG_TUR_OTOMATIK, aciklama_oku, hata, log_yaz, otomatik_kontrol

API = "https://api.buffer.com"
# Bültende TikTok anahtarı: ilk satırı ACIK olmalı. İlk deneme videosu başarılı olunca açılır.
BULTEN_ANAHTARI = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "instagram", "tiktok.txt")
YUKLEME = "https://uploads.buffer.com/uploads"


def anahtar():
    if os.environ.get("BUFFER_API_KEY"):
        return os.environ["BUFFER_API_KEY"]
    if os.path.exists(ENV_DOSYASI):
        with open(ENV_DOSYASI, encoding="utf-8") as f:
            for satir in f:
                if satir.startswith("BUFFER_API_KEY="):
                    return satir.split("=", 1)[1].strip().strip('"')
    return ""


def bulten_acik():
    if not os.path.exists(BULTEN_ANAHTARI):
        return False
    with open(BULTEN_ANAHTARI, encoding="utf-8-sig") as f:
        return f.readline().strip().upper() == "ACIK"


def istek(url, govde, basliklar):
    r = urllib.request.Request(url, data=govde, headers=dict(basliklar, **{"User-Agent": "sabahaber-otomasyon"}),
                               method="POST")
    try:
        with urllib.request.urlopen(r, timeout=300) as a:
            return json.loads(a.read().decode("utf-8", "replace") or "{}")
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"Buffer hatası ({e.code}): {e.read().decode('utf-8', 'replace')[:300]}")
    except urllib.error.URLError as e:
        raise RuntimeError(f"Buffer bağlantı hatası: {e.reason}")


def sorgu(token, metin, degisken=None):
    s = istek(API, json.dumps({"query": metin, "variables": degisken or {}}).encode(),
              {"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    if s.get("errors"):
        raise RuntimeError("Buffer: " + "; ".join(str(x.get("message")) for x in s["errors"])[:300])
    return s["data"]


def tiktok_kanali(token):
    """(organizasyon id, kanal) döner; tam 1 TikTok kanalı olmalı."""
    orglar = sorgu(token, "query { account { organizations { id } } }")["account"]["organizations"]
    bulunan = []
    for o in orglar:
        kanallar = sorgu(token, "query($i: ChannelsInput!) { channels(input: $i) { id name service } }",
                         {"i": {"organizationId": o["id"]}})["channels"]
        bulunan += [(o["id"], k) for k in kanallar if str(k.get("service", "")).lower() == "tiktok"]
    if len(bulunan) != 1:
        raise RuntimeError(f"Buffer'da tam 1 TikTok kanalı bağlı olmalı, bulunan: {len(bulunan)}")
    return bulunan[0]


def videoyu_yukle(token, org, dosya):
    boyut = os.path.getsize(dosya)
    if boyut > 100 * 1024 * 1024:
        raise RuntimeError("Video 100 MB'tan büyük; tek istekte yükleme sınırı.")
    b64 = lambda m: base64.b64encode(m.encode()).decode()
    with open(dosya, "rb") as f:
        veri = f.read()
    s = istek(YUKLEME, veri, {
        "Authorization": f"Bearer {token}",
        "Tus-Resumable": "1.0.0",
        "Content-Type": "application/offset+octet-stream",
        "Upload-Length": str(boyut),
        "Upload-Metadata": f"filename {b64(os.path.basename(dosya))},organizationId {b64(org)}",
    })
    if not s.get("id"):
        raise RuntimeError("Video yüklenemedi: " + str(s)[:300])
    # Buffer videoyu işleyene kadar bekle (en fazla ~4 dakika).
    bekle = 5
    for _ in range(8):
        if s.get("status") == "ready":
            break
        if s.get("status") == "failed":
            raise RuntimeError("Buffer videoyu işleyemedi.")
        time.sleep(bekle)
        bekle = min(bekle * 2, 60)
        v = sorgu(token, "query($i: AssetsInput!) { assets(input: $i) { edges { node { id status } } } }",
                  {"i": {"organizationId": org, "ids": [s["id"]]}})
        for kenar in v["assets"]["edges"]:
            s["status"] = kenar["node"]["status"]
    return s["id"]


def yayinla(token, kanal_id, asset_id, aciklama):
    s = sorgu(token, """mutation($i: CreatePostInput!) { createPost(input: $i) {
        ... on PostActionSuccess { post { id } }
        ... on MutationError { message } } }""", {"i": {
        "channelId": kanal_id,
        "text": aciklama,
        "schedulingType": "automatic",
        "mode": "shareNow",
        "assets": [{"video": {"id": asset_id, "metadata": {"thumbnailOffset": 1000}}}],
    }})["createPost"]
    if not s.get("post"):
        raise RuntimeError("Buffer paylaşımı kabul etmedi: " + str(s.get("message")))
    return s["post"]["id"]


def durum_bekle(token, post_id):
    """Yayın sonucunu bekler. Sorgu başarısız olursa paylaşımı geri almaz, 'bilinmiyor' döner."""
    son = "bilinmiyor"
    for _ in range(12):
        time.sleep(10)
        try:
            son = sorgu(token, "query($i: PostInput!) { post(input: $i) { status } }",
                        {"i": {"id": post_id}})["post"]["status"]
        except (RuntimeError, KeyError, TypeError) as e:
            print("Durum okunamadı:", e)
            break
        if son in ("sent", "error"):
            break
    return son


def komut_kontrol(_):
    token = anahtar()
    if not token:
        hata("BUFFER_API_KEY yok.")
    _, k = tiktok_kanali(token)
    print("Buffer bağlı. TikTok kanalı:", k.get("name"))


def komut_yukle(a):
    if a.otomatik and not bulten_acik():
        print("TIKTOK BÜLTENDE KAPALI: instagram/tiktok.txt içinde ACIK yazmıyor, yükleme yapılmadı.")
        return
    token = anahtar()
    if not token:
        if a.otomatik:
            print("BUFFER AYARLI DEĞİL: BUFFER_API_KEY yok, TikTok'a yükleme yapılmadı.")
            return
        hata("BUFFER_API_KEY yok.")
    if not os.path.isfile(a.video):
        hata("--video bir .mp4 dosyası olmalı.")
    metin = aciklama_oku(a.aciklama_dosyasi)
    if not metin:
        hata("Açıklama boş.")
    if a.otomatik:
        engel = denetim.sorun(a.video)
        if engel:
            hata(engel)
        otomatik_kontrol(metin)
    org, kanal = tiktok_kanali(token)
    print(f"Hesap: {kanal.get('name')}\nVideo: {a.video}\nBaşlık: {metin[:200]}")
    if not a.otomatik and input("TikTok'ta ŞİMDİ yayınlamak için EVET yaz: ").strip() != "EVET":
        hata("İptal edildi.")
    asset = videoyu_yukle(token, org, a.video)
    pid = yayinla(token, kanal["id"], asset, metin)
    log_yaz(pid + " (buffer)", metin, LOG_TUR_OTOMATIK if a.otomatik else "TikTok")
    sonuc = durum_bekle(token, pid)
    print("Buffer paylaşım id:", pid, "| durum:", sonuc)
    if sonuc == "error":
        hata("Buffer yayını başarısız bildirdi; Buffer panelindeki hataya bak. Tekrar deneme.")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    alt = p.add_subparsers(dest="komut", required=True)
    alt.add_parser("kontrol").set_defaults(f=komut_kontrol)
    y = alt.add_parser("yukle")
    y.add_argument("--video", required=True)
    y.add_argument("--aciklama-dosyasi", required=True)
    y.add_argument("--otomatik", action="store_true", help="Rutin bülten: EVET sormaz, otomatik kontrolleri yapar")
    y.set_defaults(f=komut_yukle)
    a = p.parse_args()
    try:
        a.f(a)
    except RuntimeError as e:
        hata(str(e))


if __name__ == "__main__":
    main()
