# Güvenilir haber kaynakları (tek liste)

Bu dosya @sabahabertr haber akışının **tek kaynak listesidir**. `CLAUDE.md` ve `araclar/otomatik-haber.md` buraya bakar. Amaç: haber ararken ve doğrularken rastgele arama yapıp token harcamamak; önce buradaki adreslere gitmek.

Adresler 15 Aralık 2026'da bulut ortamından `curl` ile denendi (HTTP 200 ve RSS ise haber öğesi sayısı). Tarama sonuçlarını yenilemek için: `python3 araclar/kaynak_test.py` (sadece okur, hiçbir şey paylaşmaz). Bir adres çalışmazsa uydurma adres yazılmaz; o kaynak atlanır ve bu dosya düzeltilir.

## Doğrulama seviyeleri

| Seviye | Anlamı | Kural |
|---|---|---|
| **A** | Tek başına yeterli | Haber bu sitelerden birinde yayımlandıysa ikinci kaynak aranmaz. Sayfayı açıp oku, sayfada yazmayanı ekleme. |
| **B** | İkinci kaynak gerekir | En az 2 farklı site ve 2 bağımsız köken (aynı ajansı aktaran siteler tek köken). Bulamazsan aynı haberi A sitelerinde ara; orada da yoksa bültene koyma. |
| **C** | Sadece ipucu | Haberi bulmak için bakılır ama `rapor.json`'a kaynak olarak yazılmaz; haber A ya da B sitelerinde doğrulanmalı. |

A ve B seviyeleri koddaki listelerle aynıdır: `araclar/ig_yukle.py` içindeki `TEK_KAYNAK_YETERLI` (A) ve `GUVENILIR_ALANLAR` (A+B). Bu dosyada A ya da B'ye bir site eklenirse ya da çıkarılırsa o listeler de **Atahan'ın onayıyla** aynı şekilde değişmelidir; yoksa yükleme aracı o siteyi reddeder.

## Genel gündem ve son dakika
Son dakika ve sonucu belli olmayan olaylar zaten seçilmez; bu bölüm gündem haberi bulmak içindir.

| Kaynak | Seviye | Adres (RSS / sayfa) | Test |
|---|---|---|---|
| AA (aa.com.tr) | A | `https://www.aa.com.tr/tr/rss/default?cat=guncel` (ayrıca `cat=yasam`, `cat=egitim`, `cat=kultur`) | 200, 30 haber |
| TRT Haber (trthaber.com) | A | `https://www.trthaber.com/manset_articles.rss` (ayrıca `gundem_articles.rss`, `yasam_articles.rss`, `kultur_sanat_articles.rss`) | 200, 60 haber |
| BBC Türkçe (bbc.com) | A | `https://feeds.bbci.co.uk/turkce/rss.xml` | 200, 16 haber |
| DW Türkçe (dw.com) | A | `https://rss.dw.com/xml/rss-tur-all` | 200, 15 haber |
| NTV (ntv.com.tr) | B | `https://www.ntv.com.tr/gundem.rss` (ayrıca `yasam.rss`, `egitim.rss`) | 200, 20 haber |
| Habertürk (haberturk.com) | B | `https://www.haberturk.com/rss` (ayrıca `rss/magazin.xml`) | 200, 100 haber |
| CNN Türk (cnnturk.com) | B | `https://www.cnnturk.com/feed/rss/all/news` | 200, 35 haber |
| Hürriyet (hurriyet.com.tr) | B | `https://www.hurriyet.com.tr/rss/anasayfa` | 200, 72 haber |
| Milliyet (milliyet.com.tr) | B | `https://www.milliyet.com.tr/rss/rssnew/gundemrss.xml` | 200, 20 haber |
| Euronews Türkçe (euronews.com) | B | `https://tr.euronews.com/rss` | 200, 50 haber (ilk denemede bir kez 406 verdi; tekrar denenince çalıştı) |
| İHA, DHA (iha.com.tr, dha.com.tr) | B | RSS adresi bulunamadı (İHA 403, DHA 404); sadece haber sayfası açılabilirse kullanılır | RSS yok |
| Sabah, Fotomaç, Fanatik | C | `https://www.sabah.com.tr/rss/anasayfa.xml`, `https://www.fotomac.com.tr/rss/anasayfa.xml` (Fanatik RSS vermedi) | Sabah 200, Fotomaç 200 |

