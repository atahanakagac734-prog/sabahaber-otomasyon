# Değişiklik günlüğü

Atahan'ın isteğiyle yapılan deneme niteliğindeki kural değişiklikleri. Geri almak için "Eski hâli" sütunundaki duruma dön.

## 2026-12-28: Toplumun çoğunu ilgilendirmeli
- **Neden:** Atahan İŞKUR haberini sordu, öneriye "tamam" dedi.
- `CLAUDE.md`, `araclar/otomatik-haber.md`: dar gruba dokunan haber elenir; günün güçlü haberi yoksa son 72 saat de aday. Geri alma: `git revert`.

## 2026-12-25: Açılış (kanca)
- **Neden:** Atahan: "sadece konu değil HOOK HOOK HOOK".
- `CLAUDE.md`, `araclar/otomatik-haber.md`: yeni "Açılış" bölümü; açıklamanın ilk satırı kanca. `haftalik_rapor.py` ve `yt_yukle.py` buna uyarlandı. Geri alma: `git revert`.

## 2026-12-25: İlgi eşiği
- **Neden:** Atahan: "ilgi çekici bir haber olmamış".
- `CLAUDE.md`, `araclar/otomatik-haber.md`: yeni "İlgi eşiği" bölümü; kuru mevzuat haberleri elenir, ünlü/viral aday zorunlu. `araclar/haber_topla.py`: Habertürk magazin akışı eklendi. Geri alma: `git revert`.

## 2026-12-22: Dış haberler ve ekonomi yönü
- **Neden:** Atahan: "patlama ekonomik değil mi", "Olabildiğince Türkiye'den yapmaya çalış. Çok ilgi çekici bir başlık bulamazsan dünya çapında araştır."
- `CLAUDE.md`, `araclar/otomatik-haber.md`: önce Türkiye sonra dünya; dış ülkelerin siyaset dışı haberleri serbest; ölü/yaralı olmayan olayın ekonomi yönü verilebilir. Geri alma: `git revert`.

## 2026-12-22: Gündem önce, gençlik videosu en fazla 1
- **Neden:** Atahan: "Daha ilgi çekici haberler bulamıyor musun? ... Gündemden uzak kalmışsın."

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md`, `araclar/otomatik-haber.md` | Yeni bölüm "Gündem önce"; günün en az 2 videosu geniş kitleye | Bölüm yoktu |
| `CLAUDE.md`, `araclar/otomatik-haber.md` | Gençlik videosu günde en fazla 1, uygun konu yoksa atlanır | Günde en az 1, akşam telafi |
| `araclar/haber_topla.py` | Gündem listesinde 30 olay gösterilir | 10 olay (çoğu yasak konu olunca seçenek kalmıyordu) |

Geri alma: `git revert <bu değişikliğin commit'i>`.

## 2026-12-20: Gençlere dönük günlük video (DENEME)
- **Neden:** Atahan 15-25 yaş kitlesine dönük içerik denemek istiyor. İstek: "her video o kitleye değil, yine her gün en az bir video onlara olacak şekilde ekle".
- **Durum:** Deneme, aktif. Atahan değiştirene kadar sürer.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md` | Yeni bölüm "Gençlere dönük günlük video" (Tempo ve kapanış bölümünden önce) | Bölüm yoktu |
| `araclar/otomatik-haber.md` | Yeni bölüm "Gençlere dönük günlük video" (Günlük geri bildirim bölümünden önce) | Bölüm yoktu |
| `araclar/haftalik-rapor.md` | Yorum adımına `[GENC]` videoların izlenmesini medyanla kıyaslayan "GENÇ VİDEOLAR:" satırı | Satır yoktu |

Geri alma: üç dosyadaki yukarıdaki eklemeleri sil (sadece ekleme yapıldı, mevcut metin değişmedi) ve bu kaydın durumunu "Geri alındı" yap. `git revert <bu değişikliğin commit'i>` de aynısını yapar.

