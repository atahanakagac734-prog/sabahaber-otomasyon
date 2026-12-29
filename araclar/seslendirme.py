#!/usr/bin/env python3
"""
seslendirme.py - Haber seslendirmesi (Atahan'ın isteği, 15 Aralık 2026).

Sadece Gemini TTS (GEMINI_API_KEY). Atahan'ın kararı (15 Aralık 2026): Gemini limiti dolarsa ya da cevap vermezse
edge-tts/Piper gibi yedek ses KULLANILMAZ; None döner ve bülten sessiz (müzik + efekt) yapılır. Bülten asla durmaz.
Kredi harcayan araç kullanılmaz; Gemini ücretsiz katmandır. Anahtar sadece ortam değişkeninden okunur,
asla yazdırılmaz ya da dosyaya konmaz.

Ses seçimi tek değişkendir: aşağıdaki SES_ADI (ya da TTS_SES ortam değişkeni).
  Charon = derin, ciddi spiker (varsayılan)   Puck = canlı, şakacı
Okuma hızı: HIZ_ENFAZLA (en fazla bu kadar hızlandırılır; üstü için bölüm uzatılır).

Kullanım (elle haber ya da deneme):
  python3 araclar/seslendirme.py "Okunacak metin" cikti.wav [--ses Puck] [--hiz 1.1]
  python3 araclar/seslendirme.py --haber videolar/otomatik/<klasör>/haber.json   (kancanın sesini üretir, süresini yazar)
Kod içinden: seslendir_bulten(b, klasor) -> {"kanca": (wav, sn)} ya da None. Rutin bültende SADECE kanca okunur.
"""
import base64
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import wave

import numpy as np