## Ekonomi ve döviz
Kur, borsa ve kripto **yorumu** yapılmaz; resmi karar ve açıklama haberi verilir. Piyasa şeridi fiyatlarını `haber_video.py` kendisi çeker, elle fiyat yazılmaz.

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| AA Ekonomi | A | `https://www.aa.com.tr/tr/rss/default?cat=ekonomi` | 200, 30 haber |
| TRT Haber Ekonomi | A | `https://www.trthaber.com/ekonomi_articles.rss` | 200, 60 haber |
| TCMB (tcmb.gov.tr) | A | Günlük resmi kurlar: `https://www.tcmb.gov.tr/kurlar/today.xml`; duyurular: `https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin` (RSS yok) | 200 |
| NTV Ekonomi | B | `https://www.ntv.com.tr/ekonomi.rss` | 200, 20 haber |
| Habertürk Ekonomi | B | `https://www.haberturk.com/rss/ekonomi.xml` | 200, 30 haber |
| CNN Türk Ekonomi | B | `https://www.cnnturk.com/feed/rss/ekonomi/news` | 200, 35 haber |
| BBC Business (İngilizce) | A | `https://feeds.bbci.co.uk/news/business/rss.xml` | 200, 53 haber |
| KAP (kap.org.tr) | C | `https://www.kap.org.tr` şirket bildirimleri; kod listesinde yok, haber ayrıca A/B'de doğrulanmalı | 200 |
| Bloomberg HT, Dünya | C | `https://www.bloomberght.com/rss`, `https://www.dunya.com/rss` | 200 |

## Spor
Maç haberi sadece büyük maçlarda verilir (derbi, milli maç, Avrupa kupası, final); ayrıntı `araclar/otomatik-haber.md`.

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| AA Spor | A | `https://www.aa.com.tr/tr/rss/default?cat=spor` (sayfa: `https://www.aa.com.tr/tr/spor`) | 200, 30 haber |
| TRT Haber Spor | A | `https://www.trthaber.com/spor_articles.rss` | 200, 60 haber |
| TRT Spor (trtspor.com.tr) | A | RSS yok, bulut ortamından `https://www.trtspor.com.tr` 403 veriyor; haber sayfası tek tek WebFetch ile açılabiliyorsa kullanılır, açılmıyorsa AA ya da TRT Haber Spor'a bak | RSS 403 |
| TFF (tff.org) | A | `https://www.tff.org` (resmi lig, fikstür, ceza ve federasyon açıklamaları; RSS yok) | 200 |
| BBC Sport (İngilizce) | A | `https://feeds.bbci.co.uk/sport/rss.xml`, `.../sport/football/rss.xml`, `.../sport/formula1/rss.xml`, `.../sport/basketball/rss.xml` | 200 (61, 76, 49, 17 haber) |
| NTV Spor | B | `https://www.ntv.com.tr/sporskor.rss` (eski `spor.rss` bu adrese yönlendiriyor) | 200, 20 haber |
| Habertürk Spor | B | `https://www.haberturk.com/rss/spor.xml` | 200, 30 haber |
| CNN Türk Spor | B | `https://www.cnnturk.com/feed/rss/spor/news` | 200, 35 haber |
| Hürriyet Spor | B | `https://www.hurriyet.com.tr/rss/spor` (dosya çok büyük, 400 KB) | 200, 86 haber |
| Kulüp siteleri, KAP | C | Resmi kulüp bildirimi için: kulübün sitesi ve `https://www.kap.org.tr`. Bulutta Fenerbahçe ve Beşiktaş siteleri 403, Galatasaray açılmadı; bildirim A kaynakta da görülmeden kullanılmaz | kısmen açılmıyor |
| Fanatik, Fotomaç, Sporx | C | Sadece ipucu | RSS: Fotomaç 200, Fanatik ve Sporx yok |

