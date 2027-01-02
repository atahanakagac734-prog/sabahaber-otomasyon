# Avatarlı bölünmüş ekran (deneme, 23 Aralık 2026)
Üst yarıda haberi anlatan çizim, alt yarıda konuşan sunucu. İlk video 23 Aralık 2026'da Atahan'ın onayıyla paylaşıldı. Avatar 24 Aralık 2026'da baştan çizildi (Atahan: "avatara özen göster, gerçekten güzel olsun"). Aynı gün yarı gerçekçi yüz denendi, Atahan "çok uncanny gelio, bide kolları düzelt" dedi: gövde ve kollar sade çizildi (dirsek masadan kalkar), yüz Atahan'ın isteğiyle 23 Aralık'ta yayınlanan videodaki yüzdür. Yüz gerçekçileştirilmez. Rutin bültende anlatım gerektiren haberlerde kullanılır (CLAUDE.md "Avatarlı bülten"); görüntülü olayda `animasyon/2b/sade/`.

`python3 animasyon/2b/avatar/uret.py <klasör> [--cikti <klasör>] [--kare 1,3.5,8] [--piyasa-yok]` (tam üretim 2-3 dakika). Örnek: `animasyon/kutuphane/ozel/fiyat_denetimi_avatar_2b/`.

- `video.json`: `seslendirme` sırayla okunur, zamanlar kendiliğinden hesaplanır. `/` altyazı sayfasını böler, `{2 milyon|iki milyon}` ekranda birinciyi yazar, ikinciyi okur. `sesler` için kodla yazılan efektler kullanılır (`araclar/sahne_sesleri.py`); stok kayıtlardan sadece gerilim anında `yikilma` ve `kaya_dusmesi` açıktır (CLAUDE.md "Ses efektleri"). `sesler` ve `kapak` anı kelimeye bağlanabilir: `"s4:3+0.1"` = s4 cümlesinin 3. kelimesi (0'dan sayılır) + 0,1 sn.
- `video.json` `"muzik"`: haberin havası: `gerilim`, `huzun`, `merak`, `bilgi`, `neseli`, `enerji` (CLAUDE.md "Müzik"). Aracın yazdığı "AÇIKLAMAYA EKLE" satırı açıklamaya eklenir.
- `sahne.js`: `SAHNE.ciz(t)` üst yarıyı çizer (görünür alan y 390..925). `kb('s4',4)` kelimenin başladığı an.
- `SAHNE.sunucu`: `bas`, `sol`, `sag` duruş listeleri; değer sırası örneğin sonunda yazılı.
- El hareketi dengeli olur (Atahan, 23 Aralık 2026: önce "elleri sürekli hareket ediyor", sonra "hiç hareket etmemiş"): her cümlede anlatılana uyan tek hareket, aralarda eller masada; kalkan el titremez. Haberde bir eşya geçiyorsa sunucu onu eline alır.
- `SAHNE.telefon` ({x, al, birak, ekran}) sunucuya masadan telefon aldırır, `SAHNE.ust(t)` iki yarının üstüne çizer (ör. telefondan yukarı uçan bildirim).
- `video.json` `"kapak_ozel": true` ise kapak, `SAHNE.kapak` doğruyken `sahne.js`'in çizdiği yazıyla ayrıca üretilir. Örnek: `animasyon/kutuphane/ozel/bursa_ayna_goruntu/`.
- `video.json`'da cümleye `"ara": 0.55` yazılırsa sonrasında o kadar beklenir.
- `video.json` kökünde `"on_bosluk": 1.4` yazılırsa ilk cümle o saniyede başlar (varsayılan 0.1). Gerçek görüntülü olay haberinde "foreshadowing" açılışı içindir: ~1 sn konuşmasız çarpıcı an, kısa geri sarma, sonra görüntü baştan. Örnek: `animasyon/kutuphane/ozel/besiktas_agac_goruntu/`.
- Stüdyo (27 Aralık 2026'dan itibaren): `studyo3d.js` spikeri 3D çizilmiş stüdyoya oturtur, ışık, gölge ve yansıma verir; `uret.py` kendisi ekler. `SAHNE.vakit` 'gece' ise gece şehri, değilse akşam şehri gelir. Masa üstü y 1743-1857 arasıdır, spiker eskisinden 40 px aşağıdadır. Stüdyo resmini yeniden çizmek için: `animasyon/3d/avatar/cek.js` başındaki komut.
- **Spiker (31 Aralık 2026'dan itibaren): `spiker.js`.** `avatar.js`'teki `sunucu`nun yerine geçer; jest, yüz, kıyafet, vakit ve telefon aynı biçimde yazılır, eski `sahne.js` dosyaları değişmeden çalışır. Gövde başla birlikte yaslanır, el masadan dışa kayıp yükselir (göğüsten ve omuzdan geçmez). El sallatmak için `SAHNE.salla:[[baş,son,1]]` (1 sağdaki, -1 soldaki el; o sırada el `anlat` duruşunda olmalı).
- 3D bardak stüdyo resminin parçasıdır; `studyo3d-on-*.png` onu spikerin önüne koyar. Yazı değişecekse `animasyon/3d/avatar/spiker.js` içindeki metin düzeltilip `python3 animasyon/3d/avatar/esya.py` çalıştırılır. Masaya isimlik konmaz (CLAUDE.md).
- Avatar üstte (31 Aralık 2026, deneme; sadece Atahan isterse): `SAHNE.duzen:'ust'`. Avatar y 0..975, çizim y 975..1920 arasındadır; önemli olan y 1100-1500 arasında kalır, konuşma yazısı sınırın hemen altındadır, piyasa şeridi çizilmez (`--piyasa-yok`). Örnek: `animasyon/kutuphane/ozel/ediz_satranc_avatar_2b/`.
- Sağ üstteki geri sayan saati araç kendisi çizer (CLAUDE.md, 2 Ocak 2027 denemesi): `geriSay()`, `animasyon/2b/ortak.js`. Sahne kendi sayacını çiziyorsa `SAHNE.sayac=false`. 1 dakikalık ders örneği: `animasyon/kutuphane/ozel/fizik_sinavi_avatar_2b/`.
- `hizala.py` harflerin zamanını sesten bulur, ağız şeklini çıkarır; ek paket gerekmez. Gemini ses vermezse video üretilmez, çünkü sunucu sessiz kalamaz.

## Rutin bültende kullanım
1. Bülten klasörüne `yonetim.md`, `video.json`, `sahne.js` yaz. Cümleler tam seslendirilir, bu yüzden metin kısa olur: en fazla 6 kısa cümle, toplam 30-40 kelime, 15-16 sn (en fazla 18). Sade günlük Türkçe; `"son_bosluk": 0.2`. İlk cümle `haber.json`'daki `kanca` ile kelimesi kelimesine aynıdır, son cümle "Takip et." olur; ondan önceki cümle `haber.json` `gonderme_cumlesi`dir (CLAUDE.md "Arkadaşa gönderilecek video"). Sıra kuralı geçerli: izleyicinin işine yarayan bilgi başta.
2. Üst yarıda haberi anlatan olay çizilir; görünür alan y 390..860 (altında 866-922 arasında piyasa şeridi, sonra altyazı var). Her cümlede yeni bir şey olur ve söylenen kelimeye bağlanır (`kb('s2',3)`). Örnekteki market sahnesi kopyalanmaz.
   **İnsan figürü** (Atahan, 26 Aralık 2026: "gövde animasyonları kötü olmuş"): üst yarıdaki kişiler `FIGUR.ciz` ile (`animasyon/2b/insan.js`, kendiliğinden yüklenir), tam boy ve `py` en fazla 846 olacak şekilde çizilir; piyasa şeridi, kart ve başlık figürü kesmez. Kurallar ve kullanım: `animasyon/2b/BENIOKU.md` "İnsan figürü".
3. Sunucu hazır jestlerle oynatılır, elle koordinat yazmak gerekmez:
```js
LAC='#12304A';MER='#F0522B';          // tema (const/let yazma)
var SAHNE={kategori:'EKONOMİ',kaynak:'AA',kes:[0,KON.sure],yazi:[],ciz:sahne,
 kiyafet:'lacivert',                   // lacivert | antrasit | yesil | turuncu: önceki avatarlı videodakinden farklı seç
 vakit:'aksam',                        // pencere: aksam (18:00 bülteni) | gece (21:30 bülteni)
 sunucu:oyun([[0,'dinlen','sicak'],[kb('s1',2),'anlat','saskin'],[kb('s2',0),'dinlen'],[kb('s2',3),'yukari','yukari'],[kb('s6',0),'onay','gulus']])};
```
   Jestler: `dinlen` (eller masada), `anlat`, `anlatSol`, `ikiEl`, `yukari` (üstteki çizimi gösterir), `yukariSol`, `bir`, `iki`, `uc` (sayar), `gogus`, `onay`. Yüzler: `sicak`, `anlat`, `ciddi`, `saskin`, `yukari`, `yukariSol`, `merak`, `gulus`.
   Her cümlede en çok bir jest, jestler arasında `dinlen`; aynı jest art arda gelmez. Üzücü haberde `gulus` ve `onay` yok.
4. `--kare` ile her cümleden en az bir kareye bak, düzelt, sonra tam üret. `video.mp4`, `kapak.jpg`, `kontrol.jpg` bülten klasörüne yazılır; `kapak` anında sunucunun gözü açık, kanca okunur olsun.
5. Avatarın kendi çizimi (`spiker.js`, `avatar.js`) ve stüdyosu (`studyo3d.js`) bültende değiştirilmez.
6. Araç `seslendirme üretilemedi` derse (Gemini limiti) ya da iki düzeltmeden sonra hâlâ hata verirse bülten normal 2B ile yapılır (`animasyon/2b/uret.py`), nedeni günlüğe yazılır.
