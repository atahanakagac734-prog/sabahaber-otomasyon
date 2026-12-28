# 2B haber videosu

Atahan'ın kuralı (22 Aralık 2026): "Bundan sonra videoları Opus 5.6 kullanarak 2D şeklinde yap." Örnek alınan video: `animasyon/kutuphane/ozel/starship_2b/`.

Çatı (yazılar, üst şerit, kaynak satırı, piyasa şeridi, kapanış, doku, ses, birleştirme) hazırdır. Her haber için sadece iki dosya yazılır: `sahne.js` (haberi anlatan çizim) ve `video.json` (seslendirme ve efektler).

## Adımlar
1. Örneği aç: `animasyon/kutuphane/ozel/starship_2b/sahne.js` ve `video.json`. Yardımcılar: `animasyon/2b/ortak.js`.
2. `yonetim.md` yaz: tek cümlelik fikir, hareket, renk, kamera, ses.
3. `sahne.js` ve `video.json` yaz.
4. Kareleri hızlıca gör: `python3 animasyon/2b/uret.py <klasör> --kare 0.5,2,4,7,10,14,18`, sonra `kontrol.jpg`'yi aç. Her bölümden en az iki kareye bak, düzelt, tekrarla.
5. Tamamını üret: `python3 animasyon/2b/uret.py <klasör>` (yaklaşık 1-2 dakika). `video.mp4`, `kapak.jpg`, `kontrol.jpg` çıkar. Üçünü de kontrol et.
6. `sahne.js`, `video.json` ve `yonetim.md`'yi `animasyon/kutuphane/ozel/<kısa_ad>_2b/` klasörüne kopyala, `KATALOG.md`'ye satır ekle.

## sahne.js
```js
// istersen tema: LAC='#1B2A41'; MER='#E4572E';   (LAC panel, MER vurgu, KREM yazı, HAR ve TUR ikinci renkler)
function sahne(t){ /* t: videonun saniyesi. x: 2B canvas. Sadece y 350..PAN (1040) arası görünür alan. */ }
var SAHNE={kategori:'EKONOMİ',kaynak:'AA',
 kes:[0,3.2,7,11,15,19,20.3],      // bölüm başlangıçları; son iki değer: kapanışın başı ve videonun sonu
 ciz:sahne,
 yazi:[{b:'Kanca cümlesi',v:['vurgulu','kelimeler']},
       {b:'Başlık en fazla iki satır',v:['iki'],a:'Alt cümle, en fazla iki satır.'}],   // bölüm sayısı kadar
 kapanis(l){ /* isteğe bağlı: kapanış ekranının sağ altına büyük bir çizim */ }};
```
- `altlik(t)` (isteğe bağlı, sadece tanıtım gibi haber olmayan videoda): kaynak satırının yerine kendi alt satırını çizer. Haber videosunda kullanılmaz, kaynak satırı kalır.
- `bek` ve `bn`: başlığın `bn` numaralı kelimesinden sonrasını `bek` saniye geciktirir (cevap, çizimdeki olayla aynı anda gelsin).
- Araç satır sayısını, taşmayı, seslendirmenin üst üste binmesini denetler ve `HATA` ile durur.