### Transfer söylentileri ve tek kaynaklı iddialar: ayrı uyarı
- **Rutin bültende** transfer söylentisi, "kulis", "iddia edildi", "gündemde", "görüşme yapıldığı öne sürüldü" türü haberler **seçilmez** (mevcut kural; `otomatik-haber.md` "iddia ve söylentiler"). Seçilen transfer haberi **resmen açıklanmış** olmalı: kulübün resmi açıklaması ya da KAP bildirimi, sonra A seviyesinde bir sitede (AA, TRT, BBC, TFF) yayımlanmış hâli.
- Bir transfer haberini sadece B ya da C seviyesi siteler (özellikle spor siteleri ve gazeteler) yazıyorsa, birden fazla site yazsa bile **iddiadır**: aynı kaynağı birbirinden aktarıyor olabilirler. Bağımsız köken sayılmaz.
- **Elle verilen haberde** Atahan iddia haberini isterse metinde kime ait olduğu açıkça yazılır ("... gazetesi iddia etti", "resmen açıklanmadı"), kesin bilgi gibi sunulmaz ve açıklamaya "İddia" olduğu belirtilir. Kişiyi ya da kulübü suçlu gösteren ifade yazılmaz.
- Bir kaynağın kendi ürettiği iddia (tek kaynaklı, adı verilmeyen kaynaklı, "iddia" etiketli) A seviyesinde bir sitede yayımlansa bile gerçek sayılmaz: A seviyesi o sitenin **doğruladığı** haberler için geçerlidir; haber "iddiaya göre" diye veriliyorsa seçilmez.

## Teknoloji ve bilim

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| AA Bilim-Teknoloji | A | `https://www.aa.com.tr/tr/rss/default?cat=bilim-teknoloji` | 200, 30 haber |
| TRT Haber Bilim-Teknoloji | A | `https://www.trthaber.com/bilim_teknoloji_articles.rss` | 200, 60 haber |
| BBC Technology, Science (İngilizce) | A | `https://feeds.bbci.co.uk/news/technology/rss.xml`, `https://feeds.bbci.co.uk/news/science_and_environment/rss.xml` | 200 (21, 42 haber) |
| NTV Teknoloji | B | `https://www.ntv.com.tr/teknoloji.rss` | 200, 20 haber |
| NASA | C | `https://www.nasa.gov/news-release/feed/` (birincil kaynak ama kod listesinde yok) | 200, 10 haber |
| ESA | C | `https://www.esa.int/rssfeed/Our_Activities/Space_Science` (kod listesinde yok) | 200, 15 haber |
| Webrazzi, ShiftDelete, DonanımHaber | C | `https://webrazzi.com/feed/`, `https://shiftdelete.net/feed`, `https://www.donanimhaber.com/rss/tum/` | hepsi 200 |

Ürün sızıntısı, "çıkacak" denen özellikler ve tek siteye dayanan teknoloji iddiaları (C seviyesi) iddiadır, seçilmez. NASA ve ESA bilgisi bir A/B sitede de çıkmışsa o site kaynak yazılır.

## Sağlık
Sağlık iddiaları, ilaç ve tedavi önerileri seçilmez (kural). Sadece resmî kurum duyurusu (ör. aşı takvimi, kampanya, Sağlık Bakanlığı açıklaması) haber olabilir.

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| Sağlık Bakanlığı (saglik.gov.tr) | A | `https://www.saglik.gov.tr` (RSS yok) | 200 |
| AA Sağlık | A | `https://www.aa.com.tr/tr/rss/default?cat=saglik` | 200, 30 haber |
| TRT Haber Sağlık | A | `https://www.trthaber.com/saglik_articles.rss` | 200, 60 haber |
| BBC Health (İngilizce) | A | `https://feeds.bbci.co.uk/news/health/rss.xml` | 200, 53 haber |
| NTV Sağlık | B | `https://www.ntv.com.tr/saglik.rss` | 200, 20 haber |
| WHO (who.int) | C | `https://www.who.int/rss-feeds/news-english.xml` (kod listesinde yok) | 200, 83 haber |

