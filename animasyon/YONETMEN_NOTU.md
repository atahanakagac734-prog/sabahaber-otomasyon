# Yönetmen notu (animasyon yönetimi)

Atahan'ın kuralı (15 Aralık 2026): her video ya da sahneyi KODLAMADAN ÖNCE dört karar yazılır. Bülten için
`yonetim.md` olarak `haber.json`'ın yanına kaydedilir (araç, dosya yoksa uyarı verir ama durmaz).
Hepsi kodla uygulanır; "Creago" gibi reklamı yapılan hazır araçlar kullanılmaz, kredi harcanmaz.

## Şablon

```
# Yönetmen notu: <video / sahne adı>

## Hareket
- Ana hareket nedir, ne kadar sürer? Hiçbiri sabit hızda değil.
- Ease: hangi hareket yavaş başlayıp yavaş biter (ease_in_out), hangisi hızlı çıkıp yavaşlar (ease_out)?
- Hazırlık (anticipation): zıplama/fırlamadan önce hafif geri çekilme neresi? (hareket.hazirlik)
- Takip (follow-through): gövde durduktan sonra hangi parça biraz daha oynar? (kol, tabela, file, anten; hareket.takip)

## Işık
- Gözün gideceği TEK en parlak nokta neresi? Her yer eşit aydınlık olmaz.
- Vinyet ve sıcak ışık havuzu odağın arkasında (hareket.odak_maskesi, hareket.isik_havuzu).

## Kamera
- Yavaş, yumuşak yakınlaşma (hareket.kamera_olcegi). Müziğin vuruşuna göre zıplama YOK.

## Ses
- Her önemli hareketin kendi efekti ve zamanı (araclar/sahne_sesleri.py: tink, motor, adim, kapi, damga,
  yagmur, ruzgar, sek, sut, file, ping, pop, alkis ...). Hepsi kodla sentezlenir, telifsizdir.
```

## Örnek: Buffett vasiyeti

- Hareket: paralar yerçekimiyle hızlanarak düşer (ease-in), yere çarpınca sekip söner; sayaç ease-out ile
  yavaşlayarak son rakama oturur; çalışan simgeleri sırayla küçük bir "pop" ile belirir.
- Işık: ortadaki büyük rakam en parlak noktadır, kenarlar koyu.
- Kamera: tüm sahnede yavaş %5 yakınlaşma.
- Ses: her para düşüşünde tıngırtı, sayaç artarken yükselen ses, rakamda tek vuruş, çalışanlarda pop.

## Hazır araçlar

- `araclar/hareket.py`: ease_in, ease_out, ease_in_out, asma (taşma), hazirlik, takip, yay, sicrama,
  odak_maskesi, isik_havuzu, kamera_olcegi. Kütüphane sahnelerinde `sahneler.ease_in_out`, `sahneler.hazirlik`,
  `sahneler.takip` olarak da erişilir.
- `araclar/sahne_sesleri.py`: konu efektleri. Kütüphane dosyası `SES(sure)` fonksiyonu tanımlarsa
  `[(saniye, "ad", hacim[, süre]), ...]` döndürerek kendi seslerini verir; yoksa sessiz oynar.
- `araclar/sahneler.py`: her sahneye otomatik ışık odağı (`ODAK`; kütüphane `BILGI["odak"]=(x, y)` ile
  değiştirir), vinyet ve yavaş kamera uygular.