## 2026-12-20: Voiceover ve müzik dengesi, serbest slayt/animasyon (DENEME, F1 füzesi videosu)
- **Neden:** Atahan: "voiceover'ı fazla hızlandırmışsın, çok daha az kıs ama yine de hızlı olsun; müzik çok az daha kısık, voiceover öne çıksın ama müzik sıfır olmasın; sadece başlıkları oku".
- **Durum:** 21 Aralık 2026'da Atahan "bugünkü denemen bitti normale dön" dedi; CLAUDE.md bölümü kaldırıldı, 22 Aralık'tan itibaren eski kurallar geçerli.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `araclar/seslendirme.py` | `seslendir_tam` (kanca + başlık + kapanış), `HIZ_GOVDE = 1.08`, "F1"/"DELTAV" okunuşu | Sadece kanca okunurdu |
| `araclar/bulten_ritim.py` | `--tam-ses`; seslendirme varken müzik taban 0.68 (eskiden 0.75), konuşurken 0.32 (eskiden 0.38); tam seslendirmede slayt süresi sese göre | Müzik 0.75 / 0.38 |
| `araclar/haber_video.py` | `"slayt_serbest": true` ile 1-8 slayt | Tek haber modunda tam 1 slayt |
| `animasyon/kutuphane/` | Yeni sahneler `hibrit_motor`, `ucus_testi` | Yoktu |

Geri alma: `HIZ_GOVDE`, müzik katsayıları ve `--tam-ses` bayrağı tek yerden eski değerlere döner; `git revert <commit>`.

## 2026-12-20: Serbest deneme günü (21 Aralık 2026, TEK GÜN)
- **Neden:** Atahan videoların neden izlenmediğini sordu, analiz sonrası "yarın nasıl yapman gerektiğini düşünüyorsan öyle yap" dedi.
- **Durum:** 21 Aralık 2026'da Atahan "bugünkü denemen bitti normale dön" dedi; CLAUDE.md bölümü kaldırıldı, 22 Aralık'tan itibaren eski kurallar geçerli.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md` | Yeni bölüm "Serbest deneme günü" | Bölüm yoktu |

Geri alma: bölümü sil; 22 Aralık'ta kendiliğinden biter.

## 21 Aralık 2026: kumbara animasyonu yenilendi
Atahan: "donmuş kumbara animasyonunu sil, bir daha kullanma, yeni kumbara animasyonu üret."

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `animasyon/kutuphane/kumbara.py` | Sıfırdan yeniden yazıldı: süre boyunca kesintisiz para akışı, nefes, göz kırpma, kuyruk/kulak, parıltı | 2,4. saniyeden sonra sabit kalıyordu (git geçmişinde) |
| `animasyon/kutuphane/onizleme/kumbara.mp4/.jpg` | Yeni önizleme (100 karede donan kare yok) | Eski önizleme |
| `animasyon/kutuphane/KATALOG.md` | `kumbara` satırı güncellendi | Eski açıklama |

## 22 Aralık 2026: videolar Opus 5.6 ile 2B
Atahan: "Güzel, bundan sonra videoları Opus 5.6 kullanarak 2D şeklinde yap."

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md` | Yeni bölüm "Videolar Opus 5.6 ile 2B yapılır" | Bölüm yoktu |
| `araclar/otomatik-haber.md` | Yeni bölüm "5-0", 5-5c'nin yerine geçer | Ritim formatı (`bulten_ritim.py`) |
| `animasyon/2b/` | Yeni: 2B video çatısı ve üretim aracı | Yoktu |
| Zamanlanmış bülten görevleri (08:30, 13:30, 19:30) | Görev metnine 2B kuralı eklendi | Pixabay görüntülü eski tarz |

Geri alma: iki bölümü sil, görev metinlerinden "VİDEO BİÇİMİ" paragrafını çıkar.

## 23 Aralık 2026: bültenler prime time saatlerine alındı
Atahan: "bide prime timelere geçil yapalım". 08:30, 13:30, 19:30 yerine 12:30 (öğle), 18:00 (akşam), 21:30 (gece), 24 Aralık'tan itibaren.
Geri almak için: bu değişikliğin PR'ını geri al ve üç zamanlanmış görevin saatini ve TUR/SAAT satırını eski hâline getir (08:15 sabah, 13:15 ogle, 19:15 aksam).

## 24 Aralık 2026: avatarlı bülten 31 Aralık'a kadar uzatıldı
Atahan: "Avatar'a devam edelim". 24-31 Aralık arasındaki bütün rutin bültenler avatarlı, 1 Ocak 2027'den itibaren normal 2B.
Geri almak için: `CLAUDE.md` "Avatarlı bülten" ve `araclar/otomatik-haber.md` 5-0'daki tarihleri geri çek.

