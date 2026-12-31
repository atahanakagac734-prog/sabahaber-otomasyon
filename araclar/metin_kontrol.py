#!/usr/bin/env python3
"""
metin_kontrol.py - Paylaşımdan önce açıklama (aciklama.txt) ve ekran yazılarının Türkçe kontrolü.

ig-human ve ig-caption skill'lerinin Türkçe'de doğru çalışan kurallarını alır:
  - ig-human: görünmez karakterleri siler, em dash (—), en dash (–), kıvrık tırnak ve üç nokta (…)
    karakterini düz karşılığına çevirir. Kelimeye ve büyük/küçük harfe asla dokunmaz.
    (Skill'in kendi humanize.py'si İngilizce'ye göre yazıldığı için "15. haftasında" gibi
    Türkçe sıra sayılarından sonra harfi büyütüyor; o yüzden doğrudan çağrılmaz.)
  - ig-caption: ilk satır "... devamı" kesiminden önce (125 karakter) tam görünmeli, hashtag ile
    başlamamalı; en fazla 5 hashtag, hepsi en altta; açıklamada link olmaz.
  - ig-reel: ekran yazısı kısa olur (kanca en fazla 50 karakter, kapak başlığı kısa).
Ayrıca CLAUDE.md kuralları: "Kaynak:" satırı zorunlu, yasak/abartılı ifadeler yok, fotoğraf atfı
Kaynak satırının altında.

Kullanım (depo klasöründe):
  python3 araclar/metin_kontrol.py <klasör>/aciklama.txt --duzelt
  python3 araclar/metin_kontrol.py <klasör>/aciklama.txt --haber <klasör>/haber.json --duzelt   (rutin bülten)
  python3 araclar/metin_kontrol.py <klasör>/aciklama.txt --post <klasör>/post.json --duzelt     (elle haber)

--duzelt sadece güvenli karakter düzeltmelerini dosyaya geri yazar (görünmez karakter, tire, tırnak).
Çıkış kodu: 0 = TAMAM, 1 = HATA var (paylaşma, metni düzelt ve tekrar çalıştır).
Hiçbir şey paylaşmaz, ağa çıkmaz, ek paket gerektirmez.
"""
import argparse
import json
import os
import re
import sys
import unicodedata

ILK_SATIR_SINIR = 125
HASHTAG_EN_FAZLA = 5
KANCA_EN_FAZLA = 50

# CLAUDE.md ve otomatik-haber.md'deki yasak ifadeler + ig-human'ın Türkçe'ye uyarlanmış kalıpları.
YASAK_IFADELER = [
    "son dakika", "şok", "şok eden", "flaş", "inanılmaz", "çığır açan", "hayatını değiştirecek",
    "kimse sana söylemiyor", "kimse bilmiyor", "kaydır geç", "akılalmaz", "akıl almaz",
    "herkesi şaşırttı", "görenler şaşırdı", "sosyal medya yıkıldı", "bomba gelişme", "olay yarattı",
    "takip etmeyi unutma", "beğenmeyi unutma", "arkadaşını etiketle",
]

# ig-human: düz karşılığına çevrilen karakterler
TIPOGRAFI = {
    "—": ", ",   # em dash
    "–": "-",    # en dash
    "−": "-",    # eksi işareti
    "“": '"', "”": '"', "„": '"', "«": '"', "»": '"',
    "‘": "'", "’": "'", "‚": "'",
    "…": "...",
    "•": "-",
}
# Görünmeyen boşluklar normal boşluğa çevrilir.
BOSLUKLAR = "        　"

HASHTAG = re.compile(r"#[\wÀ-ɏ]+", re.UNICODE)
LINK = re.compile(r"(https?://|www\.)\S+|\b[\w-]+\.(com|net|org|tr|io)(/\S*)?\b", re.IGNORECASE)
EMOJI_BASI = re.compile(r"^[\U0001F000-\U0001FAFF☀-➿]")


def temizle(metin):
    """Sadece karakter düzeyinde güvenli düzeltme. Değişiklik sayısını da döndürür."""
    sayac = {"gorunmez": 0, "tipografi": 0, "bosluk": 0}
    cikti = []
    for ch in metin:
        if ch in TIPOGRAFI:
            cikti.append(TIPOGRAFI[ch]); sayac["tipografi"] += 1
        elif ch in BOSLUKLAR:
            cikti.append(" "); sayac["bosluk"] += 1
        elif ch not in "\n\t" and unicodedata.category(ch) == "Cf":
            sayac["gorunmez"] += 1      # sıfır genişlikli boşluk, BOM, etiket karakterleri vb.
        else:
            cikti.append(ch)
    yeni = "".join(cikti)
    # em dash'ten kalan " , " ve ",," gibi artıkları toparla
    yeni = re.sub(r"[ \t]+,", ",", yeni)
    yeni = re.sub(r",\s*,", ",", yeni)
    yeni = re.sub(r",[ \t]*\.", ".", yeni)
    yeni = re.sub(r"[ \t]{2,}", " ", yeni)
    yeni = "\n".join(s.rstrip() for s in yeni.splitlines())
    return yeni.strip() + "\n", sayac