SES_ADI = "Charon"            # <- tek değişken: Puck / Charon / Kore / Fenrir ...
HIZ_ENFAZLA = 1.25            # sığmayan metin en fazla bu kadar hızlandırılır
GEMINI_MODELLER = ["gemini-2.5-flash-preview-tts", "gemini-3.1-flash-tts-preview",
                   "gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]   # biri dolarsa sıradakine geçilir
HIZ_TABAN = 1.15              # kanca her zaman en az bu kadar hızlı okunur (Atahan, 16 Aralık 2026: "daha hızlı konuşsun")
YONERGE = ("Say in Turkish like an excited, high-energy news presenter. Start with a high, punchy, "
           "enthusiastic tone right from the first word, then keep a fast, lively, upbeat pace. "
           "No added words, read exactly this text: ")
# Açılış cümlesi (Atahan, 29 Aralık 2026, numaralı örneklerden 3'ü seçti: "girişleri bunla devam et")
GIRIS_MODELI = "gemini-3.1-flash-tts-preview"      # ses SES_ADI (Charon), yönerge YONERGE, hız HIZ_TABAN
SR = 44100
ONBELLEK = os.path.join(os.environ.get("TMPDIR", "/tmp"), "sabahaber-tts-onbellek")


# ---------------------------------------------------------------- metin hazırlama
def okunus(metin):
    """Ekran yazısını konuşmaya uygun hâle getirir (rakam, simge, kısaltma)."""
    m = metin.replace("—", ", ").replace("–", "-")
    m = re.sub(r"%\s?(\d+(?:[.,]\d+)?)", r"yüzde \1", m)
    m = re.sub(r"(\d+(?:[.,]\d+)?)\s?%", r"yüzde \1", m)
    m = re.sub(r"(\d+(?:[.,]\d+)?)\s?₺", r"\1 lira", m)
    m = re.sub(r"₺\s?(\d+(?:[.,]\d+)?)", r"\1 lira", m)
    m = re.sub(r"\bkm/s(?:aat)?\b", "kilometre", m)
    m = re.sub(r"\bTL\b", "lira", m)
    m = re.sub(r"(\d+)-(\d+)", r"\1, \2", m)          # skor: 3-1 -> "3, 1"
    m = re.sub(r"\babonman(ı|ın|ına|ını|a|lar)\b", r"abonman'\1", m, flags=re.I)   # TTS "abonamın" diye okuyordu
    m = re.sub(r"\bF1\b", "Ef bir", m)
    m = re.sub(r"\bDELTAV\b", "Delta Ve", m)
    m = re.sub(r"\s+", " ", m).strip()
    return m


def haber_metni(h):
    """Haberin seslendirme metni: `seslendirme` alanı varsa o, yoksa başlık + tek cümle (ekrandakiyle aynı)."""
    if h.get("seslendirme"):
        return okunus(h["seslendirme"])
    b = h["baslik"].rstrip(".!? ")
    d = h["detaylar"][0].rstrip(" ")
    if d[-1] not in ".!?":
        d += "."
    return okunus(f"{b}. {d}")


# ---------------------------------------------------------------- motorlar
def _pcm_to_wav(pcm, hz=24000):
    bio = io.BytesIO()
    with wave.open(bio, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(hz)
        w.writeframes(pcm)
    return bio.getvalue()


def _gemini(metin, ses, model, deneme=2, yonerge=None):
    anahtar = os.environ.get("GEMINI_API_KEY")
    if not anahtar:
        raise RuntimeError("GEMINI_API_KEY yok")
    govde = {"contents": [{"parts": [{"text": (YONERGE if yonerge is None else yonerge) + metin}]}],
             "generationConfig": {"responseModalities": ["AUDIO"],
                                  "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": ses}}}}}
    veri = json.dumps(govde).encode()
    son = None
    for k in range(deneme):
        istek = urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
            data=veri, headers={"x-goog-api-key": anahtar, "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(istek, timeout=90) as r:
                d = json.load(r)
            p = d["candidates"][0]["content"]["parts"][0]["inlineData"]
            ham = base64.b64decode(p["data"])
            if "wav" in p.get("mimeType", "").lower() or ham[:4] == b"RIFF":
                return ham
            m = re.search(r"rate=(\d+)", p.get("mimeType", ""))
            return _pcm_to_wav(ham, int(m.group(1)) if m else 24000)
        except urllib.error.HTTPError as e:
            son = RuntimeError(f"HTTP {e.code}")
            if e.code in (429, 500, 503) and k + 1 < deneme:
                time.sleep(4 * (k + 1))
                continue
            raise son
        except (KeyError, IndexError, ValueError, urllib.error.URLError, TimeoutError) as e:
            son = RuntimeError(type(e).__name__)
            if k + 1 < deneme:
                time.sleep(2)
                continue
    raise son or RuntimeError("bilinmeyen hata")


# ---------------------------------------------------------------- ses işleme
def _wav_yap(ham, hedef, hiz=1.0):
    """Ham ses (wav/mp3) -> 44.1 kHz mono wav; baştaki/sondaki sessizlik kırpılır, hız ayarlanır, seviye eşitlenir."""
    ara = hedef + ".ham"
    open(ara, "wb").write(ham)
    filtre = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05," \
             "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse"
    if abs(hiz - 1.0) > 0.01:
        filtre += f",atempo={hiz:.3f}"
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", ara, "-af", filtre, "-ar", str(SR),
                        "-ac", "1", hedef], capture_output=True)
    os.remove(ara)
    if r.returncode != 0 or not os.path.isfile(hedef):
        raise RuntimeError("ffmpeg ses işleyemedi")
    return sure_oku(hedef)


def sure_oku(yol):
    with wave.open(yol, "rb") as w:
        return w.getnframes() / w.getframerate()


def oku(yol):
    """wav -> float32 mono dizi (44.1 kHz); RMS yaklaşık -18 dBFS'e eşitlenir, tepe 0.9'u geçmez."""
    with wave.open(yol, "rb") as w:
        a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    rms = float(np.sqrt(np.mean(a ** 2))) or 1e-6
    a = a * (0.125 / rms)
    tepe = float(np.max(np.abs(a))) or 1
    if tepe > 0.9:
        a = a * (0.9 / tepe)
    return a


def _cok_uzun(ham, metin):
    """Yedek Gemini modelleri bazen yönergeyi de sesli okuyor (22 Aralık 2026: 3 sn'lik cümle 14 sn çıktı).
    Ses, metnin rahat okunma süresinden belirgin uzunsa True. Rakamlar okununca uzadığı için 6 harf sayılır."""
    with tempfile.TemporaryDirectory() as kl:
        sure = _wav_yap(ham, os.path.join(kl, "olcu.wav"))
    harf = sum(6 if h.isdigit() else 1 for h in metin)
    return sure > 2.0 + harf / 8


