# KAAN'ın füzesi yok mu? 3D deneme (27 Aralık 2026, 16:52 paylaşıldı)
Atahan'ın isteği: 2B KAAN videosunun 11 teknikle 3D hali. Karar verilene kadar 2B kuralı geçerlidir.
- Sıra: füzesi yok mu > kanat altı bilerek boş > dışarıdaki füze radarda ele verir > füzeler kapaklı yuvada > radar yakalar mı > takip et
- Işık: altın saat, "Çünkü" ile akşama döner, yuva ışığı tek odak. Kamera: 10,5 saniye kesintisiz, sonra iki kesme.
- Parçalanan şey dışarıdaki temsili füzelerdir ("böyle olmayacak" anlamında), gerçek bir olay değildir.
- Teknikler: model.js (procedural modeling, Voronoi parçalama), arazi.js (displacement + erozyon), motor.js (PBR, gölge haritası, IBL, eğime göre kar, hacimli ışık, raymarching duman/bulut, parçacık), cizim.js (instancing), kaplama.js (boya dokusu), sahne.js (zaman, kamera), yazi.js (yazılar).
- Çalıştırma (depo kökünden, K=bu klasör, ara dosyalar /tmp/k3): `python3 $K/ses.py $K/video.json /tmp/k3/ses`, `node $K/arazi.js /tmp/k3/arazi.f32`, `node $K/cek.js /tmp/k3/ses/kon.json /tmp/k3/arazi.f32 /tmp/k3/tam tum 1 4 2`, `python3 $K/birles.py`. Tek kare için `tum` yerine `1.2,5.6`; hızlı önizleme için ölçek .3, örnek 2.
- Süre: 413 kare 4 çekirdekte GPU'suz yaklaşık 27 dakika; yarıda kalırsa aynı komut kaldığı kareden sürer. Önizleme 2 dakika.
- Kaynak: TUSAŞ KAAN sayfası, AA 25 Aralık 2026. Referans fotoğraflar yalnızca oran ölçmek için kullanıldı.