## İnsan figürü (Atahan, 26 Aralık 2026: "İnsan animasyonlarına biraz daha dikkat et. Çok orantısız yapmışsın.")
İnsan her zaman `animasyon/2b/insan.js` ile çizilir (`FIGUR`, kendiliğinden yüklenir); sahnede elle baş, gövde, kol çizilmez.
- Ölçü 7 baş boydur ve değiştirilmez: boy küçültülür, gövde ya da baş ayrı ölçeklenmez. Eklemler (omuz, dirsek, bilek, kalça, diz, ayak bileği) hazırdır.
- Figür tam boy görünür: `py` ayağın bastığı yerdir (avatarlı videoda en fazla 846). Kart, şerit, altyazı ve başlık figürü kesmez; kalkan el için boyun 1,25 katı yer bırakılır. Yer yoksa yazı küçülür ya da yana alınır.
- Hareket yapan kişi yandan çizilir (`gor:'yan'`); sırt ya da ön görünüş duran, el sallayan kişi içindir. Yüz çizilmez.
```js
FIGUR.ciz(px, py, boy, {gor:'yan', yon:1,              // yan | on | arka; yon 1 sağa, -1 sola bakar
 ten, sac, ust, alt, serit, ayakkabi, corap, bant, bilek, sacTur:'kisa',  // renkler; sacTur: kisa | uzun | topuz
 kol:'kisa', altBoy:'uzun',                            // kol: yok (forma) | kisa | uzun; altBoy: kisa (şort) | uzun (pantolon)
 egim:.1, bas:0, zipla:0,                              // gövde eğimi, baş eğimi (radyan), yerden yükseklik (px)
 bacA:[kalça,diz], bacU:[..], kolA:[omuz,dirsek], kolU:[..],   // A bakana yakın (önden/arkadan: ekranda sağ), U uzak. 0 aşağı, + öne/dışa, pi yukarı
 elA:[x,y,ağırlık,1], elU:[..],                        // avuç ekranda bu noktaya gider, dirsek kendisi bükülür (top, telefon, çak)
 elTur:'rahat', yazi:'BABA', arada:H=>{}});            // elTur (elTurA/elTurU): rahat | acik | tut | yumruk; arada: gövde ile ön kol arasına çizim
FIGUR.yuru(yol/34,.45)                                  // yürüyüş duruşu; faz gidilen yola bağlanır ki ayak kaymasın. 1: koşu
FIGUR.gec(a,b,k)                                        // iki duruş arası geçiş. Hazır duruşlar: FIGUR.DUR.dik, hazir, sicra, sut
```
- Diz geriye, dirsek öne bükülür: yandan `diz <= kalça`, `dirsek >= omuz`. Sıçramadan önce çömelme, inişte diz kırma olur.
- Dönüş değeri iskelettir (`H.elA`, `H.bas`, `H.tepe`...): eşya ve ad etiketi buna bağlanır.
- Tam üretimden önce en az üç hareketli kareye tam boyda bakılır: el eşyaya değiyor mu, ayak yerde mi, bir şey figürü kesiyor mu? Örnek: `animasyon/kutuphane/ozel/lebron_ogul_avatar_2b/`.

## video.json
- `seslendirme`: `ad`, `bas` (saniye), `metin`, `heyecan`. İlki `kanca` ve 0.1. saniyede; sonuncusu `kapanis`. Sadece başlıklar okunur, alt cümle okunmaz.
- `sesler`: `[saniye, "ad", hacim, süre]`; önce gerçek kayıtlar (`python3 araclar/efekt_kutuphane.py`, kural: CLAUDE.md "Gerçek ses efektleri"), orada yoksa kodlu adlar `araclar/sahne_sesleri.py` içinde, ayrıca `whoosh`, `vurus`, `tik`, `zil`.
- `muzik`: haberin havası: `gerilim`, `huzun`, `merak`, `bilgi`, `neseli`, `enerji` (CLAUDE.md "Müzik"). Aracın yazdığı atıf satırı açıklamaya eklenir. `kapak_sn`: kapağın alınacağı an.

## Kalite ölçüsü
- Bilgi sırası: izleyicinin işine yarayan ya da onu ilgilendiren bilgi başa gelir, sona kalmaz (CLAUDE.md "Bilgi sırası").
- Çizim haberin kendisini anlatır: olay ekranda olur (kol kapanır, fiyat etiketi değişir, kuyruk uzar). Ortada duran simge ve üstünde yazı yetmez.
- Mümkünse tek kesintisiz çekim: kamera bir bölümden ötekine kayar. Kanca olayı en heyecanlı yerde keser, cevap sonra gelir.
- Her video farklı bir dünya ve farklı renkler kullanır; Starship sahnesi kopyalanıp rengi değiştirilmez.
- Hiçbir şey sabit hızda gitmez (`eo`, `eio`, `asma`, `egri`). Hazırlık ve takip hareketi olur. Müziğe göre zıplayan zoom yok.
- Karede en fazla 6 parça. Rakam, isim ve olay sadece kaynakta yazan. Marka logosu, gerçek kişi yüzü, kaza, silah, çocuk çizilmez; kişi gerekiyorsa yüzsüz, oranlı figür (`insan.js`).
- Stok fotoğraf ve kredi harcayan araç kullanılmaz.
