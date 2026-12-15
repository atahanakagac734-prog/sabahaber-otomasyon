# Konuya özel animasyonlar (kodla, ücretsiz)

Atahan'ın isteği (15 Aralık 2026): haberi anlatan animasyonlar. Para haberinde dönerek düşen para,
Ferrari haberinde ekrandan geçen araba, kurul toplantısında yuvarlak masa ve kafalarda baloncuk.
Ritme göre büyüyüp küçülen (zıplayan) arka plan yakınlaştırması kullanılmaz.

Kural: her şey kodla üretilir. Higgsfield gibi kredi harcayan görsel/video/ses aracı kullanılmaz.

## Kurulu araçlar

| Araç | Ne işe yarar | Lisans / ücret | Nerede |
|---|---|---|---|
| **Remotion** (React ile video) | Karakter, araba, para gibi nesneleri sahnede hareket ettirmek, yay (spring) fiziği, geçişler, kelime kelime yazı. Ana araç. | Bireyler ve en fazla 3 kişilik ekipler için ücretsiz | `animasyon/remotion/` |
| **Remotion agent skill'leri** | Claude Code'a Remotion'ı doğru kullanmayı öğreten resmi skill'ler (`remotion-best-practices`, `remotion-create`, `remotion-render`, `remotion-elements`, `remotion-captions`, `remotion-multimedia` ...) | Ücretsiz, Remotion ekibinin | `.claude/skills/remotion-*` |
| **pycairo** | Python'da yumuşak kenarlı vektör çizim (mevcut Pillow akışına eklenebilir) | Ücretsiz (LGPL/MPL) | `animasyon/requirements.txt` |
| **cairosvg** | CC0 SVG çizimleri (insan, masa, araba) kareye çevirir | Ücretsiz (LGPL) | `animasyon/requirements.txt` |
| **rlottie-python** | Hazır Lottie animasyonlarını (.json) kare kare PNG yapar, ffmpeg ile videoya eklenir | Ücretsiz (MIT) | `animasyon/requirements.txt` |
| ffmpeg, Pillow, numpy | Zaten kurulu; birleştirme, müzik, piyasa şeridi | Ücretsiz | |

## Örnek sahneler (test edildi, bulutta çalışıyor)

- `ParaDusuyor`: üç ₺ madeni para dönerek düşer, yerde yaylanır, kaybolur; üstte başlık.
- `ArabaGeciyor`: kırmızı yarış arabası (logo yok, sadece siluet) tekerleri dönerek ekrandan geçer, hız çizgileri, başlık.

Çalıştırma:

```
cd animasyon/remotion
npm install                      # ilk seferde
npx remotion studio              # tarayıcıda önizleme (laptop)
npx remotion render ParaDusuyor cikti/para.mp4 --props='{"baslik":"Asgari ücret belli oldu"}'
```

Bulutta Chrome'u kendisi indirmesin diye: `--browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.

## Hangi animasyon için hangi araç

| Haber türü | Animasyon | Araç |
|---|---|---|
| Para, maaş, fiyat | Düşen/dönen para, yükselen ok, dolan kumbara | Remotion (SVG + spring) |
| Araba, yarış, Formula 1 | Ekrandan geçen araba, pist, izleyen direktör | Remotion + Open Peeps/Kenney çizimleri |
| Kurul, toplantı, karar | Yuvarlak masa, konuşan insanlar, düşünce baloncuğu (₺ ve yukarı ok) | Remotion + Open Peeps (CC0) |
| Hazır küçük efektler (konfeti, yıldız, onay işareti) | Lottie | rlottie-python veya Remotion `@remotion/lottie` |
| Grafik, oran, sayı | Çubuk/çizgi grafik, sayaç | Remotion (ya da Manim) |

## Ücretsiz çizim kaynakları (telif riski olmayanlar)

- **Open Peeps** (openpeeps.com): CC0, birleştirilebilir el çizimi insanlar. Kurul, direktör, "git" diyen kişi.
- **Humaaans**: CC0, düz renkli insanlar ve küçük sahneler.
- **Open Doodles**: CC0, eskiz tarzı figürler.
- **Kenney** (kenney.nl, ör. Racing Pack, Car Kit): CC0 araba, pist, oyun varlıkları.
- **Openclipart**, **FreeSVG.org**: CC0 vektör arşivleri (para, masa, ok, bina).
- **LottieFiles** ücretsiz animasyonlar: "Lottie Simple License", ticari kullanım serbest. Her dosyanın lisansını indirirken kontrol et.

Kullanılmayanlar: Higgsfield ve benzeri kredili araçlar, marka logoları (Ferrari logosu çizilmez), haber sitelerinin görselleri.

## Değerlendirilip kurulmayanlar

- **Manim**: ücretsiz (MIT), grafik/şema için çok iyi ama karakter animasyonu için zayıf ve Pango sistem paketleri ister. Gerekirse eklenir.
- **Motion Canvas**: ücretsiz (MIT) ama son kararlı sürüm 2024 sonu, Remotion kadar desteklenmiyor.
- **skia-python**: bulutta sistem kütüphanesi (libEGL) eksik olduğu için çalışmadı; pycairo aynı işi görüyor.
- **Blender (headless)**: ücretsiz, 3D için güçlü ama büyük kurulum ve yavaş render; şimdilik gerek yok.

## Animasyon yönetimi ilkeleri
Hareket (ease, anticipation, follow-through), tek odaklı ışık, telifsiz ses efektleri ve yazılı yönetmen notu için bkz. `YONETMEN_NOTU.md`; kod: `araclar/hareket.py`, `araclar/sahne_sesleri.py`. Hazır reklam araçları (Creago vb.) kullanılmaz.
