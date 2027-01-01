# Otomatik haber bülteni talimatı

Bu talimat buluttaki zamanlanmış görevden çalışır (depo: sabahaber-otomasyon). Komutları depo klasöründe `python3` ile çalıştır. Saat dilimi Türkiye'dir: tarih ve saat için `TZ=Europe/Istanbul date` kullan; araçlar TZ ortam değişkenini okur. Atahan o saatte ulaşılamaz; ona soru sorma, onay bekleme. İlk satırda `TUR`, `SAAT` ve `MOD` değerleri verilir. `MOD=deneme` ise hiçbir şey paylaşma, sadece videoyu hazırla.

Önce `CLAUDE.md` dosyasını oku ve oradaki tüm kurallara uy. Aşağıdaki adımlardan biri tutmazsa **paylaşma**: nedenini günlüğe yaz ve dur. Şüphede paylaşmamak her zaman doğru karardır.

## 1. Hazırlık
- Bugünün tarihini sistem saatinden al (`YYYY-AA-GG`). Videoda ve dosyalarda sadece bu tarih kullanılır.
- Klasör: `videolar/otomatik/<YYYY-AA-GG>-<TUR>/` (yoksa oluştur). Tüm dosyaları buraya yaz.
- `instagram/otomatik-gunluk.md` dosyasının son 10 satırını oku; bir önceki bültende verilen haberi, yeni bir gelişme yoksa tekrar verme.

**Atahan'ın istediği konu:** `instagram/istek/<YYYY-AA-GG>-<TUR>.md` dosyası varsa o dosyayı oku ve oradaki talimat bu dosyadan önce gelir. Dosyada `PAYLAŞMA` yazıyorsa hiçbir şey üretme ve paylaşma, günlüğe nedenini yaz ve çık.