## Hava ve deprem
Hava uyarısında nerede, ne zaman, kaç km/saat ya da kaç mm ve günlük hayata etkisi kaynakta yazmalı. Deprem haberi ölüm içeriyorsa seçilmez; sadece bitmiş, can kaybı olmayan olay ve resmî veriyle.

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| MGM (mgm.gov.tr) | A | `https://www.mgm.gov.tr` (resmi uyarılar sayfada; RSS yok, eski `FTPDATA` ve `uyari.aspx` adresleri artık 404) | 200 |
| AFAD (afad.gov.tr) | A | Son depremler (sayfa): `https://deprem.afad.gov.tr/last-earthquakes.html`; veri (JSON): `https://deprem.afad.gov.tr/apiv2/event/filter?limit=10` | 200 (JSON, 15 Aralık 19:10 tarihli kayıtlar geldi) |
| Kandilli Rasathanesi (boun.edu.tr) | C | `http://www.koeri.boun.edu.tr/scripts/lst0.asp` (alan adı `.gov.tr` değil; kod listesinde yok, deprem AFAD'da da doğrulanmalı) | 200 |
| USGS | C | `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_week.atom` (dünya depremleri, kod listesinde yok) | 200, 2 kayıt |
| AA, TRT Haber, NTV | A/B | Genel gündem akışlarında "meteoroloji", "deprem" arayın | |

## Dünya

| Kaynak | Seviye | Adres | Test |
|---|---|---|---|
| AA Dünya | A | `https://www.aa.com.tr/tr/rss/default?cat=dunya` (İngilizce: `https://www.aa.com.tr/en/rss/default?cat=world`) | 200, 30 ve 20 haber |
| TRT Haber Dünya | A | `https://www.trthaber.com/dunya_articles.rss` | 200, 60 haber |
| BBC World (İngilizce) | A | `https://feeds.bbci.co.uk/news/world/rss.xml` | 200, 25 haber |
| DW İngilizce | A | `https://rss.dw.com/xml/rss-en-all` | 200, 141 haber |
| Reuters, AP | A | Bulut ortamından açılmıyor: `reuters.com` 401, eski `feeds.reuters.com` kapalı, `apnews.com` 403. Haber başka sitede bu ajansın adıyla geçiyorsa köken olarak yazılır; ajans sayfası WebFetch ile açılırsa A sayılır | RSS erişilemedi |
| NTV Dünya | B | `https://www.ntv.com.tr/dunya.rss` | 200, 20 haber |
| CNN Türk Dünya | B | `https://www.cnnturk.com/feed/rss/dunya/news` | 200, 35 haber |
| Euronews | B | `https://tr.euronews.com/rss`, İngilizce `https://www.euronews.com/rss` | 200, 50 haber |

Siyasi haberler (liderler, zirveler, seçimler, diplomasi) hiçbir seviyede seçilmez; savaş, terör ve ölüm de seçilmez (ölüm olmayan şiddet ve kaza: CLAUDE.md "Şiddet, kaza ve yaralanma"). Dış ülkelerin siyaset dışı haberleri serbesttir; ekonomi yönü istisnası için `otomatik-haber.md` "Gündem önce".

## Kaynak seçerken kısa kurallar
1. Önce A seviyesindeki RSS akışlarına bak (`python3 araclar/haber_topla.py`), sonra gerekirse konuya özel adrese git. Genel arama ile kaynak aramak son çaredir.
2. A sitesinde bulduğun haberi o sayfadan oku; B sitesinde bulursan ikinci bağımsız kökeni ara. Aynı ajansı aktaran iki site tek köken sayılır.
3. Başlıkta "iddia", "kulis", "öne sürüldü", "gündemde", "söylenti" geçiyorsa haber rutin bültende kullanılmaz.
4. Tek bir C seviyesi site yeterli değildir; haber A ya da B sitesinde de çıkmadan kaynak yazılmaz.
5. Kaynak çelişirse ya da konu hassassa paylaşım yapılmaz.
6. Çalışmayan adres için tahminle başka adres yazma; `kaynak_test.py` çalıştırıp durumu güncelle.
