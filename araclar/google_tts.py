#!/usr/bin/env python3
"""Google Cloud Text-to-Speech (Chirp 3 HD, tr-TR) ve aylık karakter sayacı.

Kullanım:
  python3 araclar/google_tts.py "metin" cikti.wav [--ses Charon]
  python3 araclar/google_tts.py --durum

Anahtar: GOOGLE_TTS_API_KEY (bulutta ortam değişkeni, laptopta .env.local). Asla yazdırılmaz.
Sınır: ayda AYLIK_SINIR karakter (ücretsiz katman 1.000.000). Sayaç Supabase'de tutulur
(SUPABASE_URL, SUPABASE_SECRET_KEY); bütün bulut işleri ve laptop aynı sayacı görür.
"""
import base64
import json
import os
import sys
import urllib.error
import urllib.request
import uuid
from datetime import datetime, timezone

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AYLIK_SINIR = 900_000
ADRES = "https://texttospeech.googleapis.com/v1/text:synthesize"
KOVA = "reels"              # ig_yukle.py'nin kullandığı Supabase kovası
ONEK = "tts-sayac"          # her istek için bir kayıt: tts-sayac/<yıl-ay>/<karakter>-<kimlik>


def _env(ad):
    """Ortam değişkeni, yoksa .env.local (laptop)."""
    d = os.environ.get(ad)
    yol = os.path.join(KOK, ".env.local")
    if not d and os.path.isfile(yol):
        with open(yol, encoding="utf-8-sig") as f:
            for satir in f:
                k, _, v = satir.partition("=")
                if k.strip() == ad:
                    d = v.strip().strip("\"'")
    if not d:
        raise RuntimeError(f"{ad} yok")
    return d.strip()


def _ay():
    return datetime.now(timezone.utc).strftime("%Y-%m")


# ---------------------------------------------------------------- sayaç (Supabase: bütün işler ve laptop ortak)
def _supabase(yontem, yol, govde=None, tur=None):
    anahtar = _env("SUPABASE_SECRET_KEY")
    basliklar = {"apikey": anahtar}
    if tur:                                  # DELETE'te gövde yok; Content-Type gönderilirse 400 döner
        basliklar["Content-Type"] = tur
    if anahtar.startswith("eyJ"):
        basliklar["Authorization"] = f"Bearer {anahtar}"
    istek = urllib.request.Request(_env("SUPABASE_URL").rstrip("/") + "/storage/v1/" + yol,
                                   data=govde, headers=basliklar, method=yontem)
    try:
        with urllib.request.urlopen(istek, timeout=30) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"sayaç (Supabase) HTTP {e.code}") from None


def kullanilan():
    """Bu ay ayrılmış toplam karakter."""
    toplam, atla = 0, 0
    while True:
        govde = json.dumps({"prefix": f"{ONEK}/{_ay()}", "limit": 1000, "offset": atla}).encode()
        liste = json.loads(_supabase("POST", f"object/list/{KOVA}", govde, "application/json"))
        toplam += sum(int(o["name"].split("-")[0]) for o in liste)
        if len(liste) < 1000:
            return toplam
        atla += 1000


def _say(adet):
    """İstekten ÖNCE kayıt açar, sonra toplar: aynı anda çalışan iki iş de sınırı aşamaz.
    Sayaca ulaşılamazsa hata verir (sayamıyorsak seslendirme yapmayız)."""
    ad = f"{ONEK}/{_ay()}/{adet}-{uuid.uuid4().hex}.mp4"
    _supabase("POST", f"object/{KOVA}/{ad}", b"0", "video/mp4")
    toplam = kullanilan()
    if toplam > AYLIK_SINIR:
        _supabase("DELETE", f"object/{KOVA}/{ad}")
        raise RuntimeError(f"aylık karakter sınırı dolar ({toplam} > {AYLIK_SINIR})")


def seslendir(metin, hedef, ses="Charon", hiz=1.0):
    """metin -> 44.1 kHz mono wav dosyası. Sınır aşılacaksa istek hiç atılmaz."""
    anahtar = _env("GOOGLE_TTS_API_KEY")
    _say(len(metin))
    govde = {"input": {"text": metin},
             "voice": {"languageCode": "tr-TR", "name": f"tr-TR-Chirp3-HD-{ses}"},
             "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 44100, "speakingRate": hiz}}
    istek = urllib.request.Request(ADRES, data=json.dumps(govde).encode(),
                                   headers={"X-Goog-Api-Key": anahtar, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(istek, timeout=60) as r:
            ham = base64.b64decode(json.load(r)["audioContent"])
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"Google TTS HTTP {e.code}") from None
    with open(hedef, "wb") as f:
        f.write(ham)
    return hedef


def main():
    a = sys.argv[1:]
    ses = "Charon"
    if "--ses" in a:
        i = a.index("--ses")
        ses = a[i + 1]
        del a[i:i + 2]
    if a == ["--durum"]:
        print(f"{_ay()}: {kullanilan()} / {AYLIK_SINIR} karakter")
        return
    if len(a) != 2:
        print(__doc__)
        sys.exit(2)
    try:
        seslendir(a[0], a[1], ses)
    except (RuntimeError, OSError, ValueError, KeyError) as e:
        print(f"HATA: {e}", file=sys.stderr)
        sys.exit(1)
    print(f"{a[1]} ({ses}) | bu ay {kullanilan()} / {AYLIK_SINIR} karakter")


if __name__ == "__main__":
    main()