## Ajan ekibi (Atahan, 29 Aralık 2026; üç bülten; CLAUDE.md aynı başlık)
`instagram/ajan-ekibi.txt` ilk satırı **ACIK** ise 2-6. adımlar aşağıdaki iş bölümüyle yapılır; bütün seçim, doğrulama, video ve paylaşım kuralları aynen geçer. ACIK değilse bu bölümü yok say. Bu bölüm, ajan açmak için Atahan'ın isteğidir. Her ajan Agent aracıyla (`subagent_type: "general-purpose"`) açılır, ön planda beklenir; görev metni: "`araclar/ajanlar/<rol>.md` dosyasını oku ve uygula" + TUR, tarih, klasör yolu (ve rolün istediği girdi). Aynı ajana devam ederken SendMessage kullan; kullanılamıyorsa aynı görev metniyle yenisini aç.
1. **Haberci** (`model: "sonnet"`): `adaylar.md` yazar. Aramayı ana oturum tekrar etmez. "Uygun aday yok" derse bu ajan hatası değildir: normal kural geçerli (güçlü haber yoksa bülten atlanır ve Atahan'a söylenir).
2. **Yazar** (`model: "opus"`; 5-0'daki Opus yardımcısının yerine geçer): `haber.json`, `aciklama.txt`, `rapor.json`, `video.json`, `yonetim.md`. Ardından ana oturum `metin_kontrol.py` çalıştırır.
3. **Denetçi** (`model: "sonnet"`), 1. tur: görev metnine yalnız klasör yolu ve `rapor.json`'daki kaynak adresleri yazılır. Haberci ve yazarın notları, gerekçeleri, "doğrulanan" alanları verilmez. `DUZELT` ise yazar düzeltir, aynı denetçi bir kez daha bakar. Bilgi hatası kalırsa ya da `RET` ise o haber paylaşılmaz; zaman varsa sıradaki adaya geçilir, yoksa bülten atlanır. Yalnız kanca eleştirisi kaldıysa bülten durmaz.
4. **Yazar** videoyu üretir. **Denetçi** 2. turda video karelerine ve son metne bakar.
5. İkisi de geçtiyse: `python3 araclar/denetim.py imzala videolar/otomatik/<klasör> --denetci ajan --yakalanan "<ne düzeltildi ya da yok>"`. İmzasız ya da imzadan sonra değişmiş video `ig_yukle.py --otomatik` ve `buffer_yukle.py --otomatik` tarafından paylaşılmaz.
6. **Ajan hata verir ya da gecikirse** (haberci 10 dk, bugün `[OLAY]` yoksa 25 dk, yazar metin 10 dk ve video 20 dk, denetçi tur başına 8 dk; ya da saat aralığının bitmesine 20 dk kaldıysa): o işi ana oturum eski yolla yapar, bülten durmaz. **Doğrulama atlanmaz:** denetçi çalışmazsa ana oturum `araclar/ajanlar/denetci.md`'deki iki turu kendisi uygular (kaynakları yeniden açar) ve `--denetci ana-oturum` ile imzalar. Doğrulayamıyorsa paylaşmaz.
7. Günlük satırına `[EKIP]` ve `Denetçi: <yakaladığı şey ya da "hata yok">; ajan sorunu: <varsa>` ekle. Proje sohbetine giden rapora denetçinin yakaladığını bir cümleyle yaz.

## 2-0. TEKLİ HABER MODU (Atahan'ın kararı, 17 Aralık 2026; geçici, Atahan değiştirene kadar)
`instagram/tek-haber.txt` dosyasının ilk satırı **ACIK** ise aşağıdaki "3-4 haber" kuralı yerine şu geçerlidir. Dosya yoksa ya da başka bir şey yazıyorsa bu bölümü yok say, eski format aynen sürer. Dosyayı sadece Atahan'ın isteğiyle değiştir. (Eskiden 16 Aralık'a bağlıydı; artık süresiz değil ama Atahan kapatana kadar açık.)
- Her bülten (12:30, 18:00, 21:30) **tek, en güçlü haberle** çıkar. `haber.json` ve `rapor.json`'da tam 1 haber olur (araçlar tam 1 haber ister). Video **15-16 sn** (en fazla 18; CLAUDE.md "Kısa ve herkesin izleyebileceği video").
- Haber seçimi "büyük oyna" kuralının en sıkı hali: o bültenin en çok kaydırmayı durduracak, en çok paylaşılacak, doğrulanmış tek haberi. Verilerden: büyük rakam ve "kim ne kadar" merakı olan haberler iyi izleniyor; maç sonucu ve hava haberleri zayıf, bunlar ancak başka güçlü haber yoksa ve gerçekten büyükse seçilir. Güçlü haber yoksa bülten atlanır (doldurmak yok); doğrulama kuralları aynen geçerli.
- **İşe yarar haber / mini rehber (arada):** günlük hayatta işe yarayan içerik (VPN nasıl kullanılır, faturada/abonelikte şu ayarı yap, e-Devlet'te şu başvuru nasıl yapılır gibi) çok izleniyor. **Her gün en az 1 video bu tarzda olsun (Atahan, 18 Aralık 2026: "her gün en az bir işe yarayan bilgi demiştik, yapmamışsın").** O günün üç bülteninden birini (genelde öğle; akşama kadar yapılmadıysa gece kesin) bu türe ayır. Günlüğün son satırlarına bak: o gün `[ISE YARAR]` yoksa bu bülten işe yararı yapmak zorundadır. Doğrulanmış içerik gerçekten bulunamazsa normal haber yap, doldurma için uydurma, ama nedenini günlüğe yaz. Kurallar: adımlar ve bilgiler güvenilir kaynakta (resmi kurum, AA, TRT, BBC, `guvenilir-kaynaklar.md` listesi) yazmalı ve `Kaynak:` satırı açıklamaya girmeli; tek haber olarak `haber.json`'a yazılır (kanca "…nasıl yapılır?" gibi cevabı videoda olan soru, 3-4 kısa adım ekranda); sağlık/ilaç tavsiyesi, yatırım yorumu, güvenlik açığı sömürme ve engel aşma hileleri yok; kimseye ait olmayan rakam uydurulmaz. Günlükte `[ISE YARAR]` etiketi.
- **Para, müzik ve yazı süresi (Atahan'ın kuralı, 17 Aralık 2026; CLAUDE.md "Para görseli, müzik ve yazı süresi"):**
  - Haber parayla ilgiliyse (maaş, zam, vergi, kur, altın, servet, büyük tutar) habere `"para_haberi": true` yaz ve `"sahne"` listesinin ilk elemanı `para`, `maas_zarfi`, `kumbara`, `altin_kulce` ya da `vergi_hesap` olsun. Para animasyonu ilk saniyeden görünür; sadece `telefon` ya da `kurul` yetmez. Araç ilk sahne para değilse hata verir. Para haberinde araç tüm karelere ayrıca altın jeton/banknot yağmuru ekler (kendiliğinden, bir şey yazmana gerek yok).
  - **Müzik (Atahan, 30 Aralık 2026):** `"muzik"` alanına (2B/avatar: `video.json`, ritim: `haber.json`) havayı yaz: `gerilim`, `huzun`, `merak`, `bilgi`, `neseli`, `enerji`. `gerilim`de E5 videosunun parçası çalar, diğerlerinde müzik kodla üretilir (araç kendisi seçer). Araç "AÇIKLAMAYA EKLE -> Müzik: ..." yazarsa o satırı `aciklama.txt`de `Kaynak:` satırının altına aynen ekle ve `metin_kontrol.py`yi yeniden çalıştır. Ayrıntı: CLAUDE.md "Müzik". Müzik kesintisiz çalar.
  - Ekrandaki cümleyi (`detaylar[0]`, en fazla 130 karakter) bilgilendirici yaz (kim, ne kadar, ne zaman, etkisi); başlık kısa kalır. Her yazı kendi okuma süresinden %10-25 kısa gösterilir; toplam video hedefi 15-16 sn. Araç süre uyarısı verirse metni kısaltıp yeniden üret.
- Kanca çeşitli kalıplarda olur (soru sadece ara sıra; bkz. "Kanca çeşitliliği"), sesli okunur (Gemini); haberin cevabı videoda görünür. Habere en uygun konu animasyonu (`sahne`) zorunlu, yönetmen notu yazılır (adım 5a).
- Açıklama, kaynak ve metin kontrolü her zamanki gibi. Piyasa şeridi, Story ve YouTube aynen devam eder (YouTube Instagram'a bağlı değildir, 6b). Video her zaman kodla üretilir; kredi harcayan araç (Higgsfield vb.) yasak.
- Günlüğe (`instagram/otomatik-gunluk.md`) satırın başına **"[TEK HABER]"** (işe yarar ise ayrıca **"[ISE YARAR]"**) yaz; izlenmeleri eski formatla karşılaştırmak için.

## Gündem önce (Atahan, 22 Aralık 2026: "gündemden uzak kalmışsın"; CLAUDE.md "Gündem önce")
Haber seçimi her bültende bu sırayla yapılır; aşağıdaki gençlik ve işe yarar maddeleriyle çelişirse bu bölüm kazanır.
1. Önce gündemi oku: `python3 araclar/haber_topla.py --saat 14`. "Olay" listesi kaynak sayısına göre sıralıdır; çok kaynakta geçen konu gündemdir.
2. Listeyi yukarıdan aşağı gez, yasak konuları (siyaset, ölüm, terör, savaş, dava/soruşturma, sonucu belli olmayan olaylar) ele, kalanlardan en az 3 aday yaz. Büyük gündem konusunun izin verilen bir yüzü varsa onu al (ör. asgari ücrette açıklanan rakam ya da resmi takvim; siyasetçi sözü ve pazarlık iddiası değil).
3. Adayları üç soruyla tart: Bugün insanlar bunu konuşuyor mu? Cebine ya da günlük hayatına dokunuyor mu ya da herkesin bildiği bir isim/marka mı? 17 yaşındaki de 50 yaşındaki de ilk cümlede anlar mı? Üçüne en çok "evet" diyen seçilir.
4. "Olay" listesinde uygun haber yoksa tek kaynak bölümünden, o da yoksa normal kurallardan devam et.
5. Günlüğe `Gündem adayları: <haber> (<kaynak sayısı>), ... | seçilen: ... | neden` yaz. Gündemin ilk sıradaki izinli konusunu seçmediysen nedenini de yaz.
- **Önce Türkiye, sonra dünya (Atahan, 22 Aralık 2026):** adaylar önce Türkiye haberlerinden seçilir. Çok ilgi çekici bir Türkiye başlığı yoksa dünya çapında araştır (AA Dünya, TRT Haber Dünya, BBC Türkçe, DW Türkçe ve `guvenilir-kaynaklar.md` "Dünya"). Dış ülkelerin siyaset dışı haberleri (ekonomi, kültür, bilim, teknoloji, spor) serbesttir.
- **Ekonomi yönü:** asıl önemi petrol, akaryakıt, ticaret ya da fiyatlar olan bir olay (ör. Hürmüz Boğazı'nda petrol tankerlerinde patlama), ölü ve yaralı yoksa "şiddet/savaş" diye elenmez; sadece doğrulanmış ekonomik yönü verilir. Kimin yaptığı, siyasi açıklama, savaş yorumu, şiddet canlandırması ve fiyat tahmini yok. Ekonomik yön bunlar olmadan anlatılamıyorsa haber hassastır ve seçilmez.
- Günün en az 2 videosu geniş kitleye gündem haberidir; işe yarar video da mümkünse gündemden seçilir (fatura, maaş, zam, başvuru gibi).
- Kısaltma ve jargon kanca, başlık ve seslendirmede kullanılmaz ya da açılır.

## İlgi eşiği (Atahan, 25 Aralık 2026: "ilgi çekici bir haber olmamış"; CLAUDE.md "İlgi eşiği")
"Gündem önce" adımlarıyla birlikte uygulanır, çelişirse bu kazanır.
1. Adayları yazarken en az biri ünlü, eğlence, spor yıldızı ya da viral konulardan olsun: `haber_topla.py` listesine ek olarak `https://www.haberturk.com/rss/magazin.xml` ve gerekirse arama. B seviyesi sitelerde yine 2 site ve 2 köken gerekir.
- **Örnek al: Atahan'ın kendi seçtiği haberler** (25 Aralık: "farkında mısın benim yönettiğim videolar daha fazla izleniyor"): okullar tatil (herkesin gününü değiştiren, merak uyandıran), Turabi'nin MrBeast yarışmasından ayrılması (tanınan isim, beklenmedik olay), dev roketin havada yakalanması (görmeden inanılmayacak görüntü). Adaya "Atahan bunu arkadaşına anlatır mıydı?" diye de bak.
2. Her adayı sına: (a) çok kişinin gününü/cebini hemen değiştiriyor mu, (b) herkesin tanıdığı birine/bir şeye beklenmedik bir şey mi oldu, (c) "buna bak" diye gönderilir mi? Hiçbirine net "evet" yoksa aday elenir. Kaynak sayısı bunun yerine geçmez.
3. Mevzuat ve usul ayrıntısı (ticaret şartı, süre uzatımı, limit güncellemesi) çoğu kişinin parasını doğrudan değiştirmiyorsa seçilmez, işe yarar video olarak da.
4. Günlüğe `İlgi testi: <seçilen> a/b/c ...` yaz. Eşiği geçen yoksa aramayı genişlet; yine yoksa 2-0'daki "güçlü haber yoksa atla" kuralı geçerli.

## Açılış (Atahan, 25 Aralık 2026: "HOOK HOOK HOOK"; CLAUDE.md "Açılış")
Aşağıdaki eski kanca kurallarıyla çelişirse bu bölüm kazanır.
- İlk kare: hareket eden büyük konu görseli + dev kanca yazısı; ses 0. saniyede kancayla başlar. Video bitince ilk kareyi ve 1. saniyeyi ayrı ayrı çıkarıp bak: sessiz bakan konuyu ve neden durması gerektiğini anlamıyorsa açılışı yeniden yap.
- Kanca en fazla 7 kelime; ilk iki kelime izleyicinin hayatı ya da tanınan isim. Kural dili ("şartı kalktı", "süre uzadı", "açıklandı") yasak.
- Merak bırakır, cevabı videoda verir, yanıltmaz. 5 aday yaz; en durdurucu olanı seç.
- Açıklamanın 1. satırı kanca, 2. satırı bülten adı ve tarihi.

## Toplumun çoğunu ilgilendirmeli (Atahan, 28 Aralık 2026; CLAUDE.md aynı başlık)
Seçimden önce her adaya sorulur; yukarıdaki maddelerle çelişirse bu kazanır.
1. Rastgele insanların çoğu bunu görünce durur mu? Sadece bir programa, mesleğe, okula ya da küçük gruba dokunuyorsa elenir (gençlik ve işe yarar videoları dahil).
2. Günün haberlerinde geçen güçlü aday yoksa: `python3 araclar/haber_topla.py --saat 72 --tek-kaynak 150` ile son 3 güne bak. "Bugün" deme; gelişme ve son tarih kontrol et; `instagram/log.md` ile günlüğün son 3 günündeki haberi tekrar etme.
3. Karar eldeki en iyi haberin gücüne bağlıdır (Atahan, 29 Aralık 2026): yeterince ilgi çekiciyse paylaş, zayıfsa bülteni atla, günlüğe ve rapora yaz ki Atahan'a söylensin.
4. Günlüğe `Genel ilgi: <kimleri ilgilendiriyor>` yaz.

## Görüntülü ve şaşırtan olay önce (Atahan, 29 Aralık 2026; 1 Ocak 2027'den beri kalıcı; CLAUDE.md aynı başlık)
Seçimde ilk bu uygulanır; yukarıdaki maddelerle çelişirse bu kazanır. 2-0'daki günde en az 1 işe yarar video kuralı sürer.

**Her gün en az 1 olay (Atahan, 1 Ocak 2027: "bültenlerde hiç olay haberi göremiyorum", "her gün en az 1").** Seçime başlamadan günün `instagram/otomatik-gunluk.md` satırlarında `[OLAY]` var mı bak. Yoksa olay araması bu bültenin ilk işidir ve en az 25 dakika sürebilir (saat aralığı izin verdiği sürece):
- `python3 araclar/olay_tara.py` (TRT yurt ve son dakika, NTV yurt gibi `haber_topla.py`'nin görmediği akışlar; [V] = sayfada video). Bu liste yetmez, ayrıca: AA ve TRT Haber video haberleri (tek kaynak yeter, ilk buraya bak), WebSearch ("saniye saniye", "son anda", "kameralara yansıdı", yurt dışı için "caught on camera", "rescue video").
- Son 72 saat; görüntüsü yeni yayılan olay 5 güne kadar eski olabilir ("bugün" denmez).
- Site açılmazsa ya da sayfada video çıkmazsa ("VIDEO YOK") aynı olayı başka sitede ara; turkhaber.com, sabah.com.tr/video, tgrthaber.com video veriyor.
- Yalnız DHA ya da yalnız İHA'nın haberi tek kökendir: A listesinde ya da ikinci bağımsız kökende de var mı bak; yoksa sıradaki adaya geç.
- Olayın anı görünmeyen görüntü (her şey olup bittikten sonra çekilmiş) ölçütü geçmez.
- Bütün adaylar elenirse günlüğe aday aday nedenini yaz ("görüntülü olay yok: ...").
1. Önce görüntülü olay ara: `haber_topla.py` listesi ve arama ile "bu nasıl olmuş?" dedirten, gerçek görüntüsü olan olaylar (örnek: Bursa'da yayanın refleksi, Şili'de fırlayan teker, Vietnam'da trenden kurtulan motosikletli). Önce Türkiye, sonra dünya. Güçlü aday yoksa son 3 gün.
2. Her aday "Olay videosu seçme ölçütü"nü ve doğrulama kurallarını geçmeli; görüntüyü Atahan'a sormadan çizimle değiştirme, geçmeyen adayda başka olaya geç.
3. Atahan'ın sırasındaki (`/mnt/project-files/sira/sira.json`, erişilebiliyorsa; 30 Aralık 10:00: Kazan'da yol çukuru) ya da paylaştığı olayı (`instagram/log.md`, `elle-haber/kayit.md`) seçme.
4. Resmi/mevzuat haberi ancak "Okullar tatil" gibi herkesin gününü değiştiriyorsa girer.
5. Görüntülü olay yoksa en güçlü olay dışı habere bak: yeterince ilgi çekiciyse paylaş, zayıfsa bülteni atla ve rapora yaz. Günlüğe "görüntülü olay yok: <neden>" yaz, paylaşım bildiriminde de söyle. Günlükte görüntülü olay seçildiyse `[OLAY]` etiketi.

## Yurt dışı olayında yer videoda söylenmez (Atahan, 29 Aralık 2026; CLAUDE.md aynı başlık)
- Yurt dışındaki olayda ülke ve şehir seslendirmede, ekran yazısında, altyazıda, kancada ve kapakta geçmez; `aciklama.txt`'de açıkça yazılır. Opus yardımcısına bunu görev metninde söyle.
- Video olayı Türkiye'de olmuş gibi göstermez (Türk bayrağı, Türkiye haritası, "bizde" gibi söz yok).
- Olay ararken yurt dışına da bak; öncelik olabildiğince Türkiye.

## Bilgi sırası
CLAUDE.md "Bilgi sırası" aynen uygulanır; yönetmen notuna `Sıra: ... > ... > ...` satırı yazılır.

## Olay haberinde sonuç sonda (Atahan, 26 Aralık 2026; CLAUDE.md "Olay haberinde sonuç sonda")
Sonucu merak edilen olay haberinde (mahsur kalma, kurtarma, kayıp, yarışma, deneme) sıra: kanca > nasıl oldu > gerilim (ne halde kaldılar, kim geldi, ne yapıldı) > sonuç > yorum sorusu > kapanış. Sonuç erken söylenmez, yazılmaz, çizilmez. İzleyicinin işine yarayan bilgi haberlerinde (zam, ödeme, tatil, başvuru, hak) "Bilgi sırası" aynen geçer. Videoyu Opus yardımcısına yaptırırken bu sırayı görev metnine yaz.

## Gönderme sorusu ve cümlesi (Atahan, 27 Aralık 2026; zorunlu; CLAUDE.md "Arkadaşa gönderilecek video")
- Haber seçilince önce tek cümle yaz: "Bunu kim, kime, neden gönderir?" Somut cevap yoksa açıyı ya da haberi değiştir.
- `haber.json` köküne `"gonderme"` (bu cevap) ve `"gonderme_cumlesi"` (videonun sonunda söylenen, o kişiyi akla getiren soru ya da "... arkadaşına gönder" çağrısı) yaz. Aynı cümle `video.json` seslendirmesinde "Takip et."ten önce geçer. Art arda aynı kalıp yok (günlükteki son videoya bak).
- `metin_kontrol.py --haber` bunları denetler; `video.json` yazıldıktan sonra, paylaşmadan önce bir kez daha çalıştır. Opus yardımcısının görev metnine gönderme cümlesini aynen yaz. Günlüğe `Gönderme: ...` ekle.

## Gençlere dönük günlük video (Atahan, 20 Aralık 2026; DENEME; CLAUDE.md "Gençlere dönük günlük video")
- Tanım (Atahan, 29 Aralık 2026): yalnız gençleri ilgilendiren haber değil, gençlerin de önemseyeceği genel haber.
- Her gün üç bültenden **en fazla biri 15-25 yaş kitlesine dönük** olur (hedef 1; konu herkesin anlayacağı ve ilgi duyacağı gibi değilse atla): öğrenci indirimi, burs, KYK, staj, kira, telefon/internet faturası, sınav takvimi gibi konular. Diğer bültenler genel kitleye kalır; her videoyu gençlere çevirme.
- Günlüğün son satırlarına bak: o gün `[GENC]` varsa bu bültende gençlik konusu seçme. Yoksa telafi zorunlu değil; sadece gündemde güçlü ve herkesin anlayacağı bir gençlik konusu varsa seç. `[ISE YARAR]` ile aynı video olabilir (iki etiket yaz).
- Doğrulama, kaynak, `Kaynak:` satırı, yasak konular ve siyaset kuralları aynen geçer; doğrulanmış içerik yoksa uydurma, nedenini günlüğe yaz. Günlükte `[GENC]` etiketi.

## Günlük geri bildirim (Atahan, 18 Aralık 2026; CLAUDE.md "Günlük geri bildirim kuralları")
Atahan her gün videolar için not veriyor; bu bölüm geçerli kalıcı kurallardır ve yukarıdaki maddelerle çelişirse bu bölüm kazanır.
1. **İşe yarar bilgi her gün en az 1 video** (yukarıdaki "İşe yarar haber" maddesi; günlükte `[ISE YARAR]`).
2. **Yazı süresi ve video süresi ayrıdır.**
   - **Her slayttaki yazı kendi okuma süresinden %10-25 kısa gösterilir** (okuma süresi = kelime sayısı / 3 sn; ör. 15 sn'de okunan metin 11-13 sn). 5 sn'de okunan yazıya 20 sn verilmez; bekleme eklenmez. `bulten_ritim.py` bunu otomatik uygular.
   - **Video süresi 15-16 sn, en fazla 18 sn** (Atahan, 27 Aralık 2026: "herkes sonuna kadar izleyebilsin"). Sadece merakı ilerleten bilgi kalır, sade günlük Türkçe; ayrıntılar açıklamaya. Kısa video uzatılmaz, ek slayt eklenmez. Opus yardımcısının görev metnine bunu yaz.
   - Üretimden sonra kontrol: yazı bölümü okuma süresinden uzunsa cümleyi uzat ya da bölümü kısalt ve yeniden üret.
3. **Slayt sayısı serbest.** Hook, haber ve takip kapanışı şeklinde 3 parçaya bağlı değilsin; 4-5 slayt olabilir (ek rakam kartı, ikinci görsel, ikinci `sahne`). `haber.json`'da `sahne` listesine birden çok sahne yazılabilir; arka plan görseli ve renk teması (`tema`) videodan videoya değişsin, aynı görünüm tekrarlanmasın. Sade ekran kuralı aynen geçerli.
4. **Daha ilgi çekici haber.** Aday seçerken "büyük oyna" sorularını sıkı uygula; kredi kartı borcu gibi herkesin derdi olan ve rakam içeren haberler öncelikli.
5. **Zam kancası (ara sıra, her zam haberinde değil, art arda yok).** Kaynakta kesin zam oranı varsa: kanca = sadece oran, Charon heyecanlı bağırarak okur ("%200 zam!", kalıp `Z`); ardından yükselen grafik sahnesi (`borsa_yukselis`, `grafik`, `zam_etiketi`); sonra neye geldiğini gösteren yazı ("Emekli maaşında %200 zam"). Neye geldiği ilk saniyede söylenmez, bu da merak kancasıdır; cevap videoda görünür. Rakam uydurma, abartı yok; kesin değilse bu kalıp kullanılmaz. Günlüğe `Kanca: "..." [kalıp: Z]`.

## 2. Bülten: 3-4 haber (tekli mod kapalıyken; açıkken 2-0 geçerli)
Her bültende **3 ya da 4 ayrı haber** olur. Karışık olsun; **aynı konudan (ör. spor) en fazla 2 haber**. `rapor.json`'da her haberin `kategori` alanı da olsun.
- **Akşam bülteni (TUR=aksam, 18:00) ve gece bülteni (TUR=gece, 21:30):** günün ilgi çekici gündem, spor, ekonomi, hava durumu, dünya, bilim ve kültür haberleri. Spor haberi zorunlu değil.
- **Saatler (Atahan, 23 Aralık 2026, prime time):** 12:30 öğle, 18:00 akşam, 21:30 gece. Sabah bülteni yok. Gece bülteni, günün önceki iki bülteninde verilen haberi yeni gelişme yoksa tekrar vermez; açıklamanın ilk satırı "Gece bülteni, <tarih>" olur.
- **Öğle bülteni (TUR=ogle, 12:30):** bugün hayatı etkileyecek haberler (hava durumu uyarıları, yollar, okullar, resmi kararlar) ve sabahtan bu yana çıkan ilgi çekici haberler: spor (transfer, teknik direktör, rekor; maç haberi sadece büyük maçlarda), dünya, bilim, teknoloji, kültür-sanat ve günün hayatı etkileyen duyuruları. Önceki bültenlerde verilen haberleri yeni bir gelişme yoksa tekrar verme. Öğlen yeterince ilgi çekici ve doğrulanmış haber yoksa bu bülteni atla (aşağıdaki "3 uygun haber" kuralı); doldurmak için sıkıcı haber seçme, uydurma yok.
- **Kaynak listesi:** haber ararken ve doğrularken önce `araclar/guvenilir-kaynaklar.md` dosyasındaki siteleri ve adresleri kullan (konu başlıklarına göre RSS adresleri, A/B/C seviyeleri). Listede olmayan siteyi kaynak yazma; arama yaparak yeni site bulmaya çalışma. Transfer söylentisi ve tek kaynaklı iddialar için o dosyadaki uyarıya uy.
- Haber bulmak için `python3 araclar/haber_topla.py --saat 14` çalıştır. Çıktının iki bölümü var: birden çok kaynakta geçen olaylar ve **tek güvenilir kaynaktan haberler** (AA, TRT Haber, BBC Türkçe, DW Türkçe; ikinci kaynak gerekmez). İkisinden de seçebilirsin; çok kaynakta geçmesi konunun gündemde olduğunu gösterir ("Gündem önce"), ama doğrulama ve yasak konu kurallarının yerine geçmez. Spor için ayrıca WebFetch ile `https://www.aa.com.tr/tr/spor` ve `https://www.trtspor.com.tr` sayfalarına bak.

**İlgi çekicilik: büyük oyna (Atahan'ın kuralı, 14 ve 15 Aralık 2026: "çok ilgi çekecek haberler seç, büyük oynayalım, para kazanmamız lazım"):** hesabın büyümesi için her haber insanların konuşacağı, paylaşacağı, "bunu duydun mu?" diyeceği haber olmalı. Önce ilgi çekici olanı seç, sonra doğrula; sıkıcı ama kolay doğrulanan haberi, ilginç haberin yerine koyma. Her aday için üç soru sor ve en az ikisine "evet" diyemiyorsan ele:
  1. Kaydırmayı durdurur mu? (büyük rakam, tanınan isim, beklenmedik sonuç)
  2. Birine gönderilir ya da paylaşılır mı? ("Şuna bak!" dedirtir mi)
  3. Herkesi ilgilendirir mi? (cebi, maaşı, günlük hayatı)
  Öncelik sırası:
  1. Büyük para ve rakamlar: milyar dolarlık servis, vasiyet, satın alma, rekor maaş ve transfer bedeli, dev şirket kararı (Buffett vasiyeti gibi).
  2. Herkesin cebini ve günlük hayatını etkileyen: zam, maaş, asgari ücret, fiyat, vergi, yasak, tatil, ulaşım, hava uyarısı.
  3. Ünlüler ve markalar: büyük kulüp ve sporcu haberleri (transfer, teknik direktör ya da takım patronu değişikliği, rekor), F1, NBA, ünlü sanatçılar, film ve diziler, büyük teknoloji şirketleri.
  4. Şaşırtıcı ve merak uyandıran gelişmeler: rekorlar, ilkler, bilim ve uzay keşifleri, viral konular.
  Kurum içi toplantılar, protokol ziyaretleri, ödül törenleri, "çalışma başlatıldı" türü duyurular ve rakam yığını ekonomi haberleri seçilmez; bunlarla bülten doldurulmaz. Bu kural doğrulama kurallarını ve aşağıdaki "seçme" listesini hiç gevşetmez: uydurma, söylenti ve iddia yine seçilmez, kaynak kuralları aynen geçerli. Viral olduğu için doğrulanmamış hiçbir şey paylaşılmaz.

**Maç haberleri (Atahan'ın kuralı, 14 Aralık 2026: "her haberde maç haberi paylaşma, sadece derbi falan olduğunda paylaş"):** her bültene maç haberi koyma. Maç haberi (maç öncesi, saat, yayın kanalı, skor) sadece büyük maçlarda verilir: Galatasaray, Fenerbahçe, Beşiktaş ve Trabzonspor'un birbiriyle oynadığı derbiler, milli takım maçları, Türk takımlarının Avrupa kupası maçları, final ve şampiyonluğu belirleyen maçlar. Sıradan lig maçlarını (ön izleme ya da sonuç) seçme. Maç dışındaki ilgi çekici spor haberleri (transfer, teknik direktör değişikliği, istifa, rekor, F1, NBA) bu kurala girmez, seçilebilir.
Büyük bir maç o akşam oynanacaksa saat, stat ve yayın kanalıyla ilk sıralara koy. Maç bittiyse ve sonucu güvenilir bir kaynakta (3. adımdaki kurala göre) gördüysen skoru ver. Sonucu doğrulayamıyorsan sadece kaynakta yazanı yaz; saat geçti diye "başladı" ya da "bitti" deme. Öğle bülteninde dünkü büyük maçı sonucu olmadan verme.

Şu konuları **seçme**:
- Son dakika gelişmeleri, sonucu henüz belli olmayan olaylar, iddia ve söylentiler.
- **Siyasi haberlerin hiçbiri** (Atahan'ın kuralı): cumhurbaşkanı, bakan, milletvekili, parti, Meclis, seçim, miting, diplomasi ve liderler zirvesi haberleri, Türkiye'den ya da dünyadan. Yabancı ülkeden olmak tek başına siyaset değildir: dış ekonomi, kültür, bilim ve spor haberleri serbesttir (22 Aralık 2026). Tarafsız ya da resmi açıklama olsa bile seçme. Resmi kurumların siyasetle ilgisi olmayan duyuruları (hava uyarısı, okul takvimi, ulaşım) olabilir.
- Soruşturma, dava ve gözaltı haberleri, adı verilen kişilerin suçlandığı haberler.
- Ölüm, terör, savaş ve çocuk içeren olaylar. Ölüm olmayan şiddet, kaza ve yaralanma seçilebilir: görüntüde kan ve ağır yara güçlü bulanıklaştırılır, baştaki 1 saniyelik kanca ve kapak dahil; çocukların yüzü de her zaman bulanıktır; ölüm varsa görüntü hiç gösterilmez, başka haber seçilir (CLAUDE.md "Şiddet, kaza ve yaralanma"; Atahan, 29 Aralık 2026). Bu haberlerde `hassas_konu` yalnız bu yüzden true yazılmaz.
- Sağlık iddiaları, ilaç veya tedavi önerileri.
- Kur, borsa veya kripto yorumu (resmi karar haberi olabilir, yorum olmaz). Bahis ve iddaa oranları.

3 uygun haber bulamazsan paylaşma: günlüğe "Yeterli doğrulanmış haber yok" yaz ve dur.

## 3. Doğrulama (her haber için ayrı)
- Hangi sitenin A (tek başına yeterli), B (ikinci kaynak gerekir) ya da C (sadece ipucu) olduğu `araclar/guvenilir-kaynaklar.md` dosyasındadır; aşağıdaki kurallar onunla aynıdır.
- **Tek kaynak yeterli olanlar (Atahan'ın kuralı, 14 Aralık 2026: "haber eğer güvenilir bir kaynaktansa iki tarafa başvurma"):** haber şu sitelerden birinde yayımlandıysa ikinci kaynak arama; o sayfayı WebFetch ile açıp okuman yeterli: AA (aa.com.tr), TRT Haber (trthaber.com), TRT Spor (trtspor.com.tr), BBC (bbc.com, BBC Türkçe dahil), Reuters (reuters.com), AP (apnews.com), DW (dw.com), resmi kurum siteleri (`.gov.tr`) ve TFF (tff.org). Liste `araclar/ig_yukle.py` içindeki `TEK_KAYNAK_YETERLI`'dir. Sayfada yazmayan hiçbir bilgiyi ekleme; haber "iddia", "kulis", "iddiaya göre" diye veriliyorsa seçme.
- Diğer güvenilir sitelerde (NTV, Habertürk, Hürriyet, CNN Türk, Euronews, İHA, DHA, Milliyet) eski kural devam eder: haberi **en az 2 farklı güvenilir sitede** WebFetch ile aç ve oku. Sadece başlığa güvenme. Kabul edilen siteler `araclar/ig_yukle.py` içindeki `GUVENILIR_ALANLAR` listesindedir.
- Her kaynak için haberin **kökenini** yaz: haberi ilk kim verdi? Metinde "AA", "Anadolu Ajansı", "DHA", "İHA" yazıyorsa köken o ajanstır. Aynı ajansın haberini aktaran siteler aynı köken sayılır. Resmi kurumun kendi açıklaması (ör. MGM, TFF, bakanlık sitesi) ayrı bir köken sayılır. Haberi kendi muhabiriyle veren kuruluşun kökeni kendisidir (ör. "BBC Türkçe").
- Tek kaynak yeterli listesinde olmayan haberler **en az 2 farklı kökene** dayanmalı. Aynı ajansı aktaran siteler tek köken sayılır. Böyle bir haber için 2 bağımsız köken bulamazsan, aynı haberi tek kaynak yeterli listesindeki bir sitede ara; orada da yoksa bültene koyma.
- Birden fazla kaynak okuduysan isimler, yerler, saatler ve tüm rakamlar kaynaklarda aynı olmalı. Bir bilgi kaynaklar arasında farklıysa o bilgiyi yazma. Olayın özü farklıysa haberi çıkar.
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

**Haberi gerçekten anlat (Atahan'ın kuralı, 15 Aralık 2026: "24 oldu demişsin, eksildi mi arttı mı? Kim geldi, kim gitti? Fırtına var demişsin, kaç km/saat rüzgar olacak, ne hale gelecek? Hiçbir şey söylememişsin"):** başlık ve cümle, izleyicinin aklına gelen ilk soruyu cevaplamalı. Her haber için kendine sor: "Bunu gören biri hemen ne sorar?" ve cevabı ekrana koy.
  - Değişim haberinde önceki ve sonraki hâl birlikte verilir: "24'e çıkıyor" değil, "20 takımdan 24 takıma çıkıyor".
  - Kişi değişikliğinde kim gitti, kim geldi (ya da "yerine gelecek isim henüz açıklanmadı") yazılır.
  - Hava uyarısında nerede, ne zaman, ne kadar şiddetli ve günlük hayata etkisi (ör. "saatte 60-75 km rüzgar, deniz ulaşımında aksama olabilir") yazılır. Bu rakam ve etki kaynakta (ya da MGM'nin kendi sayfasında) yazmıyorsa uydurma; o haberi seçme ya da rakamı veren ikinci bir güvenilir kaynak bul.
  - Bir haberin en önemli sorusunun cevabı kaynakta yoksa o haber bu bülten için zayıftır; daha ilginç ve eksiksiz bir aday ara.

`kanca` (en fazla 50 karakter): girişte görünen merak cümlesi (Atahan'ın kuralı, 14 Aralık 2026: girişte haber başlıkları verilmez, izleyici orada kaydırıp geçiyor). **Kanca her zaman ilk haber hakkındadır** (cevap birkaç saniye sonra gelsin) ve haberin asıl cevabını vermez. Doğru olmalı; "şok", "son dakika", "kimse bilmiyor" gibi ifadeler yok.

**Kanca nasıl yazılır (Atahan'ın kuralı, 15 Aralık 2026: "Warren Buffett'ın vasiyeti açıklandı" yerine "Warren Buffett vefat edince arkasında kaç milyar dolar bıraktı?"):**
  1. Önce haberde izleyiciyi durduracak tek şeyi bul: büyük para ya da rakam, tanınan isim, beklenmedik sonuç, izleyicinin kendi hayatı (maaş, fiyat, tatil).
  2. O şeyi aşağıdaki kalıplardan birine çevir (soru sadece biri; kalıp seçimi için "Kanca çeşitliliği" bölümüne bak). Soru seçersen cevabı videoda olan soru olsun: "kaç milyar dolar?", "kim ayrıldı?", "hangi illerde?", "ne kadar zam?". Düz duyuru yazma ("... açıklandı", "... toplandı", "... oldu").
  3. Tanınan ismi ve büyük rakamın birimini (milyar dolar, yüzde, km/saat) kancada kullan, rakamın kendisini sakla.
  4. Kısa tut: mümkünse 4-7 kelime, en fazla 50 karakter; tek fikir.
  5. En az 3 kanca yaz, her biri için "Bunu görsem kaydırmayı bırakır mıydım?" diye sor, en güçlüsünü seç.
  6. Kancanın vaat ettiğini video vermeli: soru sorduysan cevap (rakam, isim) ilk haberde ekranda görünmeli. Abartılı ya da yanıltıcı kanca izleyiciyi ilk saniyede tutsa da güveni ve izlenme süresini düşürür.
  Örnekler: "Buffett arkasında kaç milyar dolar bıraktı?", "Ferrari'de 4 yıl sonra kim ayrıldı?", "EuroLeague'e kaç takım katılıyor?", "Hangi illerde okullar tatil?"

**Kanca çeşitliliği (Atahan'ın kuralı, 17 Aralık 2026: "her kancayı aynı şekilde yapıyordun, sıkıcı olmaya başladı, hep sadece cevabı soran kancalar kullanıyorsun"):** kanca hep soru olmaz. Kalıplar:
  - **A. Müjde/doğrudan haber cümlesi:** "Öğrenci abonmanına zam yok!", "Asgari ücrete ara zam kapıda." (sadece kaynakta kesinse; değilse "gündemde" gibi dürüst ifade).
  - **B. Rakam vurgusu:** büyük sayı ya da oran öne çıkar: "3 milyar dolarlık vasiyet.", "Yüzde 25 indirim geliyor."
  - **C. Kısa ünlem/tespit:** "Faturalar hafifliyor!", "Bu hafta hava tersine dönüyor."
  - **D. Kişiye seslenen:** izleyicinin cebi/günlük hayatı: "Maaşını ilgilendiriyor.", "Bu aboneliği hâlâ ödüyorsan dikkat."
  - **E. Hikaye başlangıcı:** "Her şey bir imzayla başladı…" (sonu videoda gelir).
  - **F. Soru:** "Kaç milyar dolar bıraktı?" Sadece ara sıra, yaklaşık 4 kancada 1.
  **Çok iyi haber = direkt müjde (Atahan'ın kuralı, 17 Aralık 2026: "bundan sonra çok iyi haberlerde kanca yerine direkt müjde kullan"):** halkın cebine/günlük hayatına doğrudan olumlu etki eden, kaynakta kesin yazan haberlerde (indirim, zam yerine düşüş ya da zam yapılmaması, ödeme/destek, ücretsiz hizmet, kazanç) merak kancası yazılmaz; kanca doğrudan müjde cümlesi (kalıp A) olur: "Öğrenci abonmanına zam yok!" Müjde haberin sonucunu açıkça söyler, kaynakta kesin değilse (planlanıyor, iddia, gündemde) müjde değil dürüst ifade kullanılır. Abartı yok; tekrar kuralı yine geçerli ama müjde haberinde müjde önceliklidir.
  Kurallar:
  1. **Tekrar yok:** kancayı seçmeden önce `instagram/otomatik-gunluk.md`'deki son 5 kanca ve kalıp harflerine bak. Art arda iki videoda aynı kalıp kullanılmaz; son 3 kancada soru (F) varsa bu sefer F seçilmez. Aynı açılış kelimesiyle de başlama ("Kaç…", "Kim…" peş peşe olmasın).
  2. **Ton haberi izler:** ciddi/üzücü haberde müjde ya da ünlem yok, sakin A/B/D kullan; eğlenceli ve olumlu haberde C/E olur. Abartı, clickbait ve yanıltma yok ("şok", "inanılmaz", "son dakika" yasak kalır); kanca ne vaat ediyorsa video onu verir. Müjde/ünlem sadece kaynakta kesin yazan gelişmede.
  3. Kancayı istersen iki kısa parçaya bölebilirsin ("Yüzde 25. İndirim geliyor."). Uzunluk sınırı aynı (50 karakter).
  4. En az 3 kanca farklı kalıplarla yaz (en az 3 farklı harf), en güçlüsünü ve tekrar etmeyeni seç.
  5. Günlüğe `Kanca: "<metin>" [kalıp: A-F]` satırı yaz; bir sonraki bülten buna bakar.

**Güçlü kanca formülü (Atahan, 18 Aralık 2026: "Senden artık daha güzel hooklar bekliyorum. Bu hooklar yeterince iyi değil."):** Önceki kurallar kancayı çeşitlendirdi ama hâlâ zayıf kalıyor. Nedenleri: (1) kanca genel kalıyor ("büyük indirim", "yeni düzenleme", "kaç lira olacak?"); kimse somut bir şey duymadığı için durmuyor. (2) "Rakamı sakla" kuralı yüzünden kancada merak boşluğu var ama bağ ya da bahis yok: izleyici neden umursayacağını bilmiyor. (3) Çelişki, karşıtlık ve izleyicinin cebi nadiren kullanılıyor; çoğu kanca "konu + soru" şablonu. (4) Sesli okunan kanca 2-3 saniye sürer; ilk 3 kelimede asıl vurucu şey yoksa kaydırılır. (5) Günlükte kanca kaydı tutulmadığı için tekrar kontrolü fiilen çalışmıyor. Yeni kural:
  1. **Kanca testi (5 soru, en az 4'üne evet):** (a) Somut bir rakam, isim ya da yer var mı? Genel sıfat ("büyük", "yeni", "önemli") tek başına yetmez. (b) İzleyici kendini ya da cebini görüyor mu? (c) Bir boşluk ya da çelişki var mı (cevabı videoda olan eksik parça ya da "A ama B")? (d) En vurucu sözcük ilk 3 kelimede mi? (e) Sesli okununca 2-3 saniye, en fazla 50 karakter mi?
  2. **Rakam kuralı değişmedi (Atahan, 18 Aralık 2026: "iptal"):** eski 3. madde geçerli: tanınan isim ve birim (milyar dolar, yüzde, km/saat) kancada söylenir, **rakamın kendisi saklanır** ve videonun ilk haberinde görünür. Güçlü kanca rakamı vermeden somutluk, çelişki, cebe etki ve boşlukla kurulur ("23 maçta kaç gol?" yerine "Kerem'in golleri ortada. Ayrılık mı geliyor?"). Zam kancası (`Z`) kendi kuralıyla aynen kalır.
  3. **Yeni kalıplar (A-F'ye eklenir; yine art arda aynı kalıp yok):**
     - **G. Çelişki / karşıtlık:** iki gerçeği yan yana koy, rakamı söyleme. "Kerem'in gol sayısı ortada. Yine de ayrılık iddiası var." (iddia kelimesi korunur). "Okulu bırakanlar geri döndü."
     - **H. Somut isim + beklenmedik ayrıntı:** "Buffett'ın asistanına ne kaldı?" yerine ayrıntıyı ver, tutarı sakla: "Buffett'ın asistanı da vasiyette." (kim, nerede; tutar videoda).
     - **I. Cebe etki (izleyicinin parası/günü):** "Kart borcun varsa taksit geliyor." İzleyiciye "sen/senin" ile ya da doğrudan etkiyle seslen; vade/tutar videoya kalır; etkisi kaynakta kesin olmalı.
     - **J. Tarih / geri sayım:** "1 Ocak'ta market poşeti değişiyor." Tarih ya da kalan süre kaynakta kesin yazıyorsa kullan, tutarı saklı tut; uydurma aciliyet yok.
     - **K. Merak boşluğu cümlesi:** yarım bırakılmış somut cümle: "Ferrari'nin patronu istifa etti. Sebebi?" Boşluk kandırmaca olmaz: videonun ilk haberinde cevap görünür; cevap "açıklanmadı" ise kanca bunu vaat etmez.
  4. **Yasaklı zayıf kalıplar:** "… açıklandı", "büyük indirim", "yeni düzenleme", "dikkat!", "önemli gelişme", "bakın neler oldu", "kimse bilmiyor", "inanılmaz". Soru ile biten kanca sadece kaynaktaki somut bir şeye sorulur, en fazla 4 kancada 1.
  5. **Tek seferde en az 5 kanca yaz** (en az 4 farklı kalıp harfi), her birine 1. maddedeki testi uygula, en yüksek puanlıyı seç. Eşitlikte somut rakam/ismi olan kazanır. Seçilmeyen kancaları da günlüğe yaz (`Aday: ...`), ne işe yaradığı sonradan karşılaştırılsın.
  6. **Doğruluk sınırı değişmedi:** her rakam, isim, tarih kaynakta yazdığı gibi; iddia ise "iddia" kelimesi korunur; müjde sadece kesin gelişmede; kişiyi suçlu gösteren kanca yok. Kanca ne vaat ediyorsa video verir.
  7. **Günlük kaydı zorunlu:** her bültende günlüğe `Kanca: "<metin>" [kalıp: A-K,Z] | Aday: "...", "..."` satırı yaz. Satır yoksa bülten eksik sayılır; bir sonraki bülten son 5 kancaya bu satırdan bakar.
  **Eski ve yeni kanca örnekleri (son haberler; eski = o gün kullanılan ya da kuraldaki örnek kalıp):**
  | Haber | Eski | Yeni (kalıp) |
  |---|---|---|
  | Buffett vasiyeti | Buffett arkasında kaç milyar dolar bıraktı? | Buffett'ın asistanı da vasiyette. (H) |
  | Kerem Aktürkoğlu | Kerem Aktürkoğlu 23 maçta kaç gol attı? | Kerem'in golleri ortada. Ayrılık iddiası var. (G) |
  | Trafik cezaları 2027 | 2027'de kırmızı ışık cezası kaç lira olacak? | 2027'de kırmızı ışık cebinden ne alacak? (I) |
  | İstanbul öğrenci abonmanı | İstanbul'da öğrenci abonmanına büyük indirim | İstanbullu öğrenciye abonmanda indirim var! (A, müjde) |
  | BDDK kart borcu | Kredi kartı borcuna yeni düzenleme | Kart borcun varsa taksit geliyor. (I) |
  | Öğrenci affı | Öğrenci affı kaç kişiyi okula döndürdü? | Okulu bırakanlar geri döndü. (G) |
  | Ferrari istifa | Ferrari'de 4 yıl sonra kim ayrıldı? | Ferrari'nin patronu istifa etti. Sebebi? (K) |
  | Market poşeti | Market poşeti yeni yılda ne kadar olacak? | 1 Ocak'ta market poşeti değişiyor. (J, kesin tarih kaynakta olmalı) |
  | Elektrikli otomobil | Elektrikli otomobil sayısı arttı | Elektrikli araçlar yollarda hızla çoğalıyor. (H) |
  | Yelkenci Artun Şenol | Milli yelkenci dünya birincisi oldu | Gençlerde dünya birincisi bir Türk: Artun Şenol. (H) |
  Not: tablodaki "eski" sütun, günlüğe kanca yazılmadığı için kural örneklerinden ve haber.json'lardan yeniden kurulmuştur; "yeni" kancalar yayından önce yukarıdaki testten ve kaynak kontrolünden geçirilir.

**Kişi tanıtma (Atahan'ın kuralı, 15 Aralık 2026: "Warren Buffett kim? Ben unuttum. Bir insandan bahsederken onun en çok neyle tanındığını belirteceksin"):** haberde adı geçen her kişi için `haber.json`'da o habere `"kisi"` alanı yaz: kişinin **en çok neyle tanındığı**, kısa (en fazla 70 karakter), kaynakta ya da güvenilir bir kaynakta yazan bilgiyle (ör. "Berkshire Hathaway'in kurucusu, dünyanın en ünlü yatırımcısı", "Ferrari'nin F1 takım patronu", "Real Madrid'in milli futbolcusu"). Videoda başlığın altında farklı yazı tipi ve renkte görünür. Açıklamada da kişinin adı ilk geçtiği yerde aynı tanıtma yazılır. Emin olmadığın unvanı yazma.

`aciklama.txt`: İlk satır kanca cümlesi ("Açılış", 25 Aralık 2026), ikinci satır bültenin adı ve tarihi ("Öğle bülteni, 24 Aralık", "Akşam bülteni, 24 Aralık" ya da "Gece bülteni, 24 Aralık"). Sonra her haber için 2-3 cümlelik özet: ne oldu, önce nasıldı şimdi ne değişiyor, kim, kaç, ne zaman ve bunun izleyiciye etkisi (videoda yer almayan detaylar burada; sadece kaynakta yazanlar). Sonra `Kaynak: ...` satırında tüm kaynak adları. Sonra en fazla 5 hashtag, en altta tek satırda. "Son dakika", "şok", "flaş", em dash (—), link ve abartılı kelimeler yok.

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
Tek kaynak yeterli listesindeki bir siteden alınan haberde `kaynaklar` listesinde tek kaynak olabilir. `koken`, `hassas_konu`, `siyasi` ve `celiski` alanlarını dürüst doldur. Emin değilsen o haberi çıkar. Yükleme aracı bu raporu kontrol eder ve kurala uymayan bir haber varsa hiç paylaşmaz.

## 5-0. VİDEO BİÇİMİ: 2B (Atahan'ın kuralı, 22 Aralık 2026: "bundan sonra videoları Opus 5.6 kullanarak 2D şeklinde yap")
**5, 5a, 5b ve 5c bölümlerinin yerine bu bölüm uygulanır.** **Model:** 2-4. adımlar (çizim ve üretim) Opus 5.6 ile yapılır; oturum Opus değilse CLAUDE.md "Videolar Opus 5.6 ile 2B yapılır" bölümündeki gibi Agent aracıyla `model: "opus"` yardımcısına yaptır. Görev metninde Pixabay görüntüsü, `haber_video.py` ya da Ritim formatı geçse de 2B geçerlidir. Eski bölümler sadece aşağıdaki yedek durum içindir.
**Görüntülü olay haberiyse (Atahan, 31 Aralık 2026; CLAUDE.md "Sade olay videosu"):** avatar, seslendirme, piyasa şeridi ve ses efekti yok. 2. ve 3. adım yerine `animasyon/2b/sade/BENIOKU.md` uygulanır (`ayar.json`, `animasyon/2b/sade/uret.py`; `video.json` ve `sahne.js` yazılmaz), 4. adımda kapak ve büyük boy kareler açılır. Günlüğe `[2B] [SADE] [OLAY]` yaz.
**Diğer haberler (anlatım gerektiren; süresiz):** video avatarlı bölünmüş ekranla yapılır. Aşağıdaki 2. ve 3. adımda `animasyon/2b/BENIOKU.md` yerine `animasyon/2b/avatar/BENIOKU.md` "Rutin bültende kullanım" bölümü, `animasyon/2b/uret.py` yerine `animasyon/2b/avatar/uret.py` geçer; diğer adımlar aynıdır. Günlüğe `[2B] [AVATAR]` yaz. Avatar aracı iki düzeltmeden sonra çalışmazsa normal 2B yap ve nedenini yaz.
1. `haber.json`, `aciklama.txt`, `rapor.json` ve metin kontrolü 4. adımdaki gibi hazırlanır (`sahne`, `arka_plan`, `vurgu`, `para_haberi` alanları gerekmez; `muzik` `video.json`a yazılır). Ekrandaki kanca `haber.json`'daki `kanca` ile aynı olur.
2. `animasyon/2b/BENIOKU.md`'yi oku ve adımlarını uygula: bülten klasörüne `yonetim.md`, `sahne.js`, `video.json` yaz. Haberde ~4-5 bölüm, toplam 15-16 sn. Para haberinde para ilk kareden çizimde görünür. Kişi adı geçiyorsa alt cümlede kim olduğu yazar.
3. `python3 animasyon/2b/uret.py videolar/otomatik/<klasör> --kare ...` ile karelere bak, düzelt; sonra `python3 animasyon/2b/uret.py videolar/otomatik/<klasör>` ile videoyu üret. `--piyasa-yok` kullanma. Çıktıda `piyasa şeridi YOK` yazarsa 1 dakika sonra bir kez daha üret, yine yoksa öyle paylaş ve günlüğe yaz.
4. `kontrol.jpg` ve `kapak.jpg`'yi Read ile aç: çizim haberi doğru anlatıyor mu, yazılar okunaklı mı, yazım hatası var mı, `sahne.js`'teki her rakam ve isim kaynakta var mı?
5. 2B çizim zaman alır; paylaşım 12:30, 18:00 ya da 21:30'dan en fazla 40 dakika geç olabilir (araç saat geçtiyse beklemeden paylaşır, izin verilen aralık 13:30, 19:00, 22:30'da biter). Bu süre dolmak üzereyse ya da araç iki düzeltmeden sonra hâlâ hata veriyorsa yedek olarak 5, 5a, 5b, 5c bölümleriyle eski biçimi üret ve günlüğe "2B olmadı: <neden>" yaz.
6. Günlük satırına `[2B]` etiketi ekle. `sahne.js`, `video.json` ve `yonetim.md`'yi `animasyon/kutuphane/ozel/<kısa_ad>_2b/` klasörüne kopyala ve `KATALOG.md`'ye satır ekle (8. adımdaki kayıt bunları da alır).

**Olay haberinde önce gerçek görüntü (Atahan, 26 Aralık 2026; CLAUDE.md "Videolu haberde gerçek görüntü"):** olay haberinde 2B çizimden önce olayın doğrulanmış gerçek görüntüsünü ara. Bulursan sade olay biçimiyle yap (`animasyon/2b/sade/`) ve Opus görev metnine bunu yaz. 10 dakikada bulunamaz ya da indirilemezse çizimle devam et, günlüğe "görüntü yok: <neden>" yaz. Bu durumda aşağıdaki "kendi görüntülerini asla kullanma" satırları olay görüntüsü için geçerli değildir; şartlar CLAUDE.md'deki gibidir.

**Görüntü bulma ve indirme (29 Aralık 2026'da denendi; yeni paket kurma):**
1. Arama: WebSearch ("son anda kurtuldu kamerada", "o anlar kamerada", dünya için "caught on camera" ve tarih). Haberin tarihini sayfadan doğrula; arama eski olayları da getirir.
2. Haber sayfasını ver: `python3 araclar/goruntu_indir.py <sayfa>` videoları listeler; `... <sayfa> /tmp/goruntu/kaynak.mp4 [--no N]` indirir ve kare tablosu yazar. Tabloyu Read ile aç (doğru olay, net, ölüm yok; kan ve ağır yara bulanıklaştırılacak). Video depoya konmaz.
3. 29 Aralık'ta çalışan siteler: sabah.com.tr/video, tgrthaber.com, ABD yerel TV siteleri. iha.com.tr 403 verdi; www.aa.com.tr zaman aşımı verdi (aa.com.tr açıldı). Video adresi çıkmazsa aynı olayı başka sitede ara; olmazsa başka olaya geç (o gün henüz `[OLAY]` yoksa aramayı 10 dakikada kesme).
4. Görüntüyü yayınlayan site doğrulama için tek başına yetmeyebilir; kaynak kuralları (3. bölüm) aynen geçer.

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

## 5a. Yönetmen notu (Atahan'ın kuralı, 15 Aralık 2026)
Videoyu üretmeden önce bülten klasörüne `yonetim.md` yaz (şablon: `animasyon/YONETMEN_NOTU.md`): hareket (ease, hazırlık, takip), ışık (tek odak), kamera (yavaş yakınlaşma) ve ses (hangi harekette hangi efekt; kodla yazılan sesler, CLAUDE.md "Ses efektleri") kararları, haber başına birkaç satır. Yeni bir sahne kodlarsan sahnenin `ciz` işlevi bunlara uymalı ve sesi için `SES(sure)` tanımlamalı. Dosya yoksa araç uyarı verir ama durmaz.

## 5b. Video
- **Ritim formatı (Atahan'ın seçimi, 14 Aralık 2026):** `python3 araclar/bulten_ritim.py videolar/otomatik/<klasör>/haber.json` çalıştır. Yazılar müziğin vuruşuna oturarak kelime kelime gelir, ses efektleri (whoosh, vuruş, tık, zil) ve kayma geçişleri vardır; hepsi kodla üretilir, telifsizdir, kredi harcamaz. Bu araç hata verirse yedek olarak `python3 araclar/haber_video.py videolar/otomatik/<klasör>/haber.json` çalıştır ve günlüğe "ritim formatı çalışmadı, eski şablon kullanıldı: <hata>" yaz.
- **Konuyu anlatan animasyon (Atahan'ın isteği, 15 Aralık 2026: "basit aşamalı geçiş şablonundan kurtul, haberi anlatan animasyonlar kullan, üstüne haberi yaz"):** **bu adım zorunludur, atlanmaz** (19:30 bülteni 15 Aralık'ta bu satırdaki "mümkünse" yüzünden animasyonsuz çıktı; Atahan: "çok az da olsa animasyon ekle"). Bültendeki her haber için katalogda uyan sahne varsa `"sahne"` alanını yaz. Uyan sahne yoksa o haber sahnesiz kalabilir (uydurma yok), ama önce yeni sahne kodlamayı dene. Hedef kalite Buffett vasiyeti videosu (Atahan, 15 Aralık: "Bu Warren Buffett'ta yaptığın güzeldi"): belirgin, haberi anlatan animasyon (para yağmuru, sayaç, grafik, simgeler gibi), sadece ince bir süs değil; ama başlık ve cümleyi boğmaz, yazının altındaki alanda oynar. Bir haberin animasyonu sıradan şablon sahneyle anlatılamıyorsa `animasyon/kutuphane/ozel/buffett_vasiyet.py` örnek alınarak habere özel sahne kodlanır. Ritimle zıplayan zoom yok. **Önce `animasyon/kutuphane/KATALOG.md`'yi oku** (başındaki "Haber türüne göre hızlı seçim" listesi ekonomi, afet, spor, teknoloji, ulaşım, eğitim, kültür, enerji ve takvim haberleri için 62 sahneden uyanı gösterir) (Atahan'ın kuralı, 15 Aralık 2026: animasyonlar bir kez üretilip isimlendirilerek saklanır, tekrar gerektiğinde yeniden kullanılır). Haberi okuyunca kafanda canlanan görüntüyü düşün; katalogda ona gerçekten uyan sahne varsa onu kullan. Uyan yoksa animasyonu habere uydurma: katalogdaki "Yeni sahne ekleme" adımlarıyla `animasyon/kutuphane/<ad>.py` olarak yeni sahneyi kodla, önizlemesini kontrol et, kataloğa ekle ve kullan (kodla çizilir, kredi harcanmaz). Yeni sahne de düzgün çıkmazsa o haberi sahnesiz bırak. Haberin ilk 4 vuruşunda fotoğraf görünür, sonra renkli zemin üstünde kodla çizilmiş animasyon oynar ve başlık ile cümle üstünde kalır. Sahneler (`araclar/sahneler.py`): `para` (para, maaş, fiyat, servet), `araba` (F1, otomobil), `ayrilik` (istifa, görevden ayrılık; `"sahne_yazi": "İSTİFA ETTİ"` gibi kaynaktaki olayı söyleyen en fazla 14 karakter), `kurul` (toplantı, komisyon; baloncukta ₺ ve yukarı ok ya da kısa `sahne_yazi`), `ruzgar` (fırtına), `yagmur` (sağanak), `kar`, `grafik` (artış, rekor), `dusus` (azalış), `futbol`, `basketbol`, `ucak` (uçuş, bilet), `telefon` (teknoloji, uygulama), `kupa` (şampiyonluk, ödül). İki sahne sırayla oynayabilir: `"sahne": ["araba", "ayrilik"]`. Sahne haberi yanlış anlatmamalı: sadece kaynakta yazan olayı canlandırır (ör. istifa haberinde "kovuldu" anlatılmaz). Sahne varsa vurgu kutusu gösterilmez, cümle görünür.
- **Vurgu kutusu (isteğe bağlı):** Bir haberde kaynaklarda açıkça geçen kesin bir rakam varsa (skor, derece, yüzde) `haber.json`'da o habere `"vurgu": {"buyuk": "3-1", "kucuk": "Kadıköy"}` ekle (buyuk en fazla 8, kucuk en fazla 24 karakter). Vurgu varsa ekranda cümle yerine bu kutu görünür (sade ekran kuralı); bu yüzden `kucuk` satırı bağlamı vermeli (ör. buyuk "24", kucuk "takım, önceden 20"). Bağlam 24 karaktere sığmıyorsa vurgu koyma, cümleyi kullan. Uydurma ya da tahmini rakam asla yazma; emin değilsen vurgu koyma. Vurgudaki rakam `rapor.json`'daki kaynaklarda geçmeli.
- Video tarzı (Atahan'ın kuralları, 14 Aralık 2026) araçta hazır: her bülten turuncu vurgulu farklı bir renk temasıyla, her seferinde farklı hareketli müzikle, bölümler arası geçiş efektleriyle ve kısa (3 haber ~25 sn, tekli haber 15-16 sn) çıkar; müzik stili ve bölüm süresi yukarıdaki "Para, müzik ve yazı süresi" kuralına göre otomatik seçilir; giriş haber başlığı vermez, kapanış kartı renklidir. Bunları elle değiştirme.
- `kapak.jpg` da oluşur (görsel + üst şerit + ilk başlık). Paylaşım aracı onu kendisi Instagram kapağı olarak gönderir. `kapak.jpg`'yi de Read ile aç ve kontrol et.
- Oluşan `kare-*.png` dosyalarının hepsini Read ile aç ve kontrol et: arka plan konuya uygun ve yazılar okunaklı olmalı, yazılar taşmamış ve üst üste binmemiş olmalı, Türkçe karakterler doğru görünmeli, tarih bugün olmalı, yazım hatası olmamalı. Sorun varsa `haber.json`'u kısaltıp videoyu yeniden üret.
- **Piyasa şeridi (Atahan'ın kuralı, 13 Aralık 2026):** Her bülten videosunun en altında kayan bir şeritte dolar, euro ve gram altın satış fiyatları olur. `haber_video.py` fiyatları video üretildiği anda kendisi çeker; elle fiyat yazma, `--piyasa-yok` kullanma. Karelerde altta kırmızı "PİYASA" etiketi ve yanında fiyatlar görünmeli. Çıktıda "Piyasa fiyatları alınamadı" uyarısı varsa 1 dakika bekleyip videoyu bir kez daha üret; yine alınamazsa şeritsiz paylaş ve günlüğe "piyasa şeridi yok: fiyat alınamadı" yaz. Uydurma ya da eski fiyat asla yazma.

- **Animasyon kontrolü (paylaşmadan önce):** `haber.json`'da en az bir `"sahne"` olduğunu ve `yonetim.md` dosyasının yazıldığını doğrula; videoyu ürettikten sonra çıktıda sahne uyarısı olmamalı ve `kare-*.png` içinde animasyon görünmeli. Hiçbir haberde sahne yoksa nedenini günlüğe yaz ("animasyon yok: katalogda uyan sahne yok"); bu yalnızca gerçekten hiçbir haber katalogdaki sahnelere uymuyorsa ve yeni sahne de kodlanamadıysa kabul edilir.

## 5c. Seslendirme (Atahan'ın isteği ve kararı, 15 Aralık 2026)
Ana ses artık **Google Chirp 3 HD Charon** (24 Aralık 2026; aylık 900 bin karakter sayaçlı, `araclar/google_tts.py`). Araçlar bunu kendisi çağırır; olmazsa Gemini'ye döner. Çıktıda "Google Chirp 3 HD" ya da "Gemini" yazar. Aşağıdaki Gemini notları yedek içindir.
`bulten_ritim.py` Gemini TTS ile **sadece haber.json'daki `kanca`yı** seslendirir (`araclar/seslendirme.py`, ayrı komut gerekmez); amaç videonun açılışında dikkat çekmektir. Haber başlıkları, cümleler ve kapanış okunmaz; kancadan sonra video müzik ve efektlerle sessiz devam eder. Ses **Charon**; değiştirmek için `seslendirme.py` başındaki `SES_ADI` (ya da `TTS_SES` ortam değişkeni; Puck canlı ve şakacı). `GEMINI_API_KEY` bulut ortamında ortam değişkeni olarak durur: asla yazdırma, loglama ya da dosyaya koyma.
- Kanca videonun 0.1. saniyesinde direkt başlar (açılışta logo, flaş ya da giriş sesi yok; Atahan, 16 Aralık 2026), kısa kalır (kanca zaten en fazla 50 karakter); okunacak şekilde yaz: isimler ve rakamlar doğru okunsun, istersen habere değil `haber.json`'a `"kanca"` yeter. `%`, `₺`, `TL` ve `3-1` türü ifadeler otomatik düzeltilir. Süre uzamaz.
- **Gemini limiti dolarsa ya da cevap vermezse (Atahan'ın kararı):** edge-tts, Piper ya da başka bir yedek ses KULLANILMAZ. Araç o bülteni sadece müzik ve efektle yapar ve "Seslendirme yok" yazar; günlüğe "seslendirme yok: <neden>" yaz ve bülteni normal paylaş. Kredi harcayan ses aracı kullanılmaz (Gemini ücretsiz katmandır).
- `--sessiz` bayrağıyla bilerek sessiz video da yapılabilir (rutin akışta kullanma).

## 6. Paylaşım
- `MOD=deneme` ise paylaşma; 7. adıma geç.
- Değilse tek bir kez çalıştır:
  `python3 araclar/ig_yukle.py yukle --hesap sabahabertr --video videolar/otomatik/<klasör>/video.mp4 --aciklama-dosyasi videolar/otomatik/<klasör>/aciklama.txt --otomatik --rapor videolar/otomatik/<klasör>/rapor.json --saat <SAAT> --story`
- `--story` ile Reel paylaşıldıktan hemen sonra aynı video Story olarak da paylaşılır (Atahan'ın isteği). Story paylaşılamazsa araç uyarı yazar; tekrar deneme, günlüğe "story yok" yaz.
- Araç bir kontrolde durursa ya da Instagram hata verirse (ör. `API access blocked`) tekrar deneme, kontrolleri atlatmaya çalışma, dosyaları kontrolden geçsin diye değiştirme; günlüğe nedenini yaz ve **6b'ye (YouTube) geç**: YouTube Instagram'a bağlı değildir.

## 6b. YouTube Shorts (Atahan'ın isteği, 14 Aralık 2026; 16 Aralık 2026'da genişletildi: "bundan sonra insta olmasa bile yt at")
- **27 Aralık 2026 - 2 Ocak 2027 (dahil) deneme: YouTube'a yükleme yapılmaz** (CLAUDE.md "YouTube elle yükleme denemesi"). Komut "YOUTUBE DENEMESİ" yazıp çıkar; günlüğe "youtube yok: elle yükleme denemesi" yaz, tekrar deneme, başka yoldan yükleme, bildirimde YouTube linki arama.
  Deneme sürerken, video üretildiyse (`MOD=deneme` değilse) orijinalini sakla: `d=/mnt/project-files/yt-deneme/orijinal; mkdir -p $d && t=$(TZ=Europe/Istanbul date +%F-%H%M) && cp videolar/otomatik/<klasör>/video.mp4 $d/$t.mp4 && cp videolar/otomatik/<klasör>/aciklama.txt $d/$t.txt`. Klasör erişilemezse atla, bülten durmaz.
- **Instagram'a bağlı değildir.** 6. adımın sonucu ne olursa olsun (Reel paylaşıldı, `API access blocked` gibi bir hata verdi, ya da Instagram anahtar kontrolü başarısız oldu) video üretildiyse hemen ardından YouTube'a Shorts olarak bir kez yükle:
  `python3 araclar/yt_yukle.py yukle --video videolar/otomatik/<klasör>/video.mp4 --aciklama-dosyasi videolar/otomatik/<klasör>/aciklama.txt --haber videolar/otomatik/<klasör>/haber.json --otomatik`
- **Instagram kontrolü hata verirse bülten durmaz** (Atahan'ın kararı, 16 Aralık 2026): haber seçimi, doğrulama, metin kontrolü, video üretimi aynen yapılır; Instagram adımı (6) atlanır, günlüğe "paylaşılmadı: <Instagram hatası>" yazılır ve 6b'ye geçilir. Instagram düzelince ikisi birden kendiliğinden çalışır (6 sonra 6b).
- Araç kendisi de kontrol eder: `instagram/otomatik.txt` ACIK olmalı, bu bülten zaten yüklenmemiş olmalı (Instagram Reel'i varsa ondan sonra yükleme yok; Reel yoksa son YouTube yüklemesinden en az 2 saat geçmiş), bugün 3 yükleme yapılmamış olmalı, açıklamada `Kaynak` satırı ve yasak ifade olmamalı. Başlık `kanca | bülten adı` olur, açıklama `aciklama.txt`'nin aynısıdır.
- Çıktıda "YOUTUBE AYARLI DEĞİL" yazarsa günlüğe "youtube yok: ayarlı değil" yaz ve devam et. Başka bir hata olursa tekrar deneme, günlüğe "youtube yok: <hata>" yaz. YouTube'un başarısız olması Instagram paylaşımını geri almaz.
- Yükleme sonrası proje sohbetine linkli kısa bildirim at (notify açık): Instagram Reel/Story ve YouTube Shorts linkleri.
- `MOD=deneme` ise YouTube'a da yükleme.

## 6c. TikTok, Buffer üzerinden (Atahan'ın kararı, 22 Aralık 2026)
- **Instagram ve YouTube'a bağlı değildir.** Video üretildiyse 6b'nin hemen ardından bir kez TikTok'a yayınla:
  `python3 araclar/buffer_yukle.py yukle --video videolar/otomatik/<klasör>/video.mp4 --aciklama-dosyasi videolar/otomatik/<klasör>/aciklama.txt --otomatik`
- Araç kendisi kontrol eder: `instagram/otomatik.txt` ACIK, son TikTok yüklemesinden en az 2 saat, günde en fazla 3, açıklamada `Kaynak` satırı ve yasak ifade yok. Video doğrudan yayınlanır, telefondan onay gerekmez.
- Çıktıda "BUFFER AYARLI DEĞİL" ya da "TIKTOK BÜLTENDE KAPALI" yazarsa günlüğe "tiktok yok: <neden>" yaz ve devam et. `instagram/tiktok.txt` dosyasını sadece Atahan'ın isteğiyle değiştir. Başka bir hata olursa tekrar deneme, günlüğe "tiktok yok: <hata>" yaz. TikTok'un başarısız olması Instagram ve YouTube'u geri almaz.
- Anahtar bulut ortam değişkeninden okunur: `BUFFER_API_KEY`. Asla yazdırma.
- Yükleme sonrası proje sohbetine kısa bildirim at (notify açık): TikTok'a gönderildi, yayın durumu.
- `MOD=deneme` ise TikTok'a da yükleme.

## 7. Günlük
`instagram/otomatik-gunluk.md` dosyasının sonuna ekle:
`- <tarih saat> | <TUR> | <MOD> | <paylaşıldı: medya id / paylaşılmadı: neden (Instagram hatası dahil)> | <youtube: video id / youtube yok: neden> | <tiktok: publish id / tiktok yok: neden> | <haber başlıkları> `

Kesin yasaklar: `.env.local` dosyasını okuma, `instagram/otomatik.txt` dosyasını değiştirme, `araclar/` içindeki dosyaları değiştirme, @sabahabertr ve SabaHaber YouTube kanalı dışında hesap kullanma, her platforma birden fazla paylaşım yapma.

## 8. Kaydet (bulut)
Her çalışmanın sonunda, paylaşım olsun olmasın, sadece günlük dosyalarını depoya kaydet:
`git add instagram/log.md instagram/otomatik-gunluk.md instagram/rapor/video-defteri.jsonl animasyon/kutuphane && git commit -m "<tarih> <TUR> bülteni: <sonuç>" && git push origin main`
Videoları ve diğer dosyaları depoya ekleme; yeni eklenen kütüphane sahneleri (`animasyon/kutuphane/`) kaydedilir ki bir dahaki bültende de kullanılsın. Push reddedilirse `git pull --rebase origin main` yapıp bir kez daha dene.
