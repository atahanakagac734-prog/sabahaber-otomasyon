# Reel stüdyosu kuralları

Bu klasör Atahan'ın Instagram içerik stüdyosu. Claude Code her oturumun başında bu dosyayı okur.

## EN ÜST ÖNCELİK: kanca ve açık kalan merak (Atahan, 26 Aralık 2026; bütün videolar, elle haberler dahil)
Atahan: "EN ÖNEMLİ ŞEY HOOK VE ONU VİDEO BOYUNCA AÇIK TUTABİLMEK". Bir videoda en önce bu gözetilir; aşağıdaki sıralama, kanca ve biçim kurallarıyla çelişirse bu bölüm kazanır (doğruluk, yasak konu, onay ve hesap kuralları aynen geçer).
- Güçlü bir kanca ilk saniyede bir soru açar ("sonra ne oldu?", "nasıl?", "kim?", "bana etkisi ne?").
- O soru video boyunca açık kalır: her cümle merakı büyütür ya da bir adım ilerletir, cevabı erken vermez. Cevap sonlara doğru gelir.
- Paylaşmadan önce her cümle için sorulur: "Bunu duyan hâlâ izlemek için bir sebep görüyor mu?" Hayırsa sıra değiştirilir.
- Cevap videoda mutlaka verilir; yanıltma yok.
- İşe yarayan bilgi haberinde bilginin kendisi başta verilir ("Bilgi sırası"), ama merak yine açık tutulur: nasıl, ne kadar, kimleri kapsıyor, son tarih ne gibi sorular sırayla cevaplanır.

## Hook taktiği: foreshadowing (Atahan, 28 Aralık 2026: "bu taktiği kaydet kullan", "foreshadowing olarak kaydet, bu bir hook"; gerçek görüntülü olay haberleri, bültenler ve elle haberler)
- Video, olayın en çarpıcı anının yaklaşık 1 saniyesiyle açılır (ör. arabanın adama çarptığı an). Bu 1 saniyede hiçbir şey söylenmez.
- Sonra görüntü **baştan** oynar ve anlatım başlar. İzleyici ne olacağını görmüştür, nasıl olduğunu anlamak için izler.
- Açılışta sadece o an gösterilir, sonucu gösterilmez ("Olay haberinde sonuç sonda" aynen geçer).
- "Açılış" bölümündeki "ses doğrudan kanca ile başlar" kuralı bu taktikte 1 saniye sonra geçerlidir. Ölüm ve bulanıklaştırma kuralı ("Şiddet, kaza ve yaralanma") aynen geçer.

## Kısa ve herkesin izleyebileceği video (Atahan, 27 Aralık 2026; bütün videolar, elle haberler dahil)
Atahan: "daha kısa olsun ki herkes ama herkes, Türkçe bilen herkes sonuna kadar izleyebilsin" (öncesinde: "video çok gereksiz uzayabiliyor"). Süreyle ilgili bütün eski kurallarla ("~20 sn ortalama" dahil) çelişirse bu bölüm kazanır.
- Hedef süre **15-16 sn**, en fazla 18 sn. Kısa çıkan video uzatılmaz; süre doldurmak için cümle, slayt ya da sahne eklenmez.
- Sadece merakı ilerleten bilgi kalır: kanca, olay, cevap, yorum sorusu, kapanış. Sorulmayan ayrıntı (görevli sayısı gibi) videoya girmez, açıklamaya yazılır. Listeler sayılmaz ("Jandarma, AFAD, itfaiye..." yerine "Ekipler koşup geldi").
- Avatarlı videoda en fazla 6 kısa cümle, toplam 30-40 kelime; her cümlede tek bilgi.
- Dil herkesin ilk duyuşta anlayacağı günlük Türkçe: kısa cümle, tanıdık kelime; kısaltma, jargon ve resmi dil yok.
- Kapanış en fazla 1 sn: "Takip et." denir, arkasından bekleme olmaz.
- Kanca, açık kalan merak, sondaki yorum sorusu, doğruluk ve kaynak kuralları aynen geçer.
- **Arkadaşa gönderilecek video (Atahan, 27 Aralık 2026: "paylaşmak artı"; aynı akşam, 3D KAAN videosunun paylaşımı %0 kalınca: "zaten öyle yapman gerekmiyor muydu"):** her video ve her elle haber için zorunlu, atlanmaz:
  1. Video yapılmadan önce tek cümle yazılır: **"Bunu kim, kime, neden gönderir?"** (ör. "Uçak meraklısı biri arkadaşına, ilk uçuşu görsün diye"). Somut bir kişi ve neden yoksa haber ya da açı değiştirilir. "Herkes" cevap değildir.
  2. Videonun sonunda o kişiyi akla getiren bir cümle **söylenir**: ya yorum sorusu o kişiyi anar ("Arkadaşın binebilir miydi?") ya da kısa bir çağrı ("Bunu uçak meraklısı arkadaşına gönder."). Art arda iki videoda aynı kalıp kullanılmaz; "arkadaşını etiketle" yasak. Süre sınırı (en fazla 18 sn) aşılmaz; gerekirse başka cümle kısaltılır.
  3. `haber.json` (elle haberde `post.json`; yoksa video klasörüne aynı iki alanla `haber.json`) içine `"gonderme"` (1. maddedeki cümle) ve `"gonderme_cumlesi"` (söylenen cümle) yazılır. `metin_kontrol.py --haber/--post` bunlar yoksa ya da cümle `video.json`'da geçmiyorsa `HATA` verir; geçmeden paylaşılmaz.
  4. Haber seçerken eşit adaylardan gönderilecek olan seçilir; anlatım o "buna bak" anını öne çıkarır. Yanıltma ve abartı yok, yasak konular aynen.

## Onay kuralları
- Benim bu sohbetteki açık "evet"im olmadan Instagram'da hiçbir şey paylaşma, zamanlama, onaylama, silme veya yanıtlama.
  - Tek istisna: Atahan'ın isteğiyle kurulan otomatik haber paylaşımı (aşağıda "Otomatik haber paylaşımı"). O akışta onay sorulmaz, ama oradaki kontrollerin hepsi geçmeden paylaşım yapılmaz.
  - Elle haber (Atahan, 29 Aralık 2026: "elle haberde at veya atma diom zaten"): Atahan o haber için ne derse o yapılır. Bir şey demediyse sormadan paylaşılır. Yeni deneme kuralı ("Önce göster, sonra paylaş") aynen geçer.
- ElevenLabs gibi ücretli servislerde kredi harcamadan önce karakter sayısını ve harcanacak krediyi göster, onay bekle.
- Vercel'e veya başka bir yere deploy etmeden önce sor.
- Yeni bir paket veya program kurmadan önce sor.
- PR birleştirme (Atahan, 22 Aralık 2026, karar kartında "Bundan sonra hep sormadan birleştir"): Claude'un bu depoda kendi açtığı PR'lar, çakışma ve hata yoksa Atahan'a sorulmadan birleştirilir. Başkasının PR'ı birleştirilmez. Bu izin yukarıdaki diğer onay kurallarını değiştirmez.

