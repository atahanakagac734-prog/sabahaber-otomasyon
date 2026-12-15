# SabaHaber animasyon kütüphanesi

Atahan'ın kuralı (15 Aralık 2026): her animasyon bir kez kodla üretilir, isimlendirilir ve burada saklanır. Aynı türden bir haber geldiğinde yeni animasyon üretmek yerine buradakiler kullanılır. Hiçbir animasyon kredi harcayan bir araçla üretilmez; hepsi Python + Pillow ile kodla çizilir.

**Animasyonu habere uydurma.** Önce haberi oku ve kafanda nasıl bir görüntü canlandığını düşün. Bu katalogda o görüntüye gerçekten uyan bir sahne varsa onu kullan. Yoksa yeni bir sahne kodla, buraya kaydet ve öyle kullan (aşağıdaki "Yeni sahne ekleme"). Uyan bir sahne yoksa ve yenisi yapılamıyorsa sahnesiz bırak; alakasız bir sahne koyma.

Kullanım: `haber.json`'da habere `"sahne": "<ad>"` ya da iki sahne için `"sahne": ["<ad1>", "<ad2>"]` yaz. Bazı sahneler kısa bir yazı alır: `"sahne_yazi": "..."` (en fazla 14 karakter, sadece kaynakta yazan olay). Liste: `python3 araclar/sahneler.py liste`. Önizlemeler: `onizleme/<ad>.mp4` ve `onizleme/<ad>.jpg`.

## Sahneler

| Ad | Ne anlatır | Ne zaman kullan | Ne zaman kullanma | sahne_yazi |
|---|---|---|---|---|
| `para` | Yukarıdan dönerek düşen, yere çarpıp sekip kaybolan altın paralar ve banknotlar | para, maaş, servet, miras, ikramiye, fiyat, bütçe | kur/borsa yorumu, dolandırıcılık | yok |
| `araba` | Ekrandan hızla geçen kırmızı yarış arabası, hız çizgileri; kenarda kulaklıklı takım patronu izler | F1, yarış, takım patronu, otomobil sporları | trafik kazası | yok |
| `ayrilik` | Bir kişi çantasıyla kapıya yürüyüp çıkar, üstüne kırmızı damga | istifa, görevden ayrılık, sözleşme bitişi, teknik direktörün gitmesi | kovulma kaynakta yoksa "kovuldu" yazma; ölüm haberi | "İSTİFA ETTİ", "AYRILDI" |
| `kurul` | Yuvarlak masada oturan insanlar sırayla konuşur, kafalarında baloncuk | komisyon, kurul, toplantı, müzakere (asgari ücret gibi) | siyasi toplantılar (siyasi haber yapılmaz) | yoksa ₺ ve yukarı ok; varsa en fazla 8 karakter |
| `ruzgar` | Eğilen ağaçlar, savrulan rüzgar çizgileri, yatay yağmur | fırtına, kuvvetli rüzgar uyarısı | hortum/afet kaynaklı ölümler | yok |
| `yagmur` | Bulutlar, yağmur damlaları, yerde su halkaları | sağanak, yağış uyarısı | sel felaketi, can kaybı | yok |
| `kar` | Yağan kar taneleri, yerde biriken kar | kar yağışı, kar uyarısı | çığ, kaza | yok |
| `grafik` | Sütunlar büyür, yeşil çizgi yükselir, yukarı ok | artış, rekor, ihracat/üretim artışı | yatırım tavsiyesi | yok |
| `dusus` | Kırmızı çizgi düşer | azalış, düşüş verisi (sadece kaynaktaki veri) | yorum, panik dili | yok |
| `futbol` | Top kaleye gider, file dalgalanır | futbol transferi, gol rekoru, büyük maç | sıradan lig maçı (maç kuralı) | yok |
| `basketbol` | Oyuncu atar, top kavis çizip potaya girer, file sallanır | EuroLeague, NBA, basketbol haberleri | | yok |
| `ucak` | Uçak kesik çizgili iz bırakarak yükselir | uçuş, bilet kampanyası, havalimanı, yeni hat | uçak kazası | yok |
| `telefon` | Telefon ekranında mesaj baloncukları belirir, yanında parıltı | teknoloji, uygulama, sosyal medya, yapay zeka | siber suç, dolandırıcılık | yok |
| `kupa` | Kupa yükselir, konfeti yağar | şampiyonluk, kupa, ödül | | yok |
| `okul_tatil` | Okul binası, üstüne kar yağıyor, kapıda sallanan tabela | kar tatili, eğitime ara, yarıyıl tatili | okulda yaşanan olaylar, çocuk görüntüsü | varsayılan "TATİL" |
| `zam_etiketi` | Sallanan fiyat etiketi, üstü çizilir, yeşil ok yukarı fırlar | zam, fiyat/ücret/tarife artışı, harç | indirim, kur yorumu | "ZAM", "%25" gibi (en fazla 6) |
| `roket` | Yıldızlı gökyüzünde fırlayan roket, alev ve duman | uzay görevi, uydu, roket fırlatma, bilim | füze/silah, patlama | yok |
| `sicaklik_artis` | Yükselen güneş, dönen ışınlar, kırmızısı yükselen termometre | havaların ısınması, sıcaklık artışı | yangın, kuraklık felaketi | derece, ör. "18°C" |
| `tren` | Raylarda geçen turuncu-beyaz yolcu treni | tren seferi, yeni demiryolu/metro hattı, Doğu Ekspresi | tren kazası | yok |
| `konser` | Dönen spot ışıkları, sahne, el sallayan kalabalık, uçan notalar | konser, festival, ünlü sanatçı, albüm, şarkı | vefat haberi | yok |
| `yol_kapali` | Kırmızı-beyaz bariyer, yanıp sönen lamba, araçlar durur | yolun ulaşıma kapanması, köprü kapanması, yol çalışması | trafik kazası | varsayılan "YOL KAPALI" |

