# Sade olay videosu: Bursa'da aynaya tutunan yaya (deneme, 31 Aralık 2026)
İstek (Atahan): "olay haberlerini bu formatta atmayı deneyelim mi, çok anlatılacak bir şey yok zaten, sadece video ve SabaHaber". Sunucu ve seslendirme yok; tam ekran gerçek görüntü, dikey SabaHaber etiketi, yer etiketi, kısa başlık, sonda soru. Yeni biçim olduğu için önce Atahan'a gösterilir, onaysız paylaşılmaz.

Fikir: foreshadowing hook. İlk 1 sn çarpma anı (yaya kaputun üstündeyken kesilir), sonra görüntü baştan; nasıl kurtulduğu 9. saniyeye kadar açık.
Gönderme: Refleksine güvenen birinin arkadaşı ona gönderir, "sen yapabilir miydin?" diye sormak için.
Kanca adayları: "SADECE KARŞIYA GEÇİYORDU" (seçildi: az önceki çarpmayla çelişir, sonucu söylemez) | "ÇARPACAĞINI ANLADI" | "ARABA ÜSTÜNE GELDİ" | "SON ANDA SIÇRADI" | "AYNAYA TUTUNDU" (sonucu söylüyor, elendi)
Sıra: çarpma anı (0-1) > yola giren adam (1-3,2) > araba çıkar, adam fark eder (3,2-4,4) > ağır çekim sıçrama ve çarpma (4,4-7,2) > aynaya tutunur, ayakta kalır (7,2-10,2) > yakın plan tekrar ve soru (10,2-14).
Hareket: kaynaktaki tekrar kareler atılır, 8 kat ara kare; hız ve kamera anahtarları zamanda yumuşatılır. Kadraj arabaya, sonra adama kayar.
Işık: renk ve kontrast biraz artar, karartma yok. Kesmelerde kısa beyaz geçiş.
Ses: müzik gerilim (E5 parçası), vuruş, whoosh, kısık motor. Orijinal ses, konuşma ve insan sesi yok.
Bulanık: yayanın yüzü ve plaka. Arabadakiler camda siluet, kaldırımdaki kadın arkadan, dükkan önündekilerin başı kare dışında: seçilmiyor.
Dikkat: kaynağın ilk 3 saniyesinde telefonun ses göstergesi var, kullanılmaz. TRT etiketleri kadraj dışında ("yasak" denetler). DHA logosu kalır.
Kaynak: DHA, Milliyet, TRT Haber. Görüntü: DHA. Kaynak video depoda yok.

## Başka olay için
`ayar.json`'u kopyala, değiştir: `python3 uret.py <kaynak.mp4> <ayar.json> <çıktı> [--kare 0,1.5,9]` (`--kare` sadece o anların karelerini ve kapağı yazar; tam üretim ~5 dk). Çıktıyı /tmp'ye yaz, sonra kopyala.
Bütün konumlar kaynak pikseli, kare numaraları kaynak videonun kare numarasıdır.
- `yer`, `yer_zaman`, `goruntu`: yer etiketi, göründüğü aralık (sn), görüntü sahibi. Yurt dışı olayında yer videoda söylenmez: `yer_zaman` [99, 99] yapılır ve kapakta `"yer_yok": true` yazılır.
- `yazi`: etiketler; `satir` listesi, `boy`, `zaman` [açılış, kapanış].
- `kapak`: yazı, `kare` numarası, `kadraj` [sol, üst, genişlik].
- `kaynak_kare`: kullanılan aralık. `bolge` [sol, üst, en, boy]: başka kanalın yazısı dışarıda kalacak bölüm.
- `cekim`: her çekimde `zaman` [[video sn, kare no]...] (hız buradan: aralık uzarsa ağır çekim) ve `kadraj` [[kare no, sol, üst, genişlik]...]. Yükseklik genişlikten hesaplanır (x 16/9).
- `yasak`: görünmemesi gereken kutular [ad, ilk kare, son kare, [x0, y0, x1, y1]]; kadraj değerse araç durur.
- `sabit_logo`: basılı kırmızı ajans logosunun kutusu; ara karelerde dağılmasın diye ayrılıp aynen geri konur. Yoksa boş liste.
- `bulanik`: her iz [kare no, x, y, yarı en, yarı boy]; `bicim: kutu` plaka için. Her kare büyük boyda kontrol edilir.
- `sesler`: [sn, ad, hacim, (süre)]; adlar `araclar/sahne_sesleri.py` ve whoosh, vurus, tik, yukselen, zil. Yaralanmalı haberde yıkılma sesi yok.