## Gizli bilgiler
- Token ve şifreler sadece `.env.local` dosyasında (ve `.gitignore`'da) ve Vercel ortam değişkenlerinde durur.
- Onları asla ekrana yazdırma, koda veya başka bir dosyaya kopyalama, sohbete yapıştırma.

## Dosya yolları (önemli)
- ig-* skill'leri sadece laptoptaki `reel-studio/.claude/skills/ig-*` klasöründe kurulu; bu depoda ve buluttaki zamanlanmış görevde yoklar. Skill'lerin araçları İngilizce'ye göre yazılmış ve Türkçe metni bozuyor (ör. `humanize.py` "15. haftasında" kelimesini "15. Haftasında" yapıyor, `hookscore.py` her Türkçe kancaya 30/100 veriyor). Bu yüzden paylaşım akışlarında doğrudan çağrılmazlar.
- Skill'lerin Türkçe'de doğru çalışan kuralları `araclar/metin_kontrol.py` içinde (14 Aralık 2026):
  - ig-human: görünmez karakter, em dash, kıvrık tırnak temizliği (kelimelere dokunmaz) ve abartılı ifade listesi.
  - ig-caption: ilk satır 125 karakterde tam görünür, en fazla 5 hashtag en altta, açıklamada link yok, `Kaynak:` satırı var.
  - ig-reel: ekran yazıları kısa (kanca en fazla 50 karakter, bülten başlığı 60, elle haber başlığı 40).
  - ig-story: Story'nin yazı güvenli alanı (y 250-1600); aşağıdaki "y 250-1500" kuralı bunun içinde kaldığı için ek iş gerekmiyor. Skill'in anket/soru kutusu önerileri API ile atılamadığı için kullanılmıyor.
- Hem rutin bültende hem elle haberde, paylaşımdan önce `metin_kontrol.py` çalışır; `HATA` verirse paylaşılmaz.
- ig-audit, ig-plan, ig-profile, ig-viral, ig-carousel, ig-repurpose, ig-comment, ig-reply, ig-dm paylaşım akışlarına bağlı değil. Atahan isterse sohbette (laptopta) elle kullanılır; yorum/DM skill'leri "Hesap güvenliği" kurallarına ve onay kuralına tabidir.
- Skill'ler `~/.claude/instagram/` yolundan bahsediyor. Bu projede o yolun yerine her zaman `./instagram/` klasörünü kullan:
  - ses profili: `./instagram/voice.md`
  - viral örnekler: `./instagram/swipe.md`
  - paylaşım kaydı: `./instagram/log.md`
  - haftalık plan: `./instagram/plan.md`
- Laptop Windows'ta `py ...`, bulutta `python3 ...` kullan.

## Görsel üretimi (Atahan'ın kuralı, 14 Aralık 2026)
- Görsel ve videolar her zaman kodla (Python, Pillow, numpy, ffmpeg) üretilir. Higgsfield gibi kredi harcayan görsel/video/ses üretim araçları ASLA kullanılmaz; bağlı olsalar bile çağrılmaz.
- Gerçek fotoğraf sadece `araclar/foto_bul.py` ile, telif riski olmayan ücretsiz kaynaklardan alınır:
  - Kişi fotoğrafı: Wikimedia Commons (sadece CC0, kamu malı, CC BY, CC BY-SA; NC/ND yok). İsim dosya adında geçmeli; TV, ajans ve ekran görüntüleri elenir.
  - Konu fotoğrafı: Pixabay, Pexels (PEXELS_API_KEY varsa), Openverse.
  - Atıf isteyen fotoğrafta araç bir `ATIF:` satırı verir; bu satır açıklamaya (ve görselin üstüne) aynen yazılır.
  - Fotoğraf bulunamazsa kodla çizilen tasarım kart kullanılır; haber sitelerinden, Google Görseller'den veya sosyal medyadan fotoğraf alınmaz.

## İçerik kuralları
- İçerik dili Türkçe. Senaryo, açıklama ve yorumları Türkçe yaz, `voice.md`'deki tona uy.
- Yazmadan önce `./instagram/voice.md` dosyasını oku. Boşsa önce onu benimle birlikte doldur.
- Em dash (—) ve abartılı kelimeler kullanma: "inanılmaz", "çığır açan", "hayatını değiştirecek", "kimse sana söylemiyor ama", "kaydır geç" gibi klişelerden kaçın.
- Uydurma rakam, müşteri veya sonuç yazma. Bilmediğin bir sayı gerekiyorsa `{{senin rakamın}}` bırak.
- Senaryoda bir bilgi iddia ediyorsan kaynağını altına yaz.
- Hashtag en fazla 5.
- 1080 x 1920 karede yazıları x 60-1020 ve y 250-1500 arasında tut.
- Her reel kendi görünümü ve kendi açılışıyla olsun. Eski bir videoyu yeniden kodlayıp yeni diye sunma.

## Videolar Opus 5.6 ile 2B yapılır (Atahan'ın kuralı, 22 Aralık 2026)
- Atahan, Starship 2B videosunu beğendikten sonra: "Güzel, bundan sonra videoları Opus 5.6 kullanarak 2D şeklinde yap." Rutin bültenler ve elle haberler dahil **bütün videolar** için geçerlidir ve aşağıdaki eski görünüm kurallarıyla çelişirse bu bölüm kazanır.
- Model (Atahan, 22 Aralık 2026: "sonnet 5,6 varsayılan yaptım sen videoları opsla yap", "elle haberde opus"): varsayılan model Sonnet 5.6, ama **bütün videolar (bültenler ve elle haberler) Opus 5.6 ile yapılır**. Artık Opus için ayrıca sorulmaz.
  - Oturum Opus değilse (zamanlanmış görevler projenin varsayılan modeliyle başlar) videonun yaratıcı işi (`yonetim.md`, `sahne.js`, `video.json`, kare kontrolü ve video üretimi) Agent aracıyla `model: "opus"` seçilen tek bir yardımcıya yaptırılır; Atahan'ın bu kuralı o yardımcı için istektir. Yardımcıya haber metni, kaynaklar, klasör yolu ve `animasyon/2b/BENIOKU.md` verilir, ön planda beklenir, paylaşım ve kontroller ana oturumda kalır.
  - Opus yardımcısı açılamazsa video eldeki modelle 2B yapılır ve günlüğe "Opus kullanılamadı: <neden>" yazılır.
- Biçim: haberi anlatan, kodla çizilmiş düz renkli 2B animasyon. Çatı ve adımlar: `animasyon/2b/BENIOKU.md`, araç: `python3 animasyon/2b/uret.py <klasör>`, örnek: `animasyon/kutuphane/ozel/starship_2b/`.
- Bu biçimde **geçerli olmayan** eski kurallar: stok fotoğraf/video arka planı (para haberindeki "arka plan hep stok fotoğraf" dahil), `haber.json`'daki `sahne`, `arka_plan`, `vurgu` alanları ve `bulten_ritim.py` şablonu. Para haberi ilk kareden yine belli olur, ama çizimle.
- **Aynen geçerli olanlar:** haber seçimi, doğrulama, siyaset ve yasak konular, kanca kuralları, kişi tanıtma, en fazla 6 parça, güvenli alan, 15-16 sn süre, piyasa şeridi (bültende), ses efektleri, krediye dokunmama, metin kontrolü, paylaşım ve onay kuralları.
- Ses: Charon kancayı ve başlıkları okur, alt cümleler okunmaz (Atahan'ın 20 Aralık notu ve beğendiği 2B video böyle). Gemini cevap vermezse yedek ses yok, video müzik ve efektle çıkar.
- 2B araç hata verir ve düzeltilemezse bülten durmaz: o sefer `bulten_ritim.py` ile eski biçimde yapılır, nedeni günlüğe yazılır.

## Avatarlı bülten (Atahan'ın isteği; 31 Aralık 2026'ya kadar, o gün dahil)
- Atahan, 24 Aralık 2026: "Bugünkü videoları da böyle avatarlı yap ama avatara özen göster. Gerçekten güzel olsun. Bakalım nasıl olacak." Aynı akşam, bir hafta daha sürsün mü sorusuna: "Avatar'a devam edelim".
- **24-31 Aralık 2026 arasındaki bütün rutin bültenler (12:30, 18:00, 21:30)** bölünmüş ekranla yapılır: üstte haberi anlatan 2B çizim, altta konuşan avatar. Araç `python3 animasyon/2b/avatar/uret.py <klasör>`, adımlar `animasyon/2b/avatar/BENIOKU.md` "Rutin bültende kullanım". Bu tarihlerde `animasyon/2b/uret.py`'nin yerine geçer; model yine Opus 5.6.
- Bu biçimde cümlelerin tamamı seslendirilir ("sadece kanca/başlık okunur" kuralı uygulanmaz) ve konuşulan cümle altyazı olarak görünür. Haber seçimi, doğrulama, metin kontrolü, piyasa şeridi, saatler, paylaşım ve onay kuralları aynen geçer.
- Günlükte `[AVATAR]` etiketi (`[2B]` ile birlikte). Avatar aracı çalışmazsa bülten durmaz, normal 2B yapılır ve nedeni günlüğe yazılır.
- 1 Ocak 2027'den itibaren bu bölüm uygulanmaz, bültenler normal 2B'ye döner; Atahan devam isterse tarih güncellenir.

## Avatarın 3D stüdyosu (Atahan, 27 Aralık 2026: "bundan sonra böle"; avatarlı bütün videolar, elle haberler dahil)
- Avatarlı videolarda spiker, 3D çizilmiş stüdyoda oturur: `animasyon/2b/avatar/uret.py` bunu kendiliğinden yapar (`studyo3d.js`, `studyo3d-aksam.jpg`, `studyo3d-gece.jpg`), ek ayar gerekmez.
- Spikerin çizimi eski düz 2B halidir; üstüne sadece stüdyo ışığı, yumuşak gölge ve masadaki yansıma gelir. Yüze, saça, sakala, cekete ayrıntı ya da gerçekçi doku eklenmez, 3D insan yapılmaz (Atahan 3D adama "çok kötü", ayrıntılı yüze "çok yanlış hissettiriyor" dedi).

## Atahan'ın istediği bülten konusu (25 Aralık 2026 gece; SADECE o bülten)
- 25 Aralık 2026'nın 21:30 bültenini Atahan'ın isteğiyle sohbetteki iş parçacığı hazırlar ve 21:30'da kendisi paylaşır (`instagram/istek/2026-12-25-gece.md`). **Zamanlanmış 21:30 görevi bu akşam HİÇBİR ŞEY paylaşmaz:** video üretmez, Instagram, Story, YouTube, TikTok'a yükleme yapmaz; günlüğe "gece: video sohbette hazırlanıyor, görev paylaşmadı" yazıp çıkar. Başka bülten ve tarihte bu bölüm yok sayılır.

## Videolu haberde gerçek görüntü (Atahan'ın izni, 25 Aralık 2026)
- Atahan, kardan adam videosundan sonra: "bundan sonra videolu haber olursa video kullanabilirsin bu şekilde". Haberin kendisi bir videoysa gerçek görüntü kullanılabilir. "Başkasının görüntüsü kullanılmaz", "stok fotoğraf/video yok" ve "çizim olur" kurallarıyla çelişirse bu bölüm kazanır.
- Biçim o videodaki gibidir: üstte gerçek görüntü, altta avatar. Örnek ve araç: `animasyon/kutuphane/ozel/kardan_adam_goruntu/` (`hazirla.py` görüntünün karelerini sahneye gömer).
- Görüntü olduğu gibi yeniden yüklenmez: kendi anlatımımız, seslendirmemiz ve kurgumuzla kullanılır, orijinal sesi alınmaz. Ekranda "Görüntü: ..." yazar, açıklamada kimin paylaşımından alındığı belirtilir.
- Kaynak video depoya konmaz. Doğrulama, yasak konu, onay ve hesap kuralları aynen geçer; yeri ya da tarihi kesin olmayan bilgi kesinmiş gibi söylenmez.

## Olay haberinde önce gerçek görüntü ara (Atahan, 26 Aralık 2026; bütün videolar)
Atahan: "Bundan sonra olaya ya da yaşanan bir şeye dair haberlerde video bulabilirsem video kullan." (Okunuşu: video bulunabiliyorsa kullan.)
- Bir olayı anlatan haberde (kaza olmayan bir kurtarma, hava olayı, gösteri, deneme, spor dışı bir an gibi) çizime geçmeden önce olayın gerçek görüntüsü aranır. Bulunursa yukarıdaki "Videolu haberde gerçek görüntü" düzeniyle yapılır (üstte görüntü, altta avatar; kardan adam örneği). Bulunamazsa ya da indirilemezse bugünkü gibi çizimle yapılır, bülten bunun için gecikmez ya da atlanmaz; günlüğe "görüntü yok: <neden>" yazılır.
- Görüntünün bu olaya ait olduğu haberin kaynağıyla doğrulanır (yer, tarih, olay). Emin olunmayan görüntü kullanılmaz.
- O bölümdeki şartlar aynen geçer: orijinal ses alınmaz, ekranda "Görüntü: ..." yazar, açıklamada kimden alındığı belirtilir, video depoya konmaz. Ölüm olan olayın görüntüsü ve çocuk görüntüsü kullanılmaz; şiddet ve yaralanmada bulanık sansür kullanılır ("Şiddet, kaza ve yaralanma"). Maç, TV programı, dizi ve film görüntüsü kullanılmaz.
- Yeni program ya da paket kurulacaksa önce sorulur.

## Her olay haberi videoyla, gerekirse sadece bulanık sansür (Atahan, 27 Aralık 2026 akşamı; bütün videolar)
Fatih'te denize düşen bebek haberinde Atahan: "abi videoyu kullan", "SAKIN BUNDAN SONRA BENİM SÖZÜNDEN ÇIKMA HER OLAY HABERİNİ VİDEO İLE YAP", "GEREKİRSE BULANIK SANSÜR KULLAN SADECEE". Bu bölüm, görüntüyle ilgili eski kurallarla çelişirse kazanır.
- Olay haberi gerçek görüntüyle yapılır; görüntü bulunabiliyorsa çizime geçilmez.
- Elle haberde olayın gerçek görüntüsü bulunamazsa (Atahan, 29 Aralık 2026) sormadan çizimle yapılıp paylaşılır ve görüntünün bulunamadığı ona söylenir. Atahan "atma" ya da "önce göster" dediyse onunki geçerli. Bültende başka habere geçme kuralı aynen kalır.
- Hassas bir şey görünüyorsa (çocuk, tanınabilir yüz, yara) görüntü bırakılıp çizime dönülmez, o yer bulanıklaştırılır. Kan ve ağır yara da bulanıklaştırılır; ölüm varsa görüntü hiç gösterilmez ("Şiddet, kaza ve yaralanma"). Çocuk hiçbir karede tanınmaz, adı yazılmaz.
- Doğrulama, "Görüntü: ..." yazısı ve onay kuralları aynen geçer.

## Müzik: habere uygun, lisanslı gerçek müzik (Atahan, 27 Aralık 2026; bütün videolar, bültenler ve elle haberler)
Atahan kodla üretilen müziğe "kötü müzik" dedi, hazır lisanslı müzikle yapılan sürümü paylaştırdı: "bundan sonra videolara uygun müzikler seç". Müzikle ilgili eski kurallarla ("sakin müzik", kodla üretim, kısma oranları) çelişirse bu bölüm kazanır.
- Kütüphane `araclar/muzik/` (`katalog.json`), liste: `python3 araclar/muzik_kutuphane.py`. Her videoda `"muzik"` alanına (2B/avatar: `video.json`; ritim: `haber.json`) haberin havası yazılır: `gerilim` (kurtarma, tehlikeli olay), `huzun` (üzücü, ciddi), `merak` (büyük rakam, şaşırtıcı), `bilgi` (işe yarar, günlük hayat), `neseli` (hafif, eğlenceli), `enerji` (spor, başarı). Belirli bir parça için klibin kısa adı yazılabilir. Eski adlar (`nabiz`, `pad`, `piyano`, `ritimli`) da çalışır. O havada klip yoksa araç kodlu müziğe düşer.
- Aynı havada birden çok klip varsa son videodakinden farklısı seçilir.
- Atıf zorunlu: araç çıktı klasörüne `muzik-atif.txt` yazar ve "AÇIKLAMAYA EKLE" der; o satır açıklamada `Kaynak:` satırının altına aynen eklenir. `metin_kontrol.py` yoksa `HATA` verir (video üretildikten sonra yeniden çalıştır).
- Yeni parça sadece ticari kullanıma ve değişikliğe açık lisansla (CC0, CC BY) ve indirmeden önce Atahan'a sorularak eklenir: `araclar/muzik/ekle.py`. Popüler şarkı, dizi/film müziği kullanılmaz.

## Ses efektleri: kodla yazılanlar (Atahan, 29 Aralık 2026; bütün videolar, bültenler ve elle haberler)
Atahan: "bu stok sesleri bırak birtek gerilimlerde yıkılan binada kullandığın sesi kullan", "efektleri bırak", "kendin yazdığın efektleri kullanmaya devam et". 28 Aralık'taki "Gerçek ses efektleri" kuralının yerine geçer.
- Hazır (stok) ses kayıtları kullanılmaz; efektler kodla sentezlenen seslerdir (`araclar/sahne_sesleri.py`). Araç bunu kendisi uygular (`efekt_kutuphane.ACIK`).
- Tek istisna: gerilim anlarında (bir şeyin yıkılması, çökmesi gibi) Esenyurt'ta yıkılan bina videosundaki `yikilma` ve `kaya_dusmesi`. Başka amaçla (ör. kar yağışı) kullanılmaz.
- Yaralanma ya da ölüm içeren haberde yıkılma sesi kullanılmaz; gerçek görüntünün üstüne o olayda duyulmuş sanılacak insan sesi konmaz.
- Müzik kuralı değişmedi (lisanslı hazır müzik).

## Şiddet, kaza ve yaralanma: bulanık sansür; ölüm varsa görüntü yok (Atahan, 29 Aralık 2026; bütün videolar)
Atahan: "blur kullan sadece", "ama ölüm varsa gösterme". Şiddet ve yaralanmayla ilgili eski kurallarla çelişirse bu bölüm kazanır.
- Ölüm olmayan şiddet, kaza ve yaralanma olayları haber olabilir ve gerçek görüntüsü kullanılır. Kare atılmaz; kan ve ağır yara seçilemeyecek kadar güçlü bulanıklaştırılır, baştaki 1 saniyelik kanca ve kapak dahil. Ses efekti ve diğer görüntü kuralları aynen geçer.
- Yara, kan ve çocukların yüzü her videoda her zaman bulanıktır, kapak ve açılış kancası dahil (Atahan: "yara çocuk yüzü falan blur").
- Birinin öldüğü olayın görüntüsü hiç gösterilmez, bulanık da olsa (ölüm anı ve ceset dahil). Rutin bülten böyle bir olay yerine başka haber seçer.
- Bu olaylar yalnız şiddet, kaza ya da yaralanma içerdiği için `rapor.json`'da `hassas_konu` true sayılmaz.
- Terör, savaş, siyaset, soruşturma/dava/gözaltı ve çocuk kuralları değişmedi.

## Olay videosu seçme ölçütü (Atahan'ın geri bildirimi, 27 Aralık 2026; bütün videolar)
Yayla köpeği videosundan sonra Atahan: "ben hayatımda bu kadar ilgi çekmeyen ve kötü bir video görmedim". O videoda çarpıcı bir an yoktu, görüntü bulanık ve karanlıktı. Gerçek görüntülü bir olay ancak üçü de sağlanıyorsa seçilir:
1. **Ses kapalıyken durdurur:** ne olduğu görüntüden anlaşılır ve insan sonunu görmek ister.
2. **İlk saniyede çarpıcı an var:** açılışa konacak hareketli, şaşırtıcı bir kare. Durağan kare, boş kar ya da yol gibi görüntüyle açılmaz, videonun hiçbir yerinde "hiçbir şey görünmeyen" bölüm olmaz.
3. **Görüntü net:** telefonda konu tek bakışta seçilir; bulanık güvenlik kamerası ve karanlık çekim elenir (halka ya da yazıyla kurtarılmaya çalışılmaz).
Biri sağlanmıyorsa o olay seçilmez: rutin bültende başka habere geçilir (çizim), elle verilen olayda zayıf görüntü kullanılmaz, çizimle yapılıp paylaşılır ve uygun görüntü olmadığı Atahan'a yazılır (Atahan'dan uygun olay aramamız istendiyse zayıf olay seçilmez, olmadığı yazılır). Görüntü seçmeden önce kareleri büyük boyda açıp bakılır.

## Kişi tanıtma (Atahan'ın kuralı, 15 Aralık 2026; rutin bülten ve elle haber)
- Bir haberde bir kişiden bahsedildiğinde, adının altında farklı yazı tipi ve renkte o kişinin en çok neyle tanındığı yazılır (ör. "Warren Buffett" altında "Berkshire Hathaway'in kurucusu, dünyanın en ünlü yatırımcısı"). İzleyici kişiyi tanımıyor olabilir; "Bu adam kim?" diye kaydırıp geçmesin.
- Rutin bültende `haber.json`'daki `"kisi"` alanı (en fazla 70 karakter), elle haberde görselin/videonun başlık altı satırı. Açıklamada da kişinin adı ilk geçtiği yerde aynı tanıtma yazılır.
- Tanıtma sadece doğrulanmış bilgidir (kaynakta ya da güvenilir bir kaynakta yazan unvan, görev, başarı). Emin olunmayan unvan yazılmaz.

## Animasyon yönetimi (Atahan'ın kuralı, 15 Aralık 2026)
Bir İngilizce animasyon dersindeki ilkeler kalıcı kural oldu. Hepsi kodla uygulanır; videoda tanıtılan "Creago" bir reklamdır, kullanılmaz.
- Hareket: hiçbir şey sabit hızda gitmez; ease-in/ease-out kullanılır. Zıplama ya da fırlamadan önce hafif geri çekilme (anticipation), gövde durduktan sonra parçalar (kol, tabela, file, anten) biraz daha hareket eder (follow-through). Yardımcılar: `araclar/hareket.py`.
- Işık: ekranda gözün gideceği tek bir en parlak odak noktası olur; her yer eşit aydınlatılmaz (vinyet, odağın arkasında ışık havuzu, kontrast). `sahneler.py` bunu her sahneye otomatik uygular.
- Ses: her önemli harekete uygun, telifsiz (kodla sentezlenen) ses efekti eklenir: `araclar/sahne_sesleri.py`. Sahnelerin ses olayları `sahneler.ses_olaylari` ile bültene karışır.
- Yönetmen notu: her videoda kodlamadan önce hareket, ışık, kamera ve ses kararları yazılır (`yonetim.md`, şablon `animasyon/YONETMEN_NOTU.md`). Bülten aracı dosya yoksa uyarı verir.
- Kamera yavaş ve yumuşak yakınlaşır; müziğin vuruşuna göre zıplamaz (yukarıdaki kural).

## Seslendirme (Atahan'ın isteği, 15 Aralık 2026; rutin bülten)
- **Açılış cümlesi ayrı sesle (Atahan, 29 Aralık 2026: "en iyisi 3. olmuş girişleri bunla devam et"; bütün videolar, bültenler ve elle haberler).** İlk cümle `gemini-3.1-flash-tts-preview`, Charon, coşkulu spiker yönergesi (`YONERGE`) ve `HIZ_TABAN` ile okunur; kalan cümleler aşağıdaki gibi Chirp ile sürer. Araç bunu kendisi yapar. Günlük ücretsiz sınır dolarsa giriş Chirp ile okunur, araç `UYARI` yazar ve bu, paylaşım mesajında Atahan'a söylenir. Ücretli Gemini kullanımı onaysız açılmaz.
- **Ana ses Google Cloud Chirp 3 HD, Charon (Atahan, 24 Aralık 2026: "charondan devam", "limit yap").** `seslendirme.parcalari_uret` önce bunu dener (`araclar/google_tts.py`, anahtar `GOOGLE_TTS_API_KEY`, asla yazdırma); anahtar yoksa, hata olursa ya da sınır dolarsa videonun tamamı eskisi gibi Gemini ile üretilir. Aşağıdaki "Gemini" anlatımı artık yedek içindir; neyin okunacağı, hız ve "edge-tts/Piper yok" kuralları aynen geçer.
- **Aylık sınır 900.000 karakter** (ücretsiz katman 1.000.000). Sayaç Supabase'de (`reels/tts-sayac/<yıl-ay>/`), bütün işler ortak kullanır; o kayıtlar silinmez. Durum: `python3 araclar/google_tts.py --durum`.
- Rutin bülten videolarında ses (Gemini TTS, `araclar/seslendirme.py`, `bulten_ritim.py` kendisi çağırır) SADECE videonun başındaki kancayı (hook) okur; dikkat çekmek için (Atahan'ın kararı, 15 Aralık 2026). Haber başlıkları, cümleler ve kapanış okunmaz; kancadan sonra video müzik ve efektlerle sessiz devam eder. Kanca videonun 0.1. saniyesinde direkt başlar (Atahan, 16 Aralık 2026): açılışta logo çarpması, "SabaHaber" çıkışı, flaş/glitch ya da giriş sesi yoktur; kanca yazısı da aynı anda kelime kelime gelir (üst şeritteki küçük logo kalır). Heyecanlı, yüksek enerjili tonla başlar; kanca her zaman en az %15, gerekirse en fazla %25 hızlanır (`HIZ_TABAN`, `HIZ_ENFAZLA`), süre uzamaz (Atahan, 16 Aralık 2026).
- Varsayılan ses **Charon** (derin, ciddi spiker); değiştirmek için `seslendirme.py` içindeki tek değişken `SES_ADI` (Puck canlı, şakacı). Anahtar `GEMINI_API_KEY` (laptopta `.env.local`, bulutta ortam değişkeni): asla yazdırma, loglama ya da sohbete koyma.
- Gemini limiti dolarsa ya da cevap vermezse: edge-tts, Piper gibi yedek ses ASLA kullanılmaz ("TTS çok kötü"); o bülten kancasız sesle, sadece müzik ve efektle yapılır, paylaşım normal devam eder. Günde 3 kısa kanca ücretsiz katmana rahat sığar; kredi harcayan ses aracı kullanılmaz.
- Elle haberlerde de aynı araç kullanılabilir (`python3 araclar/seslendirme.py "metin" cikti.wav`) ama elle haber akışı değişmedi.

## Hesap güvenliği
- Sadece Meta'nın resmi Instagram API'sini kullan. Tarayıcı otomasyonu, otomatik takip/beğeni/yorum botu veya şifre isteyen üçüncü taraf araç önerme ve kullanma.
- Günde 1-3 paylaşım, aralarında en az birkaç saat.
- DM yalnızca önce yorum yapan veya yazan kişiye, yorum başına tek mesaj. "DUR" yazana bir daha otomatik mesaj yok.

## Hesaplar (önemli)
- Paylaşım yapılacak tek hesap: **@sabahabertr** (haber kanalı).
- Kişisel hesaplar (@atombombasi07 Instagram ve Threads dahil) bu projede KULLANILMAZ: onlara bağlanma, paylaşım yapma, okuma yapma, anahtarlarını isteme.
- Yeni bir hesap eklenecekse önce benden onay al; `araclar/ig_yukle.py` içindeki `IZINLI_HESAPLAR` listesine sadece ben söyleyince ekle.

## Yükleme aracı
- Reel paylaşımı `py araclar\ig_yukle.py yukle --hesap sabahabertr --video <videolar\dosya.mp4> --aciklama-dosyasi <dosya>` ile yapılır. Araç paylaşmadan önce özeti gösterir ve benim klavyeden `EVET` yazmamı bekler. Bu onay adımını atlatacak bir değişiklik yapma; onaysız paylaşım sadece aşağıdaki `--otomatik` modla olur.
- Video, EVET onayından sonra Supabase'deki `reels` klasörüne geçici olarak yüklenir, Instagram aldıktan sonra otomatik silinir.
- Anahtar durumu: `py araclar\ig_yukle.py kontrol --hesap sabahabertr`. Anahtarın süresi dolmaz (sistem kullanıcısı anahtarı); çalışmazsa Meta panelinden yenisi üretilir.
- Anahtarlar `.env.local` dosyasında durur. Şablon: `env-ornek.txt` (adını `.env.local` yaparak kullan).

## Haber kanalı kuralları (@sabahabertr)
- Başka kanalların, TV'lerin, gazetelerin videolarını, fotoğraflarını veya seslerini olduğu gibi kullanma. Haberi kendi cümlelerimizle anlat; kendi seslendirmemiz, metin ekranı ya da lisanslı/ücretsiz görsellerle video yap.
- Her haberi en az iki güvenilir kaynakta doğrulamadan senaryoya koyma. Kaynakları senaryonun altına ve açıklamaya yaz ("Kaynak: ...").
- Doğrulanmamış iddia, söylenti veya "son dakika" abartısı yazma. Emin değilsen "iddia edildi", "açıklandı" gibi kime ait olduğunu belirten ifadeler kullan.
- Kişileri suçlu gibi gösteren, hakaret veya nefret içeren ifade yazma. Mahkeme kararı olmayan konularda "şüpheli" de.
- Çocuk içeren görüntüleri kullanma (olay haberinde çocuk bulanıklaştırılır). Kaza ve şiddet görüntüsü için "Şiddet, kaza ve yaralanma" bölümü geçerlidir.

## Otomatik haber paylaşımı (@sabahabertr)
Rutin üç bülten 12:30, 18:00 ve 21:30'da (Türkiye saati) onay beklemeden paylaşılır (onaysız paylaşım: Atahan'ın isteği, 13 Aralık 2026; prime time saatleri: 23 Aralık 2026, önceki saatler 08:30, 13:30, 19:30). Kurallar:
- Windows Görev Zamanlayıcı 08:00 ve 19:00'da `araclar\otomatik-calistir.cmd` dosyasını çalıştırır; o da Claude'u `araclar\otomatik-haber.md` talimatıyla başlatır. Kurulum ve kaldırma: `araclar\zamanlama-kur.ps1`.
- Açma/kapama anahtarı: `instagram\otomatik.txt`. İlk satırında `ACIK` yazıyorsa çalışır, başka bir şey yazıyorsa ya da dosya yoksa hiçbir şey paylaşılmaz. Bu dosyayı sadece Atahan'ın isteğiyle değiştir.
- Haber AA, TRT Haber, TRT Spor, BBC (Türkçe dahil), Reuters, AP, DW, resmi kurum sitesi (`.gov.tr`) ya da TFF'de yayımlandıysa o tek kaynak yeterlidir, ikinci kaynak aranmaz (Atahan'ın kuralı, 14 Aralık 2026; `ig_yukle.py` içindeki `TEK_KAYNAK_YETERLI`). Diğer güvenilir sitelerdeki haberler en az 2 sitede ve en az 2 bağımsız kökende doğrulanır (`GUVENILIR_ALANLAR`; aynı ajansı aktaran siteler tek köken sayılır). Kaynaklar çelişirse ya da konu hassassa paylaşım yapılmaz. Bu istisna sadece rutin bülten içindir.
- Güvenilir kaynakların tek listesi `araclar/guvenilir-kaynaklar.md`: konu başlıklarına göre (genel, ekonomi, spor, teknoloji, sağlık, hava ve deprem, dünya) RSS/erişilebilir adresler, seviyeler (A tek başına yeterli, B ikinci kaynak gerekir, C sadece ipucu) ve transfer söylentisi uyarısı. Haber ararken ve doğrularken önce o dosyaya bak; listede olmayan siteyi kaynak yazma. Siteler ya da seviyeler değişecekse `ig_yukle.py` listeleri de Atahan'ın onayıyla aynı şekilde güncellenir. Adresleri yeniden denemek için: `python3 araclar/kaynak_test.py`.
- Haber seçiminde büyük oynanır (Atahan'ın kuralı, 15 Aralık 2026: "çok ilgi çekecek haberler seç, para kazanmamız lazım"): her haber "kaydırmayı durdurur mu, paylaştırır mı, herkesi ilgilendirir mi?" sorusundan geçer. Öncelik: büyük para ve rakamlar, herkesin cebini ve günlük hayatını etkileyenler (zam, maaş, fiyat, vergi, yasak), ünlüler ve büyük markalar, şaşırtıcı ve viral gelişmeler. Sıkıcı protokol ve kurum haberleri seçilmez. Doğrulama ve yasak konu kuralları aynen kalır. Ayrıntı: `araclar/otomatik-haber.md`.
- Maç haberi her bültende verilmez, sadece derbi, milli maç, Türk takımlarının Avrupa kupası maçları ve final gibi büyük maçlarda verilir (Atahan'ın kuralı, 14 Aralık 2026). Transfer, istifa, rekor gibi maç dışı spor haberleri seçilebilir.
- Siyasi haber yapılmaz (Atahan'ın kuralı): siyasetçi ziyaretleri, görüşmeleri, açıklamaları, zirveler, seçimler, partiler.
- Seçilmeyecek diğer konular: son dakika ve sonucu belli olmayan olaylar, iddialar, soruşturma/dava/gözaltı, ölüm, terör ve savaş, çocuklar, sağlık iddiaları, yatırım yorumu.
- Günde en fazla 3 otomatik paylaşım, aralarında en az 2,5 saat; sadece 12:00-13:30, 17:30-19:00 ve 21:00-22:30 arasında.
- Videolar `araclar\bulten_ritim.py` (Ritim formatı; hata verirse yedek `araclar\haber_video.py`) ile kredi harcamadan, kendi cümlelerimizle ve başkasının görüntüsü kullanılmadan yapılır.
- Her çalışma `instagram\otomatik-gunluk.md` ve `instagram\otomatik-calisma.log` dosyalarına yazılır; paylaşımlar `instagram\log.md`'ye "Reel otomatik" olarak kaydedilir.
- Otomatik akış `.env.local`, `instagram\otomatik.txt` ve `araclar\` dosyalarını değiştirmez, bir kontrolde durursa tekrar denemez.

## Tekli haber modu (Atahan'ın kararı, 17 Aralık 2026; GEÇİCİ, Atahan değiştirene kadar)
- Atahan ikinci bir komut verene kadar rutin bültenlerin (12:30, 18:00, 21:30) her biri 3-4 haber yerine **tek haberlik** Reel olur, ortalama 15-16 sn (çeşitli kalıpta sesli kanca, habere uygun animasyon). Sebep: tekli kısa videolar daha çok izlenme ve izlenme süresi alıyor; büyük rakam ve "kim ne kadar" merakı olan haberler iyi, maç sonucu ve hava haberleri zayıf.
- Süresiz kural değil, geri alınabilir: anahtar `instagram/tek-haber.txt` (ilk satırı `ACIK` ise tekli, başka bir şey yazıyorsa ya da dosya yoksa eski 3-4 haberli format). Araçlar (`haber_video.py`, `ig_yukle.py`) bu dosyaya bakar. Dosyayı sadece Atahan'ın isteğiyle değiştir. (16 Aralık denemesi aynı modun ilk günüydü.)
- "İşe yarar" haber/mini rehber (Atahan'ın isteği, 17 Aralık 2026: "çok izleniyor"): günlük hayatta işe yarayan içerik (ör. VPN rehberi, fatura/abonelik/telefon ipucu, resmi bir başvuruyu nasıl yaparsın) arada serpiştirilir. "Arada" yerine 18 Aralık 2026'dan itibaren **her gün en az 1 işe yarar video** (aşağıdaki "Günlük geri bildirim kuralları"). Uygun ve doğrulanmış içerik yoksa uydurulmaz, ama gün o içerik aranmadan geçmez. Doğruluk ve kaynak kuralları aynen geçer: rehberdeki her adım güvenilir kaynakta (resmi kurum, AA, TRT, BBC vb.) yazmalı, `Kaynak:` satırı şart, sağlık/yatırım tavsiyesi ve hukuka aykırı yöntem (ör. engeli aşma hilesi) yok. Günlükte `[ISE YARAR]` etiketi.
- Günlükte `[TEK HABER]` etiketi; sonuçlar eski formatla karşılaştırılır. Ayrıntı: `araclar/otomatik-haber.md` 2-0.

## Para görseli, müzik ve yazı süresi (Atahan'ın kuralı, 17 Aralık 2026; rutin bülten ve tekli haber)
Atahan'ın geri bildirimi: "para haberinde sadece telefon koymuşsun, ilk slayttan para olduğu anlaşılsın; hep aynı basit müzik var, aksiyon filmi değil haber yapıyoruz; 3 saniyede okunan yazıya 10 saniye verilmiş". Kalıcı kurallar (hepsi kodla, `araclar/bulten_ritim.py` ve `araclar/muzik_uret.py` uygular):
- **Para haberi ilk kareden belli olur.** Haber parayla ilgiliyse (maaş, asgari ücret, zam, vergi, kur, altın, servet, miras, büyük tutar, tasarruf) `haber.json`'da o habere `"para_haberi": true` yazılır ve `"sahne"` listesinin ilk elemanı para efekti olur: `para` (düşen altın jeton ve banknot), `maas_zarfi`, `kumbara`, `altin_kulce` ya da `vergi_hesap`. `telefon`, `kurul` gibi sahneler tek başına para haberini anlatmaz; ancak para sahnesinden sonra ikinci sahne olarak gelebilir. Para sahnesi videonun 0. saniyesinde, kanca ekranında başlar (fotoğraf aşaması yoktur). İlk sahne para efekti değilse araç hata verir. Uygun sahne yoksa kodla yeni para sahnesi üretilip kütüphaneye eklenir (kredi harcayan araç yok).
- **Para efekti abartılmaz, arka plan hep stok fotoğraf (Atahan, 17 Aralık 2026 akşamı: "arka planda şeritler geçirme, stok foto olsun; para efektini abartmışsın, hep aynı animasyon; bazen Türk lirası görselleri görmek istiyorum"):** (1) Açılış ekranında turuncu çapraz şeritler yoktur; arka plan her zaman karartılmış stok fotoğraftır (`arka_plan`, Pixabay/Pexels; para haberinde de, `bulten_ritim.para_zemini`). (2) Para yağmuru hafiftir (az sayıda ₺ işaretli jeton ve banknot, düşük görünürlük), ekranı doldurmaz. (3) Para haberinde hep `para` sahnesi kullanılmaz: ilk sahne `maas_zarfi`, `kumbara`, `altin_kulce`, `vergi_hesap` arasından habere uyanla dönüşümlü seçilir; aynı animasyon arka arkaya tekrar etmez. (4) Bazen (her para haberinde değil) Türk lirası banknot/jeton görseli öne çıkarılır.
- **Müzik hep aynı olmaz, haber tonuna uygun ve sakin olur.** Stiller (`muzik_uret.STILLER`): `piyano` (yavaş arpej), `pad` (geniş ılık pad), `nabiz` (kısık nabız, hafif merak), `ritimli` (eski davullu, sadece hafif/eğlenceli haberde, nadir). Varsayılan seçim tarihten ve bülten türünden gelir; haber tonu farklıysa `haber.json` kökünde `"muzik"` ile stil istenir (ciddi/üzücü haberde `pad`, merak/rakam haberinde `nabiz` ya da `piyano`). Aksiyon filmi havası yok. Kısık müziğin üstüne yine kodla sentezlenen efektler biner.
- **Gerilim sessizliği YOK (Atahan, 18 Aralık 2026: "hiç becerememişsin, tamamen kaldır"):** müzik cümle ya da rakamdan önce susturulmaz, kesintisiz çalar. Araç bunu yapmaz; geri eklenmez.
- **Yazı süresi okuma hızına göre (18 Aralık 2026'da güncellendi):** her yazı kendi okuma süresinden %10-25 kısa gösterilir (kelime / 3 kelime/sn); bekleme eklenmez. Süre doldurmak için yazı bekletilmez, **yazı uzatılır ya da slayt eklenir**: başlık kısa kalır, ekrandaki cümle (`detaylar[0]`, en fazla 130 karakter, 4 satır) daha bilgilendirici yazılır (kim, ne kadar, ne zaman, izleyiciye etkisi; sadece kaynakta yazanlar). Toplam video hedefi 15-16 sn ("Kısa ve herkesin izleyebileceği video"); araç tekli haberde 18 sn üstünde `UYARI` verir, o zaman metin kısaltılıp video yeniden üretilir. Sade ekran kuralı (6 parça) aynen geçerlidir; "tek kısa cümle" yerine "tek bilgilendirici cümle" olur.

## Günlük geri bildirim kuralları (Atahan'ın kuralları, 18 Aralık 2026)
Atahan artık her gün videolar hakkında not verecek; notlar buraya ve `araclar/otomatik-haber.md`'ye işlenir. Bugünün notları (kalıcı):
- **Her gün en az 1 işe yarar bilgi.** Günün 3 videosundan en az biri işe yarar haber/mini rehber olur (VPN, fatura, abonelik, başvuru, hak ve haklar gibi; kaynak ve doğruluk kuralları yukarıdaki "İşe yarar" maddesindeki gibi). Gün sonunda günlükte `[ISE YARAR]` yoksa o gün eksik kalmıştır; sıradaki bülten bunu telafi eder. Yapmadığın gün nedenini (doğrulanmış içerik bulunamadı vb.) günlüğe yaz.
- **Yazı süresi ile video süresi ayrı kurallardır (Atahan, 18 Aralık 2026).**
  1. **Her slayttaki yazı, kendi okuma süresinden %10-25 kısa gösterilir** (okuma süresi = kelime / 3 kelime/sn; ör. 15 sn'de okunan yazı 11-13 sn). Yazı bitmeden gider, izleyici tekrar baksın ya da sonuna kadar kalsın. Bu kural 20 sn hedefiyle ilgili değildir. Okuması 5 sn süren yazıyı 20 sn ekranda bekletmek yasak; bekleme ya da boş kare eklenmez. Araç (`bulten_ritim.py`) bunu kendisi uygular (`OKUMA_ORAN_UST`).
  2. **Video süresi 15-16 sn, en fazla 18 sn** (27 Aralık 2026, "Kısa ve herkesin izleyebileceği video"). Kısa kalan video uzatılmaz.
- **Slayt sayısı serbest.** "Kanca, haber, SabaHaber'i takip et" 3 slaytlık kalıp zorunlu değil: gerekirse 4-5 slayt (ek bilgi, rakam, ikinci görsel, ikinci sahne) kullan. Farklı görseller ve farklı renk temaları kullanmaktan çekinme; her video aynı görünmesin. Sade ekran kuralı (karede en fazla 6 parça) aynen geçerli.
- **Daha ilgi çekici haber seç.** "Büyük oyna" kuralı geçerli; öncelik büyük rakam, herkesin cebi ve şaşırtıcı gelişme. Beğenilen örnekler: kredi kartı borcu gibi herkesi ilgilendiren, rakamlı haberler.
- **Zam haberlerinde "zam kancası" (her seferinde değil, ara sıra; art arda iki videoda kullanılmaz).** Sıra: (1) kanca olarak Charon heyecanlı, yüksek enerjili sesle yüzdeyi bağırır: "%200 zam!" (neye geldiği söylenmez); (2) hemen yükselen grafik sahnesi (`borsa_yukselis`/`grafik`/`zam_etiketi`); (3) sonra neye geldiğini gösterir: "Emekli maaşında %200 zam". Böylece izleyici zam geldiğini anlar ama neye olduğunu öğrenmek için videoda kalır; neye geldiği bu yüzden de bir kancadır. Rakam kaynakta kesin yazmalı, abartı ve yanıltma yok; "zam" değil iddia/öneriyse dürüst ifade kullan. Günlükte kanca kalıbı olarak `Z` yaz.

## Gündem önce (Atahan'ın kuralı, 22 Aralık 2026; rutin bülten)
Atahan: "Daha ilgi çekici haberler bulamıyor musun? ... Gençlere yönelmen iyi ama sadece gençlere yönelik ve sadece onların anlayabileceği şeyler atmaya başlamışsın. Gündemden uzak kalmışsın." Aşağıdaki gençlik ve işe yarar kurallarıyla çelişirse bu bölüm kazanır.
- Haber seçimine gündemden başlanır: o gün Türkiye'de en çok konuşulan, birçok kaynağın birden verdiği, her yaştan insanı ilgilendiren konular (`haber_topla.py` çıktısının "Olay" listesi, kaynak sayısına göre). Yasak konular (siyaset, ölüm, terör, savaş, dava/soruşturma vb.) elendikten sonra kalanların en güçlüsü seçilir.
- Günün 3 videosundan en az 2'si geniş kitleye gündem haberidir. Gençlere dönük video günde en fazla 1'dir.
- Her video, konuyu bilmeyen 50 yaşındaki birinin de anlayacağı dille yazılır: kısaltma ve jargon açılır ya da kullanılmaz. Sadece küçük bir grubun anlayacağı ya da umursayacağı konu seçilmez.
- **Önce Türkiye, sonra dünya (Atahan, 22 Aralık 2026):** "Olabildiğince Türkiye'den yapmaya çalış. Çok ilgi çekici bir başlık bulamazsan dünya çapında araştır." Sadece Türkiye'den haber yapmak zorunlu değil.
- **Siyaset yasağı yurt dışı haberlerini kapsamaz:** dış ülkelerin siyaset dışı haberleri (ekonomi, kültür, bilim, teknoloji, spor vb.) serbesttir.
- **Ekonomi yönü (Atahan'ın örneği: Hürmüz Boğazı'nda petrol tankerlerinde patlama, "ekonomik değil mi"):** asıl önemi petrol, akaryakıt, ticaret ya da fiyatlar olan bir olay, ölü ve yaralı yoksa ekonomi haberi olarak verilebilir. Sadece doğrulanmış bilgi; kimin yaptığı, siyasi açıklamalar, savaş yorumu, patlamanın şiddet görüntüsü gibi canlandırılması ve fiyat tahmini yok.
- Ayrıntı: `araclar/otomatik-haber.md` "Gündem önce".

## İlgi eşiği (Atahan, 25 Aralık 2026: "ilgi çekici bir haber olmamış"; rutin bülten)
"Gündem önce" ile çelişirse bu bölüm kazanır. Çok kaynakta geçmek bir haberi aday yapar, ilgi çekici yapmaz.
- **Örnek al: Atahan'ın kendi seçtiği haberler** (25 Aralık: "farkında mısın benim yönettiğim videolar daha fazla izleniyor"): okullar tatil (herkesin gününü değiştiren, merak uyandıran), Turabi'nin MrBeast yarışmasından ayrılması (tanınan isim, beklenmedik olay), dev roketin havada yakalanması (görmeden inanılmayacak görüntü). Adaya "Atahan bunu arkadaşına anlatır mıydı?" diye de bak.
- Seçilen haber şu üçünden en az birini açıkça sağlar: (1) çok kişinin gününü ya da cebini hemen ve hissedilir biçimde değiştiriyor (okul tatili, büyük zam ya da fiyat); (2) herkesin tanıdığı bir kişi, dizi, program, takım ya da marka beklenmedik bir şey yaşadı (ör. Turabi'nin MrBeast yarışmasını bırakması); (3) duyan birinin "buna bak" diye göndereceği kadar şaşırtıcı (ilk, rekor, tuhaf olay).
- Mevzuat ve usul ayrıntıları (ticaret şartı, süre uzatımı, limit güncellemesi gibi) çoğu kişinin parasını doğrudan değiştirmiyorsa eşiği geçmez, resmi ve "işe yarar" olsa da. İşe yarar video da bu eşiği geçmelidir.
- Her bültende adayların en az biri ünlü, eğlence, spor yıldızı ya da viral konulardan aranır (Habertürk magazin, Hürriyet, Milliyet, CNN Türk dahil). Doğrulama ve yasak konu kuralları aynen geçer: söylenti, iddia, özel hayat dedikodusu yok.
- Eşiği geçen aday yoksa önce arama genişletilir (tek kaynak listesi, magazin ve spor, sonra dünya). Yine yoksa tekli haber modundaki kural uygulanır (doldurma haber yok).

## Toplumun çoğunu ilgilendirmeli (Atahan, 28 Aralık 2026; rutin bülten)
Atahan, İŞKUR öğrenci programı zammı videosundan sonra: "genel toplum açısından ilgi çekici mi". "Haber toplumun çoğunu ilgilendirmiyorsa elenir, güçlü haber yoksa son 3 güne bakılır" önerisine "tamam" dedi. Gençlik ve işe yarar kurallarıyla çelişirse bu bölüm kazanır.
- **Sınama:** sokaktaki rastgele insanların çoğu bunu görünce durur mu? Kendisinin ya da ailesinin parasına, gününe dokunuyor ya da herkesin tanıdığı, merak ettiği bir isim ya da olay. Sadece bir programa, mesleğe, okula ya da küçük bir gruba dokunan haber elenir (örnek: yalnız İŞKUR programındaki öğrenciler). Gençlik ve işe yarar videoları da bu sınamadan geçer.
- **Güçlü haber yoksa son 3 gün:** günün haberlerinde bu sınamayı geçen güçlü aday yoksa son 72 saatin haberleri de adaydır (`haber_topla.py --saat 72 --tek-kaynak 150`). Günde 3 bülten hedeflenir. 3 güne bakıldıktan sonra da karar eldeki en iyi haberin gücüne bağlıdır (Atahan, 29 Aralık 2026: "elimizdeki haberin gücüne bağlı"): yeterince ilgi çekiciyse paylaşılır, zayıfsa o bülten atlanır ve Atahan'a söylenir.
- 3 günlük haberde "bugün" denmez; sonradan gelişme ya da geçmiş son tarih kontrol edilir; daha önce paylaşılan haber tekrar edilmez (`instagram/log.md` ve günlüğün son 3 günü).
- Atahan'ın elle verdiği haberler kapsam dışıdır.

## Görüntülü ve şaşırtan olay önce (Atahan, 29 Aralık 2026; rutin bülten; DENEME 30-31 Aralık)
Atahan: "sen gerçekten ilgi çekecek haber bulamıyorsun". Coordinator'ın "önce görüntülü, şaşırtan olaylar aransın, resmi haber ancak herkesin gününü değiştiriyorsa girsin" önerisine "yap" dedi, ardından "denemelik, 2 gün sonra devam edeyim mi diye sor". Haber seçimiyle ilgili diğer bölümlerle ("Gündem önce", "İlgi eşiği") çelişirse bu bölüm kazanır.
- **Önce olay:** her bültende ilk olarak gerçek görüntüsü olan, izleyene "bu nasıl olmuş?" dedirten olay aranır. Atahan'ın attıkları örnektir: Bursa'da yayanın refleksi, Şili'de yoldan fırlayan teker, Vietnam'da trenden kurtulan motosikletli. Türkiye'den bulunamazsa dünyadan.
- **Resmi ve mevzuat haberi** (ehliyet yenileme, gıda etiketi gibi) ancak "Okullar tatil" gibi herkesin gününü değiştiriyorsa girer. Günde en az 1 işe yarar video kuralı deneme sırasında da sürer (Atahan, 29 Aralık 2026: "bir işe yarar kalsın"); gençlik videosu zorunlu değil, günde en fazla 1.
- **Aynen geçerli:** günde 3 bülten, "Toplumun çoğunu ilgilendirmeli" (güçlü aday yoksa son 3 gün), "Olay videosu seçme ölçütü", foreshadowing, "Olay haberinde sonuç sonda", görüntü şartları, doğrulama, yasak konular (ölüm, terör, savaş) ve onay kuralları.
- **Atahan'ın haberleriyle çakışma yok:** sırasındaki (`/mnt/project-files/sira/sira.json`; 30 Aralık 10:00'daki Kazan'da yol çukuru dahil) ya da paylaştığı olay (`instagram/log.md`, `elle-haber/kayit.md`) seçilmez.
- **Görüntülü olay bulunamazsa** en güçlü olay dışı habere bakılır; yeterince ilgi çekiciyse paylaşılır, zayıfsa bülten atlanır ve Atahan'a söylenir (Atahan, 29 Aralık 2026). Olay haberi bültende çizimle yapılmaz. Günlüğe "görüntülü olay yok: <neden>" yazılır ve paylaşım bildiriminde Atahan'a da söylenir.
- **Deneme:** 31 Aralık 22:00'de devam edilip edilmeyeceğini proje sohbetindeki coordinator sorar (ayrıca hatırlatma kurulmaz). Cevap gelene kadar kural sürer, kendiliğinden kapanmaz. Geri almak için: bu bölümü ve `araclar/otomatik-haber.md`'deki aynı başlığı sil.

## Yurt dışı olayında yer videoda söylenmez (Atahan, 29 Aralık 2026; bütün videolar, elle haberler dahil)
Atahan (Şili teker videosu için): "bundan sonra böyle yurtdışında olan olay haberlerinin yerini videoda değil açıklamada söle" ve "olay haberlerini sadece türkiye bazında araltırma ama olabildiğine türkiye yap". Yer söylemeyi isteyen diğer kurallarla (Açılış, Bilgi sırası, kanca kalıpları) çelişirse bu bölüm kazanır.
- Yurt dışındaki olay haberinde ülke ve şehir videoda geçmez: seslendirme, ekran yazısı, altyazı, kanca, kapak. Yer açıklamada açıkça yazılır. "Görüntü: ..." yazısı aynen kalır; içinde yer adı olmaz.
- Video olayın Türkiye'de olduğunu ima etmez: Türk bayrağı, Türkiye haritası, Türkçe tabela gibi çizim ve "bizde", "İstanbul'da gibi" türü söz kullanılmaz.
- Olay aramasında yurt dışına da bakılır, ama öncelik olabildiğince Türkiye'deki olaylardadır.

## Açılış (Atahan, 25 Aralık 2026: "sadece konu değil HOOK HOOK HOOK"; bütün videolar)
Eski kanca kurallarıyla çelişirse bu bölüm kazanır. Elle haberler dahildir; Atahan açılışı kendisi verdiyse aynen onunki kullanılır.
- **İlk 1 saniyede üç şey birden:** (1) büyük, hareketli, konuyu tek bakışta anlatan görsel (ilk kare durağan ya da boş olmaz), (2) sessiz izleyenin de okuyacağı dev kanca yazısı, (3) sesin doğrudan kanca ile başlaması.
- **İlk iki kelime** izleyicinin hayatını ya da herkesin tanıdığı bir ismi söyler: "Okullar tatil!", "Turabi, tişörtü yüzünden...". En fazla 7 kelime; kısa, ünlemli ya da olay anlatan cümle.
- **Kural diliyle açılmaz:** "... şartı kalktı", "... süresi uzadı", "... açıklandı" gibi cümleler kanca olamaz. Olayın insana yaptığı şey söylenir.
- Kanca bir merak bırakır (neden, nerede, kim) ve cevap videoda verilir. Yanıltma, uydurma ve abartı yok; doğruluk kuralları aynen geçer.
- En az 5 aday yazılır ve "okullar tatil açılışı kadar durdurur mu?" diye karşılaştırılır. Hiçbiri durdurmuyorsa sorun haberdedir: başka haber seçilir ("İlgi eşiği").
- **Açıklamanın ilk satırı kancanın kendisidir**, bülten adı ve tarihi ikinci satıra yazılır.

## Bilgi sırası (Atahan'ın kuralı, 23 Aralık 2026; bütün videolar)
Atahan: "Videolarda sıralamalara dikkat etmiyorsun. Sıralamalara çok daha dikkat etmeni istiyorum bundan sonra."
- Yazmadan önce sorulur: "Bunu izleyen sıradan insan için bu haberde ne var?" Cevap kancada ve ilk bilgi slaytında verilir, sona bırakılmaz.
- Sıra: (1) izleyiciyi ilgilendiren sonuç ya da yapabileceği şey, (2) nasıl ya da ne kadar, (3) arka plan ve ayrıntı, (4) kapanış.
- Haber bir işletmeyi, kurumu ya da küçük bir grubu ilgilendiriyorsa genel izleyicinin açısından anlatılır. Örnek: "Markete 2 milyon lira ceza" yerine "Şişirilmiş fiyatı şikayet edebilirsin" ile başlanır, ceza sonda gelir.
- Sıra bitince yönetmen notuna tek satır yazılır: `Sıra: ... > ... > ...`. "Zam kancası" gibi cevabı bilerek geciktiren kalıplar serbesttir, ama cevap hemen sonraki slaytta gelir.

## Olay haberinde sonuç sonda (Atahan, 26 Aralık 2026; bütün videolar)
Atahan (Uludağ telesiyej videosundan sonra): "kişiler kaldı dedin, tamam, ondan sonra neden ilk indirildiklerini söylüyon". Kanca merak uyandırıp hemen ardından sonuç söylenince video bitmiş gibi olur.
- **Sonucu merak edilen olay haberinde** (mahsur kalma, kaybolan bulundu mu, yarışma, maç, deneme, kurtarma gibi "sonra ne oldu?" dedirten haber) sıra: (1) kanca, (2) olay nasıl oldu, (3) gerilim: ne halde kaldılar, kim geldi, ne yapıldı, (4) sonuç (kurtuldular mı, kim kazandı) sonlara doğru, (5) yorum sorusu ve kapanış. Sonuç kancada, ikinci cümlede, ekran yazısında ya da açıklamanın ilk satırlarında önceden söylenmez ve çizimde de erken gösterilmez.
- **İzleyicinin işine yarayan bilgi haberinde** (zam, ödeme, tatil, başvuru, ceza, hak) "Bilgi sırası" aynen geçerlidir: işe yarayan bilgi başta verilir.
- Ayırma sorusu: izleyici bunu cebi ya da planı için mi izliyor (bilgi başta), yoksa "sonunda ne oldu?" diye mi (sonuç sonda)?
- "Bilgi sırası" ve "İlgi eşiği/Açılış" bölümleriyle olay haberinde çelişirse bu bölüm kazanır. Yanıltma yok: sonuç videoda mutlaka verilir.

## Konu görseli ve verilen sıra (Atahan'ın kuralı, 24 Aralık 2026; bütün videolar)
Atahan (okullar videosundan sonra): "Bundan sonra videolarda ilk başta ve bütün video boyunca, ilk başta özellikle göze çarpacak şekilde videonun konusuyla alakalı imge olan görsel imge kullan."
- İlk karede konuyu tek bakışta anlatan, büyük ve göze çarpan bir konu görseli olur (ör. koronavirüs haberinde dev virüs ve maskeli, kapısı kilitli okul). Küre, tabela, sunucu ya da yazı tek başına yetmez. Kapakta da aynı görsel görünür.
- Video boyunca her sahnede konuya ait görsel imge ekranda kalır.
- Atahan açılış sözünü ya da anlatım sırasını kendisi verdiyse aynen uygulanır: açılışa söz eklenmez ("Ama nerede?" gibi), sona saklanmasını istediği bilgi önceden söylenmez ve ima edilmez (ör. "Türkiye'de tatil kararı yok" cümlesi). Bir sakınca görülürse video üretilmeden önce bir kez ona söylenir, onun kararı uygulanır.

## Gençlere dönük günlük video (Atahan'ın kuralı, 20 Aralık 2026; DENEME)
- **Tanım (Atahan, 29 Aralık 2026: "sadece gençliği kapsayan değil ama onların önemseyeceği haber"):** gençlik videosu yalnız gençleri ilgilendiren haber değil, gençlerin de önemseyeceği genel haberdir. Aşağıdaki konu örnekleri buna göre okunur.
- Her gün rutin bültenlerden **en fazla 1 video 15-25 yaş kitlesine dönük** olur; hedef günde 1'dir ama konu geniş ilgi görmüyorsa atlanır (22 Aralık 2026, "Gündem önce"). Konular: öğrenci indirimi, burs, KYK, staj, kira, telefon/internet faturası, sınav takvimi gibi. Atahan: "her video o kitleye değil, yine her gün en az bir video onlara olacak şekilde ekle". Diğer videolar genel kitleye kalır; tüm videolar bu kitleye çevrilmez.
- Bu bir denemedir; geri alınabilir. Kayıt: `instagram/degisiklik-gunlugu.md`. Atahan geri almak isterse bu bölümü ve kayıttaki diğer dosya değişikliklerini eski hâline çevir.
- Doğruluk, kaynak, siyaset ve yasak konu kuralları aynen geçer; konu "büyük oyna" ve "işe yarar" kurallarıyla çelişmez. Genç videosu aynı zamanda işe yarar video olabilir (günlükte iki etiket); o gün en az 1 `[ISE YARAR]` bulunmalıdır. Uygun ve doğrulanmış içerik bulunamazsa uydurulmaz, nedeni günlüğe yazılır.
- Günlükte `[GENC]` etiketi. Haftalık raporda `[GENC]` videoların izlenmesi hesabın medyanıyla kıyaslanır (`araclar/haftalik-rapor.md`).

## Tempo ve kapanış (Atahan, 18 Aralık 2026)
- Slaytlar hızlı geçer (yazı okuma süresinin en çok %75'i kadar, cümle erken gelir); kapanış "Takip et" ekranı en fazla ~1 sn sürer. Aracın sabitleri: `OKUMA_ORAN_UST`, `SON_V`.

## Bulutta çalışma (13 Aralık 2026'dan itibaren)
- Otomatik bültenler laptop yerine buluttaki zamanlanmış görevden çalışır (12:30 öğle bülteni, 18:00 akşam bülteni, 21:30 gece bülteni, Türkiye saati). Öğlen yeterince ilgi çekici ve doğrulanmış haber yoksa öğle bülteni atlanır. Talimat: `araclar/otomatik-haber.md`.
- Bulutta `.env.local` yoktur; anahtarlar bulut ortamının ayarlarındaki ortam değişkenlerinden okunur (IG_SABAHABERTR_TOKEN, IG_SABAHABERTR_USER_ID, SUPABASE_URL, SUPABASE_SECRET_KEY, PIXABAY_API_KEY, YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN, GEMINI_API_KEY). Bunları asla yazdırma veya dosyaya koyma.
- Açma/kapama anahtarı `instagram/otomatik.txt` (depoda). Sadece Atahan'ın isteğiyle değiştir.
- Her bülten videosunun en altında kayan bir piyasa şeridi olur: dolar, euro ve gram altın satış fiyatları, video üretildiği anda çekilir (Atahan'ın kuralı, 13 Aralık 2026). Fiyat alınamazsa şerit gösterilmez; uydurma fiyat yazılmaz.
- Video tarzı (Atahan'ın kuralları, 14 Aralık 2026; `araclar/haber_video.py` bunları uygular):
  - Hareketli ve her bültende farklı arka plan müziği (`araclar/muzik_uret.py`); hep aynı müzik olmaz.
  - Daha fazla görsel ve efekt: her habere mümkünse 2 farklı görüntü, bölümler arası geçiş efektleri, kayan kutular.
  - Girişte haber başlıkları verilmez; dikkat çeken (hep soru değil, çeşitli kalıplarda) kısa bir "kanca" cümlesi ve konu etiketleri olur.
  - Kanca (Atahan'ın kuralı, 15 Aralık 2026; 17 Aralık 2026'da çeşitlendirildi): haberdeki dikkat çeken unsuru (büyük para, ünlü isim, beklenmedik sonuç, izleyicinin hayatı) öne çıkarır. Kanca hep soru değildir (Atahan: "hep sadece cevabı soran kancalar sıkıcı oldu"): müjde/doğrudan haber cümlesi, rakam vurgusu, kısa ünlem, kişiye seslenme, hikaye başlangıcı ve soru kalıpları arasında dönülür; soru sadece ara sıra (~4'te 1). Art arda iki videoda aynı kalıp olmaz; seçmeden önce günlükteki son kancalara bakılır ve günlüğe `Kanca: "..." [kalıp: A-F]` yazılır. Ton habere uyar; abartı, clickbait ve yanıltma yoktur, vaat edilen videoda görünür. Kanca ilk haber hakkındadır, kısa ve tek fikirdir. Çok iyi haberlerde (indirim, zam yapılmaması, destek, kazanç; kaynakta kesin) kanca yerine direkt müjde cümlesi kullanılır (Atahan, 17 Aralık 2026). En az 3 farklı kalıpta kanca yazılıp en güçlüsü seçilir. Ayrıntı ve örnekler: `araclar/otomatik-haber.md`. **18 Aralık 2026 güncellemesi ("daha güzel hooklar bekliyorum"):** kanca somut olur (rakam/isim/yer), izleyicinin cebine ya da çelişkiye/merak boşluğuna bağlanır; "büyük indirim", "yeni düzenleme" gibi genel kalıplar yasak; yeni kalıplar G-K (çelişki, rakam+ayrıntı, cebe etki, tarih/geri sayım, merak boşluğu); en az 5 aday yazılıp 5 soruluk testten geçirilir; günlüğe `Kanca: ... | Aday: ...` yazılır. Rakamın kendisi eskisi gibi saklanır (Atahan, 18 Aralık: "iptal"). Ayrıntı ve eski/yeni örnekler: `araclar/otomatik-haber.md` "Güçlü kanca formülü".
  - Videolar eskisinden biraz kısa (3 haber ~25 sn).
  - Renkli, turuncu vurgulu temalar; kapanış kartı simsiyah olmaz.
  - Her videonun görselli bir kapağı olur (`kapak.jpg`), Instagram'a kapak olarak gönderilir.
  - Ritim formatı (Atahan'ın seçimi, 14 Aralık 2026; `araclar/bulten_ritim.py`): yazılar müziğin vuruşuna oturarak kelime kelime gelir, kodla sentezlenmiş ses efektleri (whoosh, vuruş, tık, zil), kayma (whip pan) geçişleri, fotoğrafta yavaş yakınlaşma ve isteğe bağlı büyük rakam/skor kutusu (`vurgu`, sadece kaynakta geçen kesin rakam). Sade ekran kuralı geçerli: vurgu kutusu varsa cümle gösterilmez; konu animasyonu (`sahne`) varsa vurgu gösterilmez. Elle haber Reel'leri bu formata dahil değildir.
- Arka plan fotoğrafı/videosu müziğin vuruşuna göre büyüyüp küçülerek zıplamaz (Atahan'ın kuralı, 15 Aralık 2026: "o güzel olmamış, onu kaldır, bir daha öyle bir şey yapma"). Yavaş, düzgün yakınlaşma olabilir.
- Konuyu anlatan animasyonlar (Atahan'ın isteği, 15 Aralık 2026): basit aşamalı geçiş şablonu yerine haberi anlatan, kodla çizilmiş animasyonlar kullanılır ve haber yazısı bunların üstüne yazılır. Örnekler: para haberinde yukarıdan dönerek düşen, yere çarpıp kaybolan paralar; Ferrari haberinde ekrandan geçen yarış arabası ve onu izleyen takım patronu, ayrılıkta "ayrıldı" yazısı; asgari ücret kurulunda yuvarlak masada konuşan insanlar ve kafalarında TL ile yukarı ok baloncuğu. Hepsi kodla (Python/Pillow/numpy/ffmpeg ya da kurulan ücretsiz kod tabanlı araçlar) üretilir; kredi harcayan video/görsel üretim araçları asla kullanılmaz. Animasyon haberi yanlış anlatmamalı: sadece kaynakta yazan olayı canlandırır, kişileri suçlu gibi göstermez. İlk örnek: 15 Aralık Buffett vasiyeti Shorts'u (para yağmuru, sayaç, çalışan simgeleri, sütun grafik). Rutin bültende bu, `araclar/sahneler.py` içindeki 14 yerleşik sahne ve `animasyon/kutuphane/` içindeki 48 kütüphane sahnesiyle (toplam 62; haber türüne göre hızlı seçim listesi `KATALOG.md` başında) yapılır (haber.json'da `"sahne"` alanı; ayrıntı `araclar/otomatik-haber.md`). Elle haberlerde habere özel sahne kodlanabilir.
- Animasyon kütüphanesi (Atahan'ın kuralı, 15 Aralık 2026): üretilen her animasyon isimlendirilip `animasyon/kutuphane/` klasörüne kaydedilir; katalog `animasyon/kutuphane/KATALOG.md` (isim, ne anlatır, ne zaman kullanılır/kullanılmaz, önizleme). Yeni bir haber için önce katalog okunur; uyan sahne varsa o kullanılır, yoksa yeni sahne kodlanıp kataloğa eklenir. Animasyon habere uydurulmaz: haberde canlanan görüntüye uymayan sahne kullanılmaz. Otomatik akış `araclar/` dosyalarını değiştirmez ama `animasyon/kutuphane/`'ye yeni sahne ekleyebilir ve kaydeder.
- Kütüphanede olmayan ya da niş sahne (Atahan'ın kuralı, 15 Aralık 2026): 62 sahnelik kütüphanede haberi anlatan sahne yoksa bültende yeni sahne üretilebilir. Sıra: önce kütüphanedeki en yakın uygun sahne kullanılır; gerçekten uygun yoksa Python/Pillow/numpy/ffmpeg ile kodla yeni sahne üretilir (Higgsfield gibi kredi harcayan araçlar ASLA kullanılmaz). Üretilen her yeni sahne istisnasız `animasyon/kutuphane/<ad>.py` olarak kütüphaneye ve `KATALOG.md`'ye (isim, ne anlatır, ne zaman kullanılır/kullanılmaz, önizleme) eklenir; çünkü daha sonra tekrar lazım olabilir. Ürettiğin hiçbir sahne kütüphane dışında kalmaz. Sıfırdan zor bir sahne kodlamak gerekirse Opus 5.5 için önce Atahan'a sorulur, onay gelmeden Opus'a geçilmez.
- Sade ekran (Atahan'ın kuralı, 14 Aralık 2026): bir karede en fazla 6 parça olur. Haber karesi: arka plan görseli, tek üst şerit (logo + numara + kategori), kısa başlık, tek kısa cümle, tek alt satır (kaynak + "Temsili görüntü" ya da fotoğraf atfı), piyasa şeridi. Detaylar videoya değil açıklamaya yazılır. Ama ekrandaki tek cümle haberin en önemli sorusunu cevaplar (Atahan'ın kuralı, 15 Aralık 2026): değişimde önce/sonra ("20 takımdan 24 takıma"), kişi değişikliğinde kim gitti/kim geldi, hava uyarısında nerede, ne zaman, kaç km/saat ve günlük hayata etkisi. Kaynakta bu cevap yoksa o haber seçilmez. Kapak: görsel, üst şerit, büyük başlık.
- Story (Atahan'ın isteği, 14 Aralık 2026): her bülten Reel'i paylaşıldıktan hemen sonra aynı video Story olarak da paylaşılır (`ig_yukle.py yukle ... --story`). Story paylaşılamazsa Reel geri alınmaz, tekrar denenmez. Story'ler günlük paylaşım sınırına sayılmaz.
- Bir bültende aynı konudan en fazla 2 haber olur. Arka plan görüntüleri Pixabay'den (video ya da fotoğraf), temsili görüntü olarak işaretlenir. Kişi haberinde Commons'tan serbest lisanslı kişi fotoğrafı kullanılabilir; o zaman videoda "Temsili görüntü" yerine atıf satırı yazar (`foto_atif`).

## Her video her yere (Atahan'ın kuralı, 24 Aralık 2026)
Atahan: "HER ŞEYİ HER YERE AT BAK". Elle verilen haberler dahil paylaşılan her video Instagram Reel ve Story, YouTube Shorts ve TikTok'a gider. Sadece Instagram'a atıp bırakılmaz. Bu kural neyin ne zaman paylaşılacağını değiştirmez (onay ve deneme kuralları aynen geçer), sadece nereye gideceğini belirler.

## YouTube elle yükleme denemesi (Atahan, 27 Aralık 2026; 27 Aralık - 2 Ocak 2027 dahil)
YouTube Shorts neredeyse hiç izlenmediği için (53 video, ortanca 2 izlenme) Atahan bir haftalık denemeye "tamam" dedi. Bu tarihlerde "Her video her yere" ve aşağıdaki YouTube bölümleriyle çelişirse bu bölüm kazanır.
- Rutin bültende de elle haberde de YouTube'a otomatik yükleme yapılmaz (`yt_yukle.py yukle` bu tarihlerde kendisi reddeder; atlatılmaz).
- Instagram Reel/Story ve TikTok aynen devam eder.
- Her gün 22:15'te proje iş parçacığı günün en iyi 1 videosunu (Instagram izlenmesine göre, `python3 araclar/yt_deneme.py <klasör>`) başlık ve açıklamasıyla Atahan'a verir; Atahan telefondaki YouTube uygulamasından kendisi yükler.
- Videoyu üreten her oturum (bülten ve elle haber), paylaşımdan sonra orijinal videoyu ve açıklamasını `/mnt/project-files/yt-deneme/orijinal/<tarih-saat>.mp4` ve aynı adla `.txt` olarak kopyalar (klasör erişilemiyorsa atlanır). `yt_deneme.py` bunu kullanır, yoksa Instagram kopyasını (720p) indirir.
- Yayındaki YouTube videolarına dokunulmaz. 3 Ocak 2027'de sonuç karşılaştırılıp Atahan'a yazılır; yükleme 3 Ocak'ta kendiliğinden açılır.

## YouTube Shorts (Atahan'ın isteği, 14 Aralık 2026)
- Rutin bülten videosu üretildikten sonra YouTube'a Shorts olarak yüklenir; **Instagram paylaşımı başarısız ya da engelli olsa bile (ör. "API access blocked") yüklenir** (Atahan'ın kararı, 16 Aralık 2026: "bundan sonra insta olmasa bile yt at"). Instagram kontrolü hata verirse bülten durmaz: haber seçilir, video üretilir, YouTube'a yüklenir, Instagram adımı atlanır ve günlüğe yazılır. Instagram düzelince ikisi birden çalışır (önce Instagram, sonra YouTube). Aynı bülten iki kez yüklenmez: `python3 araclar/yt_yukle.py yukle ... --otomatik` (talimat: `araclar/otomatik-haber.md` 6b).
- Sadece Google'ın resmi YouTube Data API'si kullanılır (ücretsiz). Paylaşım yapılacak tek YouTube kanalı SabaHaber'dir; kişisel kanallar kullanılmaz.
- Anahtarlar: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` (laptopta `.env.local`, bulutta ortam değişkenleri). `YT_REFRESH_TOKEN` laptopta bir kez `py araclar\yt_yukle.py yetki` ile alınır. Durum: `python3 araclar/yt_yukle.py kontrol`. Anahtarlar yoksa araç "YOUTUBE AYARLI DEĞİL" yazar ve Instagram akışı aynen devam eder.
- Yüklemeler `instagram/log.md`'ye "YouTube Short otomatik" olarak yazılır. Yükleme sonrası proje sohbetine linkli bildirim atılır (Instagram ve YouTube için aynı kural).
- Elle haberler de YouTube Shorts'a yüklenir (Atahan, 24 Aralık 2026: "HER ŞEYİ HER YERE AT"; aşağıda "Her video her yere").

## TikTok (Atahan'ın isteği, 17 Aralık 2026; Buffer kararı 22 Aralık 2026)
- Rutin bülten videosu YouTube'dan sonra Buffer üzerinden TikTok'a yayınlanır (`python3 araclar/buffer_yukle.py yukle ... --otomatik`, talimat: `araclar/otomatik-haber.md` 6c). Instagram ve YouTube başarısız olsa da yayınlanır, ayarlı değilse sessizce atlanır.
- Sadece Buffer'ın resmi API'si kullanılır (ücretsiz plan; ücretli plana Atahan'a sormadan geçilmez). Tek TikTok hesabı SabaHaber haber hesabıdır; kişisel hesaplar kullanılmaz.
- Anahtar: `BUFFER_API_KEY` (bulutta ortam değişkeni, laptopta `.env.local`). Asla yazdırma.
- Açma anahtarı `instagram/tiktok.txt` (ilk satır `ACIK`). İlk deneme videosu başarılı olunca açılır; sadece Atahan'ın isteğiyle değiştir.
- Kendi TikTok uygulamamız (`araclar/tt_yukle.py`) denetimden geçmediği için bültende kullanılmıyor.
- Elle haberler de TikTok'a gider ("Her video her yere").

## Konuya özel animasyonlar (Atahan'ın isteği, 15 Aralık 2026)
- Haberi anlatan animasyonlar kullanılır (para haberinde düşüp dönen para, araba haberinde ekrandan geçen araba, toplantı haberinde yuvarlak masa ve düşünce baloncuğu). Ritme göre büyüyüp küçülen (zıplayan) arka plan yakınlaştırması kullanılmaz.
- Araçlar ve hangi animasyona hangisinin yaradığı: `animasyon/BENIOKU.md`. Ana araç Remotion (`animasyon/remotion/`, skill'leri `.claude/skills/remotion-*`), Python tarafında pycairo, cairosvg, rlottie-python (`animasyon/requirements.txt`).
- Çizimler sadece kodla ya da CC0/ücretsiz lisanslı kaynaklardan (Open Peeps, Humaaans, Kenney, Openclipart, LottieFiles ücretsiz). Marka logosu çizilmez.

## Haftalık performans raporu (rutin bültenden ve elle haberden ayrı)
- ig-audit skill'inin Türkçe uyarlaması: `araclar/haftalik_rapor.py` (sadece okur, hiçbir şey paylaşmaz) ve talimatı `araclar/haftalik-rapor.md`. Buluttaki haftalık zamanlanmış görev her pazar çalıştırır.
- Atahan'ın kuralı (14 Aralık 2026): hesapta 15 Reel olana kadar rapor üretilmez; araç `BEKLE` yazar, görev sessizce çıkar.
- Raporlar `instagram/rapor/haftalik-<tarih>.md` dosyasına yazılır. ig-viral bu görevde çalışmaz (tarayıcıyla Instagram gezmek gerekir); Atahan isterse laptopta elle kullanılır.
- Reel başına istatistik için anahtarda `instagram_manage_insights` izni gerekir; yoksa rapor beğeni + yorumla sıralar ve bunu yazar.

## Elle haber sırası (Atahan, 28 Aralık 2026: "benim attığım haberleri sıraya koy")
- Atahan'ın attığı haberler `python3 araclar/sira.py` ile sıraya girer (dosya: `/mnt/project-files/sira/sira.json`). Sırayı tek iş parçacığı ("Kur attığım haberler için sıra sistemi") yazar ve paylaşır; başka oturum yeni haberi ona iletir, kendisi ayrıca paylaşmaz.
- Sıra geliş sırasıdır. Atahan "öne al", "hemen at" ya da saat derse onunki geçerli.
- Paylaşım yuvaları her gün 10:00 ve 15:00 (Türkiye saati), yuva başına bir haber. Rutin bültenlerden ayrıdır, onların saatine dokunmaz.
- Paylaşım onay beklemez (elle haber kuralı). Doğrulama, yasak konu, metin kontrolü ve diğer bütün elle haber kuralları aynen geçer; geçemeyen haber sıradan çıkarılmadan Atahan'a nedeni yazılır ve sonrakine geçilir.

## Elle verilen haberler (rutin bültenden ayrı)
- Atahan'ın elle verdiği tek haber, kısa (~9 sn) bir Reel olarak paylaşılır (Atahan'ın kararı, 14 Aralık 2026: takipçi azken Reel daha çok erişim alıyor; önceki "tek fotoğraflı post" kuralının yerine geçer). Reel, `elle_post.py`'nin ürettiği haber görselinden yapılır (`reel.mp4` + `kapak.jpg`); bülten Reel şablonu kullanılmaz. Rutin bülten sistemine (zamanlama, `haber.json`, Reel şablonu, `log.md`) dahil edilmez; kaydı `elle-haber/kayit.md`'de tutulur.
- Görsel: önce `python3 araclar/foto_bul.py --kisi "Ad Soyad" <klasör>/foto.jpg` (kişi haberi) ya da konu araması, sonra `python3 araclar/elle_post.py <klasör>/post.json` ile 1080x1350 `gorsel.jpg`, ondan 1080x1920 `reel.mp4`, `kapak.jpg` ve `story.jpg`. Fotoğraf yoksa aynı araç tasarım kart çizer. Vefat gibi üzücü haberlerde `post.json`'a `"sessiz": true` yaz (hareketli müzik olmaz).
- Elle haberde de açılış yazısı (ilk görünen başlık/kanca) yukarıdaki kanca kuralına uyar: dikkat çeken unsuru çeşitli kalıplardan biriyle (müjde, rakam, ünlem, soru vb.; hep soru değil, son elle haberdeki kalıbı tekrarlama) öne çıkarır, vaadi videoda verir. Adı geçen kişi için tanıtma satırı yazılır.
- Fotoğrafın `ATIF:` satırı açıklamada `Kaynak:` satırının altına eklenir.
- Paylaşmadan önce metin kontrolü: `python3 araclar/metin_kontrol.py <klasör>/aciklama.txt --post <klasör>/post.json --duzelt`. `HATA` varsa metni düzelt ve tekrar çalıştır; geçmeden paylaşma.
- Story: Reel paylaşıldıktan hemen sonra aynı video Story olarak da paylaşılır (`--story`); Reel yerine istisnai olarak tek fotoğraf atılırsa Story için `story.jpg` kullanılır (resmi API, `media_type=STORIES`; elle iş akışında `ig_yukle.py story --hesap sabahabertr --gorsel <klasör>/story.jpg` EVET ister). Bülten Story'siyle karıştırılmaz.
- Her çalışmadan sonra sadece `instagram/log.md` ve `instagram/otomatik-gunluk.md` depoya kaydedilir.

## Atahan'ın notları (20 Aralık 2026, F1 füzesi denemesinden sonra; kalıcı)
- **Önce göster, sonra paylaş:** yeni bir deneme (yeni müzik, yeni seslendirme biçimi, yeni format) ilk kez yapılıyorsa video önce Atahan'a gönderilir, onayından sonra paylaşılır. Elle haberde "onay beklemeden paylaş" kuralı denemeleri kapsamaz; Atahan sohbette açıkça "onay beklemeden" demediyse sor.
- **Tam seslendirme denemesinde slaytlarda sadece başlık okunur** (`bulten_ritim.py --tam-ses`); alttaki kısa bilgi cümlesi okunmaz. Kanca da okunur.
- **Kişiyi izleyici tanımaz:** başlıkta ve seslendirmede kısaltma kullanma ("SSB Başkanı" yerine "Savunma Sanayii Başkanı Haluk Görgün"), adın altında `kisi` satırı yaz; sadece kaynakta doğrulanmış unvan (Atahan'ın "Türk Silahlı Kuvvetleri Başkanı" örneği genel bir örnekti; unvan kaynakta ne yazıyorsa o).
- **Okuma hataları:** İngilizce/kısaltma kelimeler `seslendirme.okunus` içinde düzeltilir (F1 -> "Ef bir", DELTAV -> "Delta Ve"); yeni hatalı okunan kelime çıkarsa oraya eklenir.
- **Seslendirme kalıcı notları (Atahan, 20 Aralık 2026):** bundan sonraki tüm voiceover'larda slaytlarda sadece başlık okunur (ilk bilgi slaytında kişi unvanı gibi gerekli bilgi seslendirmede verilebilir). Ses hızlı ama aşırı değil: haber/kapanış `HIZ_GOVDE = 1.08` (1.2 fazla hızlıydı, ilk hâl çok yavaştı). Seslendirme varken müzik biraz kısık (taban 0.68, konuşurken 0.32) ama sıfır değil; voiceover öne çıkar.
- **Slayt ve animasyon sınırı yok:** hook, bilgilendirme ve takip et slaytı dışında istenen kadar slayt ve animasyon kullanılır (`haber.json` kökünde `"slayt_serbest": true`); yeni animasyon kodlanıp isimlendirilir ve kütüphaneye + KATALOG'a eklenir. Video 15-16 sn kalır (en fazla 18), slaytlar kısa tutulur; süre sınırı slayt serbestliğinden önce gelir.
- **Animasyonlar tek yerde (Atahan, 20 Aralık 2026):** bundan sonra üretilen bütün animasyonlar (elle haber dahil) sadece `animasyon/kutuphane/` içine ve `KATALOG.md`'ye eklenir; videonun kendi klasöründe ya da başka bir yerde ayrı animasyon kodu bırakılmaz. Eski elle haber klasörlerindeki animasyon kodları şimdilik taşınmaz.

## İnsan figürleri (Atahan'ın kuralı, 26 Aralık 2026; bütün videolar)
Atahan (LeBron ve Turabi videolarından sonra): "İnsan animasyonlarına biraz daha dikkat et. Çok orantısız yapmışsın. Avatar'ın insan animasyonu iyi ama ... gövde animasyonları falan kötü olmuş. Onları eskiden daha güzel yapıyordun."
- Videonun üst bölümündeki insanlar `animasyon/2b/insan.js` (`FIGUR`) ile çizilir; habere özel baştan figür kodlanmaz. Kullanımı `animasyon/2b/BENIOKU.md` "İnsan figürü".
- Figür orantılı ve tam boy olur (yaklaşık 7 baş), eklemli kol ve bacaklı; piyasa şeridi, altyazı ya da kartlar gövdeyi kesmez.
- Paylaşmadan önce figürlü kareler büyük boyda açılıp oranlara bakılır. Avatar çizimi değiştirilmez.