## Habere özel tam videolar (`ozel/`)

Bunlar bülten sahnesi değil, tek haber için yazılmış tam videolardır. Benzer bir haberde kopyalanıp uyarlanabilir.

| Dosya | Ne anlatır | Kullanıldığı yer |
|---|---|---|
| `ozel/buffett_vasiyet.py` | Daire içinde kişi fotoğrafı, para ve banknot yağmuru, 0'dan sayan rakam sayacı, tek tek beliren 24 çalışan simgesi ve üstlerine düşen paralar, büyüyen sütun grafik, kapanış kartı | 15 Aralık 2026 Buffett vasiyeti YouTube Shorts'u (https://youtube.com/shorts/0jwerEnFgNk) |

## Yeni sahne ekleme

1. Bu klasörde `<ad>.py` dosyası aç (küçük harf, Türkçe karakter yok, alt çizgi: `deprem_tatbikati.py` gibi).
2. Dosyada `BILGI = {"ad": ..., "anlatir": ..., "kullan": ..., "kullanma": ...}` ve `def ciz(tv, lt, sure, yazi, r)` olsun. Çizim alanı 960x520; `tv.elips`, `tv.dik`, `tv.poli`, `tv.cizgi`, `tv.yazi` ve `from sahneler import para_ciz, insan_ciz, yer_ciz, bulut_ciz, top_ciz, e, a, BW` kullanılabilir. Örnek: `okul_tatil.py`.
3. `python3 araclar/sahneler.py onizle animasyon/kutuphane/onizleme <ad>` ile önizleme üret, jpg'yi aç ve kontrol et.
4. Bu tabloya bir satır ekle.
5. Dosyayı, önizlemeyi ve katalog satırını depoya kaydet. Bir dahaki aynı türde haberde bu sahne kullanılır.

Sahneler sadece kaynakta yazan olayı canlandırır: kişileri suçlu ya da mağdur gibi göstermez; kaza, kan, silah, şiddet ve çocuk çizmez.

## Animasyon ilkeleri (15 Aralık 2026)
Yeni sahnelerde: sabit hız yok (`sahneler.ease_in_out`, `ease_out`), fırlamadan önce `hazirlik`, durduktan sonra `takip`; tek ışık odağı için `BILGI["odak"] = (x, y)` (0-1); sesler için dosyada `SES(sure)` tanımla (`araclar/sahne_sesleri.py` adları). Ayrıntı: `animasyon/YONETMEN_NOTU.md`. Işık havuzu, vinyet ve yavaş kamera `sahneler.ciz` tarafından otomatik eklenir.