def yasak_ara(metin):
    kucuk = metin.lower()
    bulunan = []
    for ifade in YASAK_IFADELER:
        if re.search(r"(?<![\w])" + re.escape(ifade) + r"(?![\w])", kucuk):
            bulunan.append(ifade)
    return bulunan


def aciklama_kontrol(metin):
    hatalar, uyarilar = [], []
    satirlar = metin.splitlines()
    dolu = [s for s in satirlar if s.strip()]
    if not dolu:
        return ["Açıklama boş."], uyarilar

    ilk = dolu[0].strip()
    if len(ilk) > ILK_SATIR_SINIR:
        hatalar.append(f"İlk satır {len(ilk)} karakter; '... devamı' kesiminde yarım kalır "
                       f"(en fazla {ILK_SATIR_SINIR}).")
    if ilk.startswith("#") or EMOJI_BASI.match(ilk):
        hatalar.append("İlk satır hashtag ya da emoji ile başlıyor.")

    if len(metin) > 2000:
        hatalar.append(f"Açıklama {len(metin)} karakter (en fazla 2000).")

    etiketler = HASHTAG.findall(metin)
    if len(etiketler) > HASHTAG_EN_FAZLA:
        hatalar.append(f"{len(etiketler)} hashtag var (en fazla {HASHTAG_EN_FAZLA}).")
    etiket_satirlari = [i for i, s in enumerate(satirlar) if HASHTAG.search(s)]
    if etiket_satirlari:
        son_dolu = max(i for i, s in enumerate(satirlar) if s.strip())
        if any(i != son_dolu for i in etiket_satirlari):
            hatalar.append("Hashtag'ler sadece en alttaki tek satırda olmalı.")

    if LINK.search(metin):
        hatalar.append("Açıklamada link var; Instagram açıklamasında link tıklanmaz, kaldır.")

    kaynak = [i for i, s in enumerate(satirlar) if s.strip().startswith("Kaynak:")]
    if not kaynak:
        hatalar.append("'Kaynak: ...' satırı yok.")
    else:
        atif = [i for i, s in enumerate(satirlar)
                if s.strip().startswith(("Fotoğraf:", "ATIF:", "Görsel:"))]
        if any(i < kaynak[0] for i in atif):
            uyarilar.append("Fotoğraf atfı 'Kaynak:' satırının altında olmalı.")

    for ifade in yasak_ara(metin):
        hatalar.append(f"Yasak/abartılı ifade: \"{ifade}\".")

    for ch in ("—", "–"):
        if ch in metin:
            hatalar.append("Em dash/en dash var (--duzelt ile düzelir).")
            break
    return hatalar, uyarilar


def ekran_kontrol(etiket, metin, sinir):
    hatalar = []
    if not metin:
        return hatalar
    if len(metin) > sinir:
        hatalar.append(f"{etiket} {len(metin)} karakter (en fazla {sinir}).")
    for ifade in yasak_ara(metin):
        hatalar.append(f"{etiket}: yasak/abartılı ifade \"{ifade}\".")
    if "—" in metin:
        hatalar.append(f"{etiket}: em dash (—) var.")
    return hatalar


# Gönderme kontrolü (Atahan, 27 Aralık 2026): her videoda "kim, kime, neden gönderir?" cevaplı olmalı
# ve videonun sonunda birini akla getiren bir cümle söylenmeli.
GONDERME_SOZU = re.compile(r"\b(gönder|yolla|arkadaş|kardeş|anne|baba|sevgili|eşin|dostun)", re.IGNORECASE)


def _sade(s):
    s = re.sub(r"\{([^|{}]*)\|[^{}]*\}", r"\1", s).replace("/", " ")
    return " ".join(re.findall(r"\w+", s.replace("İ", "i").lower()))


