#!/usr/bin/env python3
"""Google Cloud Text-to-Speech (Chirp 3 HD, tr-TR) ve aylık karakter sayacı.

Kullanım:
  python3 araclar/google_tts.py "metin" cikti.wav [--ses Charon]
  python3 araclar/google_tts.py --durum

Anahtar: GOOGLE_TTS_API_KEY (bulutta ortam değişkeni, laptopta .env.local). Asla yazdırılmaz.
Sınır: ayda AYLIK_SINIR karakter (ücretsiz katman 1.000.000). Sayaç instagram/tts-sayac.json
dosyasındadır; bulut görevinde kalıcı olması için bu dosyanın da depoya kaydedilmesi gerekir.
"""
import base64
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAYAC = os.path.join(KOK, "instagram", "tts-sayac.json")
AYLIK_SINIR = 900_000
ADRES = "https://texttospeech.googleapis.com/v1/text:synthesize"


def _anahtar():
    a = os.environ.get("GOOGLE_TTS_API_KEY")
    yol = os.path.join(KOK, ".env.local")
    if not a and os.path.isfile(yol):
        for satir in open(yol, encoding="utf-8-sig"):
            ad, _, deger = satir.partition("=")
            if ad.strip() == "GOOGLE_TTS_API_KEY":
                a = deger.strip().strip("\"'")
    if not a:
        raise RuntimeError("GOOGLE_TTS_API_KEY yok")
    return a.strip()


def _oku():
    """Sayaç dosyası bozuksa hata verir: sayamıyorsak seslendirme yapmayız."""
    if not os.path.isfile(SAYAC):
        return {}
    with open(SAYAC, encoding="utf-8") as f:
        return json.load(f)


def _ay():
    return datetime.now(timezone.utc).strftime("%Y-%m")


def kullanilan():
    return int(_oku().get(_ay(), 0))


def _say(adet):
    """İstekten ÖNCE sayar; istek başarısız olsa da sayılı kalır (temkinli taraf)."""
    veri = _oku()
    yeni = int(veri.get(_ay(), 0)) + adet
    if yeni > AYLIK_SINIR:
        raise RuntimeError(f"aylık karakter sınırı dolar ({yeni} > {AYLIK_SINIR})")
    veri[_ay()] = yeni
    os.makedirs(os.path.dirname(SAYAC), exist_ok=True)
    with open(SAYAC + ".tmp", "w", encoding="utf-8") as f:
        json.dump(veri, f, indent=1, sort_keys=True)
    os.replace(SAYAC + ".tmp", SAYAC)


def seslendir(metin, hedef, ses="Charon", hiz=1.0):
    """metin -> 44.1 kHz mono wav dosyası. Sınır aşılacaksa istek hiç atılmaz."""
    anahtar = _anahtar()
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
    except (RuntimeError, OSError, ValueError) as e:
        print(f"HATA: {e}", file=sys.stderr)
        sys.exit(1)
    print(f"{a[1]} ({ses}) | bu ay {kullanilan()} / {AYLIK_SINIR} karakter")


if __name__ == "__main__":
    main()
