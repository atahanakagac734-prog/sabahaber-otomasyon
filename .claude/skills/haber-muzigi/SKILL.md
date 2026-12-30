---
name: haber-muzigi
description: Haber videosunun fon müziğini kodla yazarken, müziği güzelleştirirken ya da "müzik sıkıcı/uymamış" geri bildirimi geldiğinde kullan. Haberin havasına göre tempo, akor, melodi ve enerji kararlarını verir. Zamanlanmış bülten görevlerinde müzik koduna dokunmak için kullanılmaz.
---

# Haber müziği

`CLAUDE.md` "Müzik" bölümü üstündür: gerilimde yalnız E5 parçası, diğer havalarda müzik `araclar/muzik_uret.py` ile kodla üretilir. Hazır parça eklenmez, ücretli ya da yapay zeka müzik aracı kullanılmaz, yeni paket kurmadan önce sorulur.

Yeni bir müzik biçimi "yeni deneme"dir: önce örnek Atahan'a dinletilir, onaylarsa videolarda kullanılır.

## Yazmadan önce karar ver

1. Hava (`video.json` `muzik`): `huzun`, `merak`, `bilgi`, `neseli`, `enerji`. Koddaki stil eşlemesi `muzik_kutuphane.py` `KODLU`.
2. Tempo, ton (majör/minör), akor dizisi.
3. Kısa bir motif: 2-5 nota, akılda kalan bir ritim. 15-16 saniyede tek fikir.
4. Enerji eğrisi: ilk saniyede dikkat, anlatımda geri çekil, cevap geldiğinde yüksel, kapanışta toparla.
5. Seslendirmeye yer bırak: konuşurken sade, orta frekanslar boş.

## Referanslar (İngilizce; gerekeni oku)

- `referanslar/media-and-commercial-music.md`: kısa video ve reklam müziği, anlatım altına müzik.
- `referanslar/energy-and-dynamics.md`: gerilim ve rahatlama, enerji yükseltme.
- `referanslar/melodic-construction.md`: motif, melodi eğrisi, tepe noktası.

## Koda dökme ve kontrol

- `muzik_uret.py`: stiller `STILLER`, akorlar `DIZILER`, arpejler `ARPEJLER`; davulsuz stiller `uret_sakin`.
- Örnek: `python3 araclar/muzik_uret.py /tmp/ornek.wav 16 <tohum>` (bu komut ritimli stili verir; sakin stil için `uret(16, tohum, stil="piyano")`).
- Dinleyemezsin: süreyi ve ses seviyesini ölç, "kulakla doğrulanmadı" de. Son söz Atahan'ın kulağıdır.
