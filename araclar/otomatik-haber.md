# Otomatik haber bülteni talimatı

Bu talimat buluttaki zamanlanmış görevden çalışır (depo: sabahaber-otomasyon). Komutları depo klasöründe `python3` ile çalıştır. Saat dilimi Türkiye'dir: tarih ve saat için `TZ=Europe/Istanbul date` kullan; araçlar TZ ortam değişkenini okur. Atahan o saatte ulaşılamaz; ona soru sorma, onay bekleme. İlk satırda `TUR`, `SAAT` ve `MOD` değerleri verilir. `MOD=deneme` ise hiçbir şey paylaşma, sadece videoyu hazırla.

Önce `CLAUDE.md` dosyasını oku ve oradaki tüm kurallara uy. Aşağıdaki adımlardan biri tutmazsa **paylaşma**: nedenini günlüğe yaz ve dur. Şüphede paylaşmamak her zaman doğru karardır.

## 1. Hazırlık
- Bugünün tarihini sistem saatinden al (`YYYY-AA-GG`). Videoda ve dosyalarda sadece bu tarih kullanılır.
- Klasör: `videolar/otomatik/<YYYY-AA-GG>-<TUR>/` (yoksa oluştur). Tüm dosyaları buraya yaz.
- `instagram/otomatik-gunluk.md` dosyasının son 10 satırını oku; bir önceki bültende verilen haberi, yeni bir gelişme yoksa tekrar verme.

## 2. Bülten: 3-4 haber
Her bültende **3 ya da 4 ayrı haber** olur. Karışık olsun; **aynı konudan (ör. spor) en fazla 2 haber**. `rapor.json`'da her haberin `kategori` alanı da olsun.
- **Akşam bülteni (TUR=aksam):** Mutlaka 1 spor haberi: bu akşam oynanacak önemli bir maç varsa maçın saati, stadı, yayın kanalı ve takımların puan durumu; biten maç varsa skoru ve golleri atanlar. Gerisi günün gündem, ekonomi, hava durumu, dünya haberleri.
- **Sabah bülteni (TUR=sabah):** Dünkü önemli maçların sonuçları (varsa), bugün hayatı etkileyecek haberler (hava durumu uyarıları, yollar, okullar, resmi kararlar), ekonomi ve dünyadan bir haber.
- Haber bulmak için `python3 araclar/haber_topla.py --saat 14 --en-az 2` çalıştır. Spor için ayrıca WebFetch ile `https://www.aa.com.tr/tr/spor` ve `https://www.trtspor.com.tr` sayfalarına bak.

Maçlar: o akşam büyük bir maç varsa (derbi, milli maç, Avrupa kupası) saat, stat ve yayın kanalıyla ilk sıralara koy. Maç bittiyse ve sonucu 2 bağımsız kökende gördüysen skoru ver. Sonucu doğrulayamıyorsan sadece kaynakta yazanı yaz; saat geçti diye "başladı" ya da "bitti" deme. Sabah bülteninde dünkü maçı sonucu olmadan verme.

