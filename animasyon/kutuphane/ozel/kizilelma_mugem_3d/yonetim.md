# KIZILELMA: içinde pilot yok, kim uçuruyor? (3D, 1 Ocak 2027)
Atahan konuyu kareden seçti ("şimdi kızıl elma sonra gemi"); "arkaplana çok uğraşıp uçağın renderini kısma sakın". Motor `kaan_fuze_3d`'den geldi.
Sıra: kim uçuruyor > kokpit bile yok > iki tanesi kendi kendine yan yana uçtu > ama pilotu var > pilot yerde, ekran başında > arkadaşın uçurabilir mi > takip et
- Gönderme: uçağa meraklı biri, pilot olmak isteyen arkadaşına. Kaynak: TRT Haber foto galeri 75188 ve İHA (kalkış/inişte 2 pilot, görevde 1 pilot, yer kontrol istasyonu), Baykar 27.12.2025 (otonom kol uçuşu), NTV 22.12.2026 (5 uçak).
- Hareket: uçak yatık girer, düzelir; burna kayış; kol uçuşunda ikinci uçak yerine oturur; odada ekrana yaklaşma, aynı görüntüyle dışarı kesme.
- Işık: serin sabah, odada tek ışık ekranlar; kapanış gün doğumu. Ses: jet, kokpit kırılınca pat/tink; müzik `merak` (kodla).
- 11 teknik: procedural modeling (`kizil.js`, `oda.js`), displacement (`arazi.js`), instancing (kar/kıvılcım, pano ağaçları kapalı), PBR boya ve metal, gölge haritası + köşe AO (`aoPisir`), IBL, eğime göre kar, hacimli ışık, raymarching bulut/duman, GPU parçacık, Voronoi parçalama (hayalet kokpit).
- Çalıştırma (depo kökünden, K=bu klasör): `python3 $K/ses.py $K/video.json /tmp/k5/ses`, `node $K/arazi.js /tmp/k4/arazi.f32`, `node $K/cek.js /tmp/k5/ses/kon.json /tmp/k4/arazi.f32 /tmp/k5/tam tum 1 6 4`, `python3 $K/birles.py /tmp/k5/ses /tmp/k5/tam <çıktı>`. Tek kare: `tum` yerine `1.2,5.6`, ölçek .36, örnek 2. 476 kare yaklaşık 20 dakika.
- Gemi (MUGEM) sıradaki video: `gemi.js`, `kaplama.js` `guverteDoku`, `motor.js` `P.deniz` hazır. Seçim karesindeki sahne (kamera, ışık) ilk commit'teki `sahne.js`'de; `cek.js` AYAR'ına `gemi:true` eklenince model kurulur.