## 28 Aralık 2026: gerçek ses efektleri
Atahan, Fatih videosunun gerçek su sesli örneğinden sonra: "ekle". `araclar/efekt/` (CC0 kayıtlar) ve `araclar/efekt_kutuphane.py` eklendi, `bulten_ritim.ses_yap` önce buraya bakar.
Geri almak için: `araclar/efekt/katalog.json` dosyasını sil (bütün sesler kodlu hâline döner) ve `CLAUDE.md` "Gerçek ses efektleri" bölümünü çıkar.

## 29 Aralık 2026: görüntülü ve şaşırtan olay önce (deneme, 30-31 Aralık)
Atahan: "sen gerçekten ilgi çekecek haber bulamıyorsun", "yap", "denemelik 2 gün sonra devam edeyim mi diye sor". 31 Aralık 22:00'de coordinator sorar; cevap gelene kadar kural sürer.
Geri almak için: `CLAUDE.md` ve `araclar/otomatik-haber.md` içindeki "Görüntülü ve şaşırtan olay önce" bölümlerini sil.

## 29 Aralık 2026: yurt dışı olayında yer videoda söylenmez
Atahan isteği (Şili teker videosu sonrası). Yer açıklamada yazılır; olay aramasında öncelik Türkiye, yurt dışı serbest.
Geri almak için: `CLAUDE.md` ve `araclar/otomatik-haber.md` içindeki aynı başlıklı bölümleri sil.

## 29 Aralık 2026: şiddet ve yaralanmada bulanık sansür, ölümde görüntü yok
Atahan: "blur kullan sadece", "ama ölüm varsa gösterme". Ölüm olmayan şiddet, kaza ve yaralanma haber olabilir, görüntü bulanık sansürle kullanılır. Terör, savaş, siyaset maddeleri değişmedi.
Geri almak için: bu değişikliğin PR'ını geri al.

## 29 Aralık 2026: dört çelişki Atahan'ın cevabıyla çözüldü
Elle haberde Atahan ne derse o (demediyse sormadan); olay görüntüsü yoksa elle haber çizimle paylaşılır; bültende karar haberin gücüne bağlı; günde 1 işe yarar kalır, gençlik haberi gençlerin de önemseyeceği genel haber.
Geri almak için: bu değişikliğin PR'ını geri al.

## 29 Aralık 2026: kural temizliği
Atahan: "sil ama yanlış yerleri silme sakın". Eski video biçimi anlatımı (yedek biçim olarak kısaldı), Opus 5.5 notu, 25 Aralık özel bölümü ve olmayan Windows dosyaları silindi; görüntü, ses, kanca, yazı süresi, animasyon tekrarları birleşti. Kod ve şablonlara dokunulmadı.
Geri almak için: bu değişikliğin PR'ını geri al.

## 31 Aralık 2026: yeni spiker, SabaHaber bardağı ve isimlik
Atahan: "güzel", karar kartında "Evet, isimlikle birlikte". Avatarlı videolarda spiker `animasyon/2b/avatar/spiker.js` ile çizilir; masada 3D bardak ve "Mehmet Salih Gören" isimliği var.
Geri almak için: bu değişikliğin PR'ını geri al (eski spiker ve eski bardak döner).

## 31 Aralık 2026: masadaki isimlik kaldırıldı
Atahan: "masada mehmet yazıyodu ya o iptal onu sil", "birdaha asla kullanma". İsimlik stüdyo resimlerinden, 3D çizim kodundan ve kurallardan çıkarıldı; bardak ve spiker aynı. Kalıcıdır, geri konmaz.

## 1 Ocak 2027: her gün en az 1 görüntülü olay haberi (kalıcı)
Atahan: "bültenlerde hiç olay haberi göremiyorum", "her gün en az 1". 30 Aralık-1 Ocak günlüklerinde adaylar şu yüzden elenmiş: yalnız DHA (ikinci köken yok), ölümlü olaylar, karanlık/bulanık görüntü, güvenilir listede olmayan kaynak, arama kısa kesilmiş. Arama uzatıldı, `araclar/olay_tara.py` eklendi. Geri almak için bu PR'ı geri al.

## 2 Ocak 2027: sağ üstte geri sayan saat (deneme)
Atahan: "zamanlayıcı olayı diğer videolarda da sağ üstte olsun, bi süre deneyelim". Avatarlı, 2B ve sade olay araçları kalan saniyeyi gösterir; diğer videolara `araclar/sayac.py` ekler.
Geri almak için: `animasyon/2b/ortak.js` `GERI_SAY=false`, `araclar/sayac.py` `ACIK = False`, CLAUDE.md'deki "Sağ üstte geri sayan saat" bölümünü sil.
