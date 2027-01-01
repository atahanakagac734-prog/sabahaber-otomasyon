# MUGEM: bu uçak denizin ortasında nasıl duracak? (3D, 1 Ocak 2027)
Atahan konuyu seçti (KIZILELMA'dan sonra gemi, "11 madde ile"); akışı ikinci denemede onayladı, pist karşılaştırması ve son soru onun.
Sıra: uçak güverteye vurur (kanca) > tek başına deniz > gemi sisten çıkar > 2,5 futbol sahası > kanca halatı yakalar > pist = 10 gemi > bu kısa güverteden nasıl kalkar > rampa > gemi yapılıyor, 27 Eylül > tarihe yetişir mi > takip et, art yakıcıyla fırlayış
- Gönderme: `haber.json`. Söylenen son soru Atahan'ın kelimeleri ("son soru sence tarihe yetişir mi olsun"); "arkadaş" geçmediği için `metin_kontrol.py` tek HATA verir, çağrı açıklamada.
- Kaynak: AA analiz 03.11.2026 (285 m, 12 derece rampa, denize iniş 27.09.2027, hizmet 2032), Army Recognition (halatlı iniş alanı, rampa, katapult yok), AA 17.09.2026 (İstanbul Havalimanı yeni pisti 2.820 m). Hesap bizim: 285/105 = 2,7; 2820/285 = 9,9.
- Gemi bitmiş gibi anlatılmaz: "Gemi yapılıyor", tersane sahnesi, "Temsili 3D animasyon" yazısı.
- Hareket: iniş vuruşu ve yaylanma, halatın gerilmesi, durunca hafif geri kaçış; rampada hızlanma; sonda ateşten önce geri çekilme.
- Işık: alçak sıcak güneş iskeleden, güverteden yansıma (`uGnd`); kamera her sahnede güneşli tarafta.
- Kamera: güverte hizası, üstten ölçü planları, rampada yandan. Ses: jet sürekli, `teker_ciglik`, `halat`, `deniz`, bloklarda vuruş; müzik `gerilim`.
- 11 teknik: kodla model (`gemi.js`, `kizil.js`), displacement deniz, instancing (parktaki uçaklar, 10 gemi), PBR, gölge haritası + AO, IBL, eğime göre köpük, hacimli ışık, raymarching sis/duman, GPU kıvılcım, geminin bloklara ayrılıp birleşmesi.
- Çalıştırma (depo kökünden, K=bu klasör): `python3 $K/ses.py $K/video.json /tmp/g/ses` (aynı klasörde ikinci kez çalıştırma, ses iki kat hızlanır; önce sil), `node $K/arazi.js /tmp/g/arazi.f32`, `node $K/cek.js /tmp/g/ses/kon.json /tmp/g/arazi.f32 /tmp/g/tam tum 1 4 4` (540 kare, ~40 dk, yarım kalırsa kaldığı yerden), `python3 $K/birles.py /tmp/g/ses /tmp/g/tam <çıktı>`. Hızlı deneme: `tum` yerine `1.2,5.6`, ölçek .36, örnek 1.
- `s.orn`: hızlı anlarda hareket bulanıklığı örnek sayısı; az olursa çizgi çizgi görünür.
- Hız: 3D katman 0,7 ölçekte ve kaydırmalı örneklerle çizilip tam boyda toplanır (`AYAR.ic`), deniz kapalı kalan piksellerde hesaplanmaz; yazı tam boy.