def _uret_tek(metin, ses, durum, yonerge=None):
    """Bir parça için (önbellekli) ham ses. durum: {'model': i}; model dolarsa sıradaki Gemini modeline geçilir."""
    os.makedirs(ONBELLEK, exist_ok=True)
    kimlik = hashlib.sha1(f"{ses}|{yonerge or YONERGE}|{metin}".encode()).hexdigest()[:16]
    onb = os.path.join(ONBELLEK, f"gemini-{kimlik}.ham")
    if os.path.isfile(onb):
        return open(onb, "rb").read()
    while durum["model"] < len(GEMINI_MODELLER):
        model = GEMINI_MODELLER[durum["model"]]
        try:
            ham = _gemini(metin, ses, model, yonerge=yonerge)
            if _cok_uzun(ham, metin):
                print(f"Gemini TTS ({model}) yönergeyi de okudu, yönergesiz yeniden üretiliyor.", file=sys.stderr)
                ham = _gemini(metin, ses, model, yonerge="")
                if _cok_uzun(ham, metin):
                    raise RuntimeError("ses metne göre çok uzun")
            open(onb, "wb").write(ham)
            return ham
        except RuntimeError as e:
            print(f"Gemini TTS ({model}) olmadı: {e}", file=sys.stderr)
            if "GEMINI_API_KEY" in str(e):
                break
            durum["model"] += 1
    raise RuntimeError("Gemini cevap vermedi ya da günlük limit doldu")


def _google_parcalari(parcalar, klasor, ses):
    """Ana ses: Google Chirp 3 HD (araclar/google_tts.py, aylık sayaçlı). Biri bile olmazsa None
    döner ve videonun tamamı Gemini ile üretilir (tek videoda iki ayrı ses olmasın)."""
    sonuc = {}
    try:
        import google_tts
        for ad, metin in parcalar.items():
            kimlik = hashlib.sha1(f"{ses}|{metin}".encode()).hexdigest()[:16]
            os.makedirs(ONBELLEK, exist_ok=True)
            onb = os.path.join(ONBELLEK, f"google-{kimlik}.wav")
            if not os.path.isfile(onb):
                google_tts.seslendir(metin, onb + ".yeni", ses)
                os.replace(onb + ".yeni", onb)
            yol = os.path.join(klasor, f"ses-{ad}.wav")
            with open(onb, "rb") as f:
                sonuc[ad] = (yol, _wav_yap(f.read(), yol))
    except Exception as e:   # noqa: BLE001 - Gemini denenecek
        print(f"Google TTS olmadı, Gemini deneniyor: {type(e).__name__}: {e}", file=sys.stderr)
        return None
    print(f"Seslendirme: Google Chirp 3 HD ({ses}), {len(sonuc)} parça.")
    return sonuc


def _giris_sesi(sonuc, ad, metin, ses):
    """İlk parçayı GIRIS_MODELI ile yeniden okur. Olmazsa öteki ses kalır ve UYARI yazılır."""
    try:
        os.makedirs(ONBELLEK, exist_ok=True)
        kimlik = hashlib.sha1(f"{GIRIS_MODELI}|{ses}|{YONERGE}|{metin}".encode()).hexdigest()[:16]
        onb = os.path.join(ONBELLEK, f"giris-{kimlik}.ham")
        if os.path.isfile(onb):
            ham = open(onb, "rb").read()
        else:
            ham = _gemini(metin, ses, GIRIS_MODELI, yonerge=YONERGE)
            if _cok_uzun(ham, metin):
                raise RuntimeError("yönergeyi de okudu")
            open(onb, "wb").write(ham)
        yol = sonuc[ad][0]
        sonuc[ad] = (yol, _wav_yap(ham, yol))
        print(f"Giriş sesi: {GIRIS_MODELI} ({ses}).")
    except Exception as e:   # noqa: BLE001 - video durmasın
        print(f"UYARI: giriş sesi okunamadı, giriş diğer sesle çıktı (paylaşım mesajında söyle): {e}", file=sys.stderr)


def parcalari_uret(parcalar, klasor, ses=None, yonergeler=None):
    """parcalar: {ad: metin}. Önce Google Chirp 3 HD, olmazsa Gemini; ikisi de olmazsa None (sessiz video).
    Dönüş: {ad: (wav_yolu, saniye)} ya da None."""
    ses = ses or os.environ.get("TTS_SES") or SES_ADI
    os.makedirs(klasor, exist_ok=True)
    sonuc = _google_parcalari(parcalar, klasor, ses)
    ilk = next(iter(parcalar))
    if sonuc:
        _giris_sesi(sonuc, ilk, parcalar[ilk], ses)
        return sonuc
    durum = {"model": 0}
    sonuc = {}
    try:
        for ad, metin in parcalar.items():
            ham = _uret_tek(metin, ses, durum, (yonergeler or {}).get(ad))
            yol = os.path.join(klasor, f"ses-{ad}.wav")
            sonuc[ad] = (yol, _wav_yap(ham, yol))
        print(f"Seslendirme: Gemini ({ses}), {len(sonuc)} parça.")
        _giris_sesi(sonuc, ilk, parcalar[ilk], ses)
        return sonuc
    except Exception as e:   # noqa: BLE001 - bülten durmasın
        print(f"Seslendirme yok, sessiz (müzik + efekt) video yapılacak: {type(e).__name__}: {e}", file=sys.stderr)
        return None


