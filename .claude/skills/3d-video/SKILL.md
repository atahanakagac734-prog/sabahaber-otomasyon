---
name: 3d-video
description: Kodla çizilen 3D video yapılırken ya da geliştirilirken kullan ("3D video yap", "KAAN'ın füzesi yok mu gibi", 3D sahne, kamera, ışık, model, efekt).
---
# 3D video

Örnek ve başlangıç noktası: `animasyon/kutuphane/ozel/kaan_fuze_3d/` (27 Aralık 2026). Önce `yonetim.md`'sini oku: çalıştırma komutları ve 11 teknik orada. `CLAUDE.md` her zaman üstündür; konu Atahan'dan gelir.

## Bizim motor
Kendi WebGL2 motorumuz, dış paket yok; GPU'suz Chromium'da çalışır. **three.js kurulu değil**; kurmak yeni paket demektir, önce Atahan'a sorulur.

| Dosya | İş |
|---|---|
| `model.js` | modelleri kodla kurar (`Ag`, `yuzey`, `kutu`) |
| `arazi.js` | arazi ve erozyon |
| `motor.js` | ışık, gölge, sis, bulut, duman, parçacık |
| `cizim.js`, `kaplama.js` | çizim sırası, boya dokusu |
| `sahne.js` | `SAHNE.durum(t)`: zaman, kamera, ışık, olaylar |
| `yazi.js` | kanca, altyazı, kapanış |
| `ses.py`, `cek.js`, `birles.py` | ses zamanları, kare çekimi, birleştirme |

Yeni video için klasör kopyalanır; `sahne.js`, `model.js`, `yazi.js`, `video.json` baştan yazılır. `birles.py` çıktı klasörü ve `/tmp/k3` yollarını güncelle. Eski videonun görünümü yeni diye sunulmaz.

## Sıra
1. Konu, kanca ve metin (`kanca-metin`), çekim planı (`yonetmen`).
2. 11 tekniğin her biri için sahnede ne yapacağını tek satır yaz.
3. Gri bloklarla kamera ve kompozisyon; `cek.js ... 1.2,5.6 .3 2` ile tek kare.
4. Model, ışık, malzeme, efekt. Her eklemeden sonra kareye bak.
5. Önizlemeyi Atahan'a göster; tam üretim yaklaşık 27 dakika (413 kare).
6. `son-kontrol`.

## Referanslar (yalnız gereken okunur)
| Konu | Dosya |
|---|---|
| kamera, lens, takip | `referanslar/kamera.md` |
| yerleşim, odak, boşluk | `referanslar/kompozisyon.md` |
| ışık, renk, kontrast | `referanslar/isik.md` |
| hareket, zaman çizelgesi | `referanslar/hareket.md` |
| model kalitesi, pah, kesişme | `referanslar/model.md` |
| boya, pürüz, metal | `referanslar/malzeme.md` |
| duman, kıvılcım, çarpma | `referanslar/efekt.md` |
| gökyüzü, sis, mesafe | `referanslar/atmosfer.md` |
| kare kare kalite denetimi | `referanslar/kontrol.md` |

Referanslar İngilizce ve three.js ya da yapay zeka görseli için yazıldı: **fikirleri al, kodunu ve araç komutlarını değil**; fikri kendi motorumuza uyarla. Higgsfield gibi kredi harcayan araç kullanılmaz.
