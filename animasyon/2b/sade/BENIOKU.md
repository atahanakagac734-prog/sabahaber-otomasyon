# Sade olay videosu
Gerçek görüntülü olay haberinin biçimi (CLAUDE.md "Sade olay videosu"): tam ekran görüntü, dikey SabaHaber etiketi, yer etiketi, kısa başlık, sonda soru, müzik. Sunucu, seslendirme ve ses efekti yok; görüntünün kendi sesi duyulur. Örnek ayar: `animasyon/kutuphane/ozel/bursa_sade_goruntu/`.

Video klasörüne `ayar.json`, `yonetim.md`, `haber.json`, `aciklama.txt` (bültende `rapor.json` da) yazılır. `haber.json` `kanca` ve `gonderme_cumlesi` ekrandaki başlık ve sondaki soruyla aynıdır. Araç `video.mp4`, `kapak.jpg`, `muzik-atif.txt` yazar; `kontrol.jpg` yazmaz, kareler `--kare` ile ya da ffmpeg `tile` ile büyük boyda bakılır.

`ayar.json`'u kopyala, değiştir: `python3 animasyon/2b/sade/uret.py <kaynak.mp4> <ayar.json> <çıktı> [--kare 0,1.5,9]` (`--kare` sadece o anların karelerini ve kapağı yazar; tam üretim ~5 dk). Çıktıyı /tmp'ye yaz, sonra kopyala.
Bütün konumlar kaynak pikseli, kare numaraları kaynak videonun kare numarasıdır.
- `yer`, `yer_zaman`, `goruntu`: yer etiketi, göründüğü aralık (sn), görüntü sahibi. Yurt dışı olayında yer videoda söylenmez: `yer_zaman` [99, 99] yapılır ve kapakta `"yer_yok": true` yazılır.
- `yazi`: etiketler; `satir` listesi, `boy`, `zaman` [açılış, kapanış]. İlk yazının (başlık) açılışı `-9`: 0. karede tam görünür. İlk `cekim` kadrajı konu tek bakışta seçilecek kadar yakın olur; `--kare 0` ile bak.
- İsteğe bağlı: `yazi` ve `kapak` içinde `alt` (yazının alt kenarı, varsayılan 1400; konu altta kalıyorsa yazıyı üste al, ör. 560), kökte `keskin` (varsayılan 85). Yumuşak güvenlik kamerasında kadraj geniş tutulur (yakınlaştırma bulanıklığı büyütür) ve `keskin` 30-40 yapılır.
- `kapak`: yazı, `kare` numarası, `kadraj` [sol, üst, genişlik].
- `kaynak_kare`: kullanılan aralık. `bolge` [sol, üst, en, boy]: başka kanalın yazısı dışarıda kalacak bölüm.
- `cekim`: her çekimde `zaman` [[video sn, kare no]...] (hız buradan: aralık uzarsa ağır çekim) ve `kadraj` [[kare no, sol, üst, genişlik]...]. Yükseklik genişlikten hesaplanır (x 16/9).
- `yasak`: görünmemesi gereken kutular [ad, ilk kare, son kare, [x0, y0, x1, y1]]; kadraj değerse araç durur.
- `sabit_logo`: basılı kırmızı ajans logosunun kutusu; ara karelerde dağılmasın diye ayrılıp aynen geri konur. Yoksa boş liste.
- `bulanik`: her iz [kare no, x, y, yarı en, yarı boy]; `bicim: kutu` plaka için. Her kare büyük boyda kontrol edilir.
- Sağ üstteki geri sayan saati araç kendisi çizer (CLAUDE.md, 2 Ocak 2027 denemesi): ortası x 906, y 298. Yazıyı ya da konuyu orada tutma. Kapakta yoktur.
- `muzik`: haberin havası; görüntünün sesinin altında kısık çalar. Ses efekti eklenmez.
- `ses`: varsayılan `true`, görüntünün kendi sesi önde (çekim zamanlarına oturtulur, yavaş çekimde ses de yavaşlar). Başka kanalın spikeri ya da müziği varsa `false`.