def hizlandir(wav_yolu, hiz):
    """Parçayı `hiz` kadar hızlandırır (yerinde); yeni süreyi döndürür."""
    if hiz <= 1.01:
        return sure_oku(wav_yolu)
    tmp = wav_yolu + ".h.wav"
    r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav_yolu, "-af", f"atempo={hiz:.3f}",
                        "-ar", str(SR), "-ac", "1", tmp], capture_output=True)
    if r.returncode == 0:
        os.replace(tmp, wav_yolu)
    return sure_oku(wav_yolu)


def seslendir_bulten(b, klasor, ses=None):
    """Sadece bültenin başındaki kancayı (hook) seslendirir (Atahan'ın kararı, 15 Aralık 2026): dikkat çekmek için.
    Haber başlıkları, cümleler ve kapanış okunmaz. Dönüş: {"kanca": (wav, sn)} ya da None (sessiz)."""
    if not b.get("kanca"):
        return None
    return parcalari_uret({"kanca": okunus(b["kanca"])}, klasor, ses)


# Tam seslendirme (TEK SEFERLİK DENEME, Atahan, 20 Aralık 2026): kanca + haber metni + kapanış okunur.
HIZ_GOVDE = 1.08  # tam seslendirmede haber ve kapanış sesi bu kadar hızlandırılır (Atahan, 20 Aralık 2026: 1.2 fazla hızlıydı, ilk hâl yavaştı; hızlı ama 1.2'den çok daha az)
YONERGE_GOVDE = ("Say in Turkish like a clear, confident news presenter: steady medium-fast pace, "
                 "natural pauses at full stops, no added words, read exactly this text: ")


def seslendir_tam(b, klasor, ses=None):
    """Kanca (eski yönerge, heyecanlı), her haberin başlık+cümlesi ve kapanış baştan sona okunur.
    Dönüş: {"kanca", "haber0".., "kapanis": (wav, sn)} ya da None (sessiz). Rutin bülten bunu çağırmaz."""
    parcalar, yon = {}, {}
    if b.get("kanca"):
        parcalar["kanca"] = okunus(b["kanca"])
    for i, h in enumerate(b["haberler"]):
        # Atahan, 20 Aralık 2026: slaytlarda sadece başlık okunur, alttaki kısa bilgi cümlesi okunmaz
        parcalar[f"haber{i}"] = okunus(h.get("seslendirme") or h["baslik"])
        yon[f"haber{i}"] = YONERGE_GOVDE
    parcalar["kapanis"] = "SabaHaber'i takip et."
    yon["kapanis"] = YONERGE_GOVDE
    return parcalari_uret(parcalar, klasor, ses, yon)


# ---------------------------------------------------------------- komut satırı
def main():
    a = sys.argv[1:]
    ses = None
    hiz = 1.0
    if "--ses" in a:
        i = a.index("--ses")
        ses = a[i + 1]
        del a[i:i + 2]
    if "--hiz" in a:
        i = a.index("--hiz")
        hiz = float(a[i + 1])
        del a[i:i + 2]
    if a and a[0] == "--haber" and len(a) == 2:
        b = json.load(open(a[1], encoding="utf-8"))
        kl = os.path.join(os.path.dirname(os.path.abspath(a[1])), "ses-deneme")
        s = seslendir_bulten(b, kl, ses)
        if not s:
            sys.exit(1)
        for ad, (yol, sn) in s.items():
            print(f"{ad}: {sn:.1f} sn  {yol}")
        return
    if len(a) != 2:
        print(__doc__)
        sys.exit(2)
    s = parcalari_uret({"tek": okunus(a[0])}, os.path.dirname(os.path.abspath(a[1])) or ".", ses)
    if not s:
        sys.exit(1)
    yol, _ = s["tek"]
    sure = hizlandir(yol, hiz)
    os.replace(yol, a[1])
    print(f"Yazıldı: {a[1]} ({sure:.1f} sn)")


if __name__ == "__main__":
    main()