Şu konuları **seçme**:
- Son dakika gelişmeleri, sonucu henüz belli olmayan olaylar, iddia ve söylentiler.
- **Siyasi haberlerin hiçbiri** (Atahan'ın kuralı): cumhurbaşkanı, bakan, milletvekili, parti, Meclis, seçim, miting, diplomasi ve liderler zirvesi haberleri, Türkiye'den ya da dünyadan. Tarafsız ya da resmi açıklama olsa bile seçme. Resmi kurumların siyasetle ilgisi olmayan duyuruları (hava uyarısı, okul takvimi, ulaşım) olabilir.
- Soruşturma, dava ve gözaltı haberleri, adı verilen kişilerin suçlandığı haberler.
- Ölüm, yaralanma, şiddet, terör, savaş ve çocuk içeren olaylar.
- Sağlık iddiaları, ilaç veya tedavi önerileri.
- Kur, borsa veya kripto yorumu (resmi karar haberi olabilir, yorum olmaz). Bahis ve iddaa oranları.

3 uygun haber bulamazsan paylaşma: günlüğe "Yeterli doğrulanmış haber yok" yaz ve dur.

## 3. Doğrulama (her haber için ayrı)
- Haberi **en az 2 farklı güvenilir sitede** WebFetch ile aç ve oku. Sadece başlığa güvenme. Kabul edilen siteler `araclar/ig_yukle.py` içindeki `GUVENILIR_ALANLAR` listesindedir (resmi kurum siteleri `.gov.tr` dahil).
- Her kaynak için haberin **kökenini** yaz: haberi ilk kim verdi? Metinde "AA", "Anadolu Ajansı", "DHA", "İHA" yazıyorsa köken o ajanstır. Aynı ajansın haberini aktaran siteler aynı köken sayılır. Resmi kurumun kendi açıklaması (ör. MGM, TFF, bakanlık sitesi) ayrı bir köken sayılır. Haberi kendi muhabiriyle veren kuruluşun kökeni kendisidir (ör. "BBC Türkçe").
- Her haber **en az 2 farklı kökene** dayanmalı (Atahan'ın kuralı, 14 Aralık 2026: "bundan sonra iki kaynaktan doğrulaman yeterli olur"; 13 Aralık'taki 3 köken kuralının yerine geçer). Aynı ajansı aktaran siteler tek köken sayılır. 2 bağımsız köken bulamadığın haberi bültene koyma.
- İsimler, yerler, saatler ve tüm rakamlar kaynaklarda aynı olmalı. Bir bilgi kaynaklar arasında farklıysa o bilgiyi yazma. Olayın özü farklıysa haberi çıkar.
- Somut ol: kim, ne, nerede, ne zaman, kaç. "Bir istasyon açıldı" değil, "Gebze-Darıca metrosunun 3 istasyonu açıldı" gibi. Ama sadece kaynaklarda açıkça yazan bilgiyi kullan; tahmin, yorum ve kendi çıkarımını ekleme. Açıklamaları kime ait olduğunu belirterek yaz ("Bakanlık açıkladı").

## 4. Dosyalar
`haber.json` (kendi cümlelerinle, kaynaklardaki cümleleri kopyalama):
```json
{
  "tur": "<TUR>",
  "tarih": "<bugün YYYY-AA-GG>",
  "kanca": "Kadıköy'deki maçta kazanan kim?",
  "haberler": [
    {
      "kategori": "SPOR",
      "baslik": "En fazla 60 karakter, somut başlık",
      "detaylar": ["Tek kısa cümle, en fazla 120 karakter, en önemli somut bilgi"],
      "kaynaklar": ["AA", "TRT Spor", "NTV"]
    }
  ]
}
```

**Sade ekran (Atahan'ın kuralı, 14 Aralık 2026):** videoda her haber için sadece başlık ve **tek kısa cümle** görünür (karede en fazla 6 parça). Diğer detayları videoya değil `aciklama.txt`'ye yaz.

`kanca` (en fazla 50 karakter): girişte görünen merak cümlesi (Atahan'ın kuralı, 14 Aralık 2026: girişte haber başlıkları verilmez, izleyici orada kaydırıp geçiyor). İlk ya da en ilginç haber hakkında bir soru ya da yarım bilgi olur ama **cevabı ve başlığı vermez** (ör. "Kadıköy'deki maçta kazanan kim?", "Karadeniz'de hangi illerde okullar tatil?"). Doğru olmalı, abartı, "şok", "son dakika", "kimse bilmiyor" gibi ifadeler yok.

`aciklama.txt`: İlk satır bültenin adı ve tarihi ("Akşam bülteni, 13 Aralık"). Sonra her haber için 1-2 cümlelik özet (videoda yer almayan detaylar burada). Sonra `Kaynak: ...` satırında tüm kaynak adları. Sonra en fazla 5 hashtag, en altta tek satırda. "Son dakika", "şok", "flaş", em dash (—), link ve abartılı kelimeler yok.

**Metin kontrolü (ig-human + ig-caption skill'lerinin Türkçe kuralları):** `haber.json` ve `aciklama.txt` yazıldıktan sonra çalıştır:
`python3 araclar/metin_kontrol.py videolar/otomatik/<klasör>/aciklama.txt --haber videolar/otomatik/<klasör>/haber.json --duzelt`
Araç görünmez karakterleri ve em dash/kıvrık tırnakları kendisi düzeltir. `HATA` satırı çıkarsa metni (`aciklama.txt` ya da `haber.json`) kendi cümlelerinle düzelt ve tekrar çalıştır. İki düzeltmeden sonra hâlâ `HATA` varsa paylaşma, günlüğe "metin kontrolü geçmedi: <hata>" yaz ve dur. Skill'lerin kendi İngilizce araçlarını (`humanize.py`, `detect.py`, `caption.py`, `hookscore.py`) bu akışta çalıştırma: Türkçe metni bozuyorlar.

`rapor.json`:
```json
{
  "haberler": [
    {
      "baslik": "...",
      "kaynaklar": [
        {"ad": "AA", "url": "https://...", "koken": "AA", "dogrulanan": "Bu sayfada gördüğün bilgiler"},
        {"ad": "TRT Spor", "url": "https://...", "koken": "AA", "dogrulanan": "..."},
        {"ad": "TFF", "url": "https://...", "koken": "TFF", "dogrulanan": "..."},
        {"ad": "NTV Spor", "url": "https://...", "koken": "NTV", "dogrulanan": "..."}
      ],
      "kategori": "SPOR",
      "hassas_konu": false,
      "siyasi": false,
      "celiski": false
    }
  ],
  "notlar": "Çıkarılan veya emin olunmayan bilgiler"
}
```
`koken`, `hassas_konu`, `siyasi` ve `celiski` alanlarını dürüst doldur. Emin değilsen o haberi çıkar. Yükleme aracı bu raporu kontrol eder ve kurala uymayan bir haber varsa hiç paylaşmaz.

## 5. Arka plan görüntüsü (Pixabay video ya da telifsiz fotoğraf)
- Haber kanallarının, TV'lerin, ajansların veya sitelerin kendi görüntülerini ve fotoğraflarını **asla** indirme veya kullanma. Görsel sadece aşağıdaki iki araçla alınır; Higgsfield gibi kredi harcayan üretim araçları **asla** kullanılmaz.
- Her haber için konuyu genel olarak anlatan, İngilizce kısa bir arama yaz (ör. maç için "football stadium night", sel için "heavy rain street", kar için "snowfall city") ve önce video dene:
  `python3 araclar/gorsel_bul.py "<arama>" videolar/otomatik/<klasör>/arka-<sıra>a.mp4  (ikinci görüntü için arka-<sıra>b.mp4)`
- Video bulunamazsa ya da ikinci görüntü için fotoğraf da kullanılabilir (Pixabay/Pexels/Openverse, kodla hareketlendirilir):
  `python3 araclar/foto_bul.py "<arama>" videolar/otomatik/<klasör>/arka-<sıra>b.jpg`
- **Kişi haberi** (ör. adı geçen bir sporcu, sanatçı): kişinin gerçek fotoğrafı sadece Wikimedia Commons'tan, serbest lisansla alınır:
  `python3 araclar/foto_bul.py --kisi "Ad Soyad" videolar/otomatik/<klasör>/arka-<sıra>a.jpg`
  Çıkan `ATIF:` satırını o haberin `"foto_atif"` alanına yaz ve `aciklama.txt`'de `Kaynak:` satırının altına aynen ekle (CC BY / CC BY-SA lisansı bunu şart koşar). İndirilen fotoğrafı Read ile aç: doğru kişi olmalı, TV/ekran görüntüsü olmamalı; emin değilsen kullanma. Araç "BULUNAMADI" derse konu görüntüsü ya da renkli zemin kullan, başka yerden fotoğraf arama.
- **Daha fazla görsel (Atahan'ın kuralı, 14 Aralık 2026):** Her haber için mümkünse **2 farklı** görüntü (video ya da fotoğraf) indir: `arka-<sıra>a` ve `arka-<sıra>b`. `haber.json`'da o haberin `"arka_plan"` alanına liste olarak yaz: `["arka-1a.mp4", "arka-1b.jpg"]`. Biri bulunamazsa tek dosya yaz; hiç yoksa alanı boş bırak, renkli hareketli zemin kullanılır.
- Görüntü haberi yanlış anlatmamalı: gerçek olayın görüntüsüymüş gibi durmamalı, kişileri suçlu ya da mağdur gibi göstermemeli, kaza, yaralı, kan, silah veya çocuk içermemeli.

## 5b. Video
- **Ritim formatı (Atahan'ın seçimi, 14 Aralık 2026):** `python3 araclar/bulten_ritim.py videolar/otomatik/<klasör>/haber.json` çalıştır. Yazılar müziğin vuruşuna oturarak kelime kelime gelir, ses efektleri (whoosh, vuruş, tık, zil) ve kayma geçişleri vardır; hepsi kodla üretilir, telifsizdir, kredi harcamaz. Bu araç hata verirse yedek olarak `python3 araclar/haber_video.py videolar/otomatik/<klasör>/haber.json` çalıştır ve günlüğe "ritim formatı çalışmadı, eski şablon kullanıldı: <hata>" yaz.
- **Vurgu kutusu (isteğe bağlı):** Bir haberde kaynaklarda açıkça geçen kesin bir rakam varsa (skor, derece, yüzde) `haber.json`'da o habere `"vurgu": {"buyuk": "3-1", "kucuk": "Kadıköy"}` ekle (buyuk en fazla 8, kucuk en fazla 24 karakter). Vurgu varsa ekranda cümle yerine bu kutu görünür (sade ekran kuralı). Uydurma ya da tahmini rakam asla yazma; emin değilsen vurgu koyma. Vurgudaki rakam `rapor.json`'daki kaynaklarda geçmeli.
- Video tarzı (Atahan'ın kuralları, 14 Aralık 2026) araçta hazır: her bülten turuncu vurgulu farklı bir renk temasıyla, her seferinde farklı hareketli müzikle, bölümler arası geçiş efektleriyle ve kısa (3 haber ~25 sn) çıkar; giriş haber başlığı vermez, kapanış kartı renklidir. Bunları elle değiştirme.
- `kapak.jpg` da oluşur (görsel + üst şerit + ilk başlık). Paylaşım aracı onu kendisi Instagram kapağı olarak gönderir. `kapak.jpg`'yi de Read ile aç ve kontrol et.
- Oluşan `kare-*.png` dosyalarının hepsini Read ile aç ve kontrol et: arka plan konuya uygun ve yazılar okunaklı olmalı, yazılar taşmamış ve üst üste binmemiş olmalı, Türkçe karakterler doğru görünmeli, tarih bugün olmalı, yazım hatası olmamalı. Sorun varsa `haber.json`'u kısaltıp videoyu yeniden üret.
- **Piyasa şeridi (Atahan'ın kuralı, 13 Aralık 2026):** Her bülten videosunun en altında kayan bir şeritte dolar, euro ve gram altın satış fiyatları olur. `haber_video.py` fiyatları video üretildiği anda kendisi çeker; elle fiyat yazma, `--piyasa-yok` kullanma. Karelerde altta kırmızı "PİYASA" etiketi ve yanında fiyatlar görünmeli. Çıktıda "Piyasa fiyatları alınamadı" uyarısı varsa 1 dakika bekleyip videoyu bir kez daha üret; yine alınamazsa şeritsiz paylaş ve günlüğe "piyasa şeridi yok: fiyat alınamadı" yaz. Uydurma ya da eski fiyat asla yazma.

## 6. Paylaşım
- `MOD=deneme` ise paylaşma; 7. adıma geç.
- Değilse tek bir kez çalıştır:
  `python3 araclar/ig_yukle.py yukle --hesap sabahabertr --video videolar/otomatik/<klasör>/video.mp4 --aciklama-dosyasi videolar/otomatik/<klasör>/aciklama.txt --otomatik --rapor videolar/otomatik/<klasör>/rapor.json --saat <SAAT> --story`
- `--story` ile Reel paylaşıldıktan hemen sonra aynı video Story olarak da paylaşılır (Atahan'ın isteği). Story paylaşılamazsa araç uyarı yazar; tekrar deneme, günlüğe "story yok" yaz.
- Araç bir kontrolde durursa tekrar deneme, kontrolleri atlatmaya çalışma, dosyaları kontrolden geçsin diye değiştirme.

## 7. Günlük
`instagram/otomatik-gunluk.md` dosyasının sonuna ekle:
`- <tarih saat> | <TUR> | <MOD> | <paylaşıldı: medya id / paylaşılmadı: neden> | <haber başlıkları> `

Kesin yasaklar: `.env.local` dosyasını okuma, `instagram/otomatik.txt` dosyasını değiştirme, `araclar/` içindeki dosyaları değiştirme, @sabahabertr dışında hesap kullanma, birden fazla paylaşım yapma.

## 8. Kaydet (bulut)
Her çalışmanın sonunda, paylaşım olsun olmasın, sadece günlük dosyalarını depoya kaydet:
`git add instagram/log.md instagram/otomatik-gunluk.md && git commit -m "<tarih> <TUR> bülteni: <sonuç>" && git push origin main`
Videoları ve diğer dosyaları depoya ekleme. Push reddedilirse `git pull --rebase origin main` yapıp bir kez daha dene.