def gonderme_kontrol(veri, klasor):
    hatalar = []
    neden = (veri.get("gonderme") or "").strip()
    cumle = (veri.get("gonderme_cumlesi") or "").strip()
    if len(neden) < 20:
        hatalar.append('"gonderme" alanı yok/kısa: "kim, kime, neden gönderir?" tek cümleyle yaz. '
                       "Cevap yoksa haberi ya da açıyı değiştir.")
    if not GONDERME_SOZU.search(cumle):
        hatalar.append('"gonderme_cumlesi" yok ya da kimseyi akla getirmiyor '
                       '(ör. "Bunu uçak meraklısı arkadaşına gönder.").')
    video = os.path.join(klasor, "video.json")
    if cumle and os.path.isfile(video):
        with open(video, encoding="utf-8") as f:
            v = json.load(f)
        soylenen = " ".join(c.get("metin", "") for c in v.get("seslendirme", []) if isinstance(c, dict))
        if soylenen and _sade(cumle) not in _sade(soylenen):
            hatalar.append('"gonderme_cumlesi" video.json seslendirmesinde geçmiyor.')
    ayar = os.path.join(klasor, "ayar.json")        # sade olay videosu: cümle söylenmez, ekrana yazılır
    if cumle and os.path.isfile(ayar):
        with open(ayar, encoding="utf-8") as f:
            ekranda = " ".join(s for y in json.load(f).get("yazi", []) for s in y.get("satir", []))
        if _sade(cumle) not in _sade(ekranda):
            hatalar.append('"gonderme_cumlesi" ayar.json ekran yazısında geçmiyor.')
    return hatalar


def main():
    p = argparse.ArgumentParser(description="Açıklama ve ekran yazısı kontrolü (ig-human + ig-caption, Türkçe)")
    p.add_argument("aciklama", help="aciklama.txt yolu")
    p.add_argument("--haber", help="rutin bülten haber.json (kanca ve başlıklar kontrol edilir)")
    p.add_argument("--post", help="elle haber post.json (başlık ve özet kontrol edilir)")
    p.add_argument("--duzelt", action="store_true", help="güvenli karakter düzeltmelerini dosyaya yaz")
    args = p.parse_args()

    with open(args.aciklama, encoding="utf-8") as f:
        ham = f.read()
    temiz, sayac = temizle(ham)
    degisti = temiz != (ham.strip() + "\n")
    if args.duzelt and degisti:
        with open(args.aciklama, "w", encoding="utf-8") as f:
            f.write(temiz)
    metin = temiz if args.duzelt else ham

    hatalar, uyarilar = aciklama_kontrol(metin)

    if args.haber:
        with open(args.haber, encoding="utf-8") as f:
            h = json.load(f)
        hatalar += ekran_kontrol("Kanca", h.get("kanca", ""), KANCA_EN_FAZLA)
        for i, haber in enumerate(h.get("haberler", []), 1):
            hatalar += ekran_kontrol(f"{i}. başlık", haber.get("baslik", ""), 60)
            for d in haber.get("detaylar", []):
                hatalar += ekran_kontrol(f"{i}. haberin cümlesi", d, 130)
    if args.post:
        with open(args.post, encoding="utf-8") as f:
            pj = json.load(f)
        hatalar += ekran_kontrol("Başlık", pj.get("baslik", ""), 40)
        hatalar += ekran_kontrol("Özet", pj.get("ozet", ""), 160)
        hatalar += ekran_kontrol("Alt not", pj.get("alt_not", ""), 70)

    klasor = os.path.dirname(os.path.abspath(args.aciklama))
    if args.haber:
        hatalar += gonderme_kontrol(h, klasor)
    if args.post:
        hatalar += gonderme_kontrol(pj, klasor)

    atif_yolu = os.path.join(klasor, "muzik-atif.txt")     # lisanslı müzik kullanıldıysa araç yazar
    if os.path.exists(atif_yolu):
        with open(atif_yolu, encoding="utf-8") as f:
            atif = f.read().strip()
        if atif and atif not in metin:
            hatalar.append(f"Müzik atfı açıklamada yok, Kaynak satırının altına aynen ekle: {atif}")

    print("METİN KONTROLÜ (ig-human + ig-caption, Türkçe)")
    print("=" * 50)
    ilk = next((s for s in metin.splitlines() if s.strip()), "")
    print(f"Akışta görünen ilk satır: {ilk[:ILK_SATIR_SINIR]}")
    print(f"Uzunluk: {len(metin)} / 2000, hashtag: {len(HASHTAG.findall(metin))}")
    if degisti:
        durum = "dosyaya yazıldı" if args.duzelt else "--duzelt ile yazılır"
        print(f"Karakter düzeltmesi ({durum}): {sayac['gorunmez']} görünmez, "
              f"{sayac['tipografi']} tire/tırnak, {sayac['bosluk']} özel boşluk")
    for u in uyarilar:
        print(f"UYARI  {u}")
    for h in hatalar:
        print(f"HATA   {h}")
    if hatalar:
        print("SONUÇ: HATA. Metni düzelt ve tekrar çalıştır; düzelmeden paylaşma.")
        sys.exit(1)
    print("SONUÇ: TAMAM")


if __name__ == "__main__":
    main()
