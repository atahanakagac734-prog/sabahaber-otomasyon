---
name: son-kontrol
description: Video üretildikten sonra, paylaşmadan ya da Atahan'a göndermeden önce son halini kontrol etmek için kullan.
---
# Son kontrol

`python3 .claude/skills/ses-kontrol/olc.py video.mp4 /tmp/kareler.jpg` çalıştır, kare tablosunu aç, sonra:

- İlk kare: hareketli mi, konu tek bakışta belli mi, kanca yazısı okunuyor mu?
- Yazılar x 60-1020, y 250-1500 içinde mi, taşan ya da üst üste binen var mı?
- Yara, kan, çocuk yüzü her karede bulanık mı? Ölüm görüntüsü var mı?
- Yurt dışı olayında ekranda yer adı var mı? Görüntülü videoda "Görüntü:" yazısı var mı?
- Sonuç erken görünüyor mu? Sonda yorum sorusu ve gönderme cümlesi var mı?
- Kare tablosu saniyede bir kare alır; kısa süren hata kaçabilir. Göndermeden önce `video-izle` ile yarım saniyelik karelere de bak.

Metin ve doğruluk kontrolü bunun yerine geçmez: `araclar/metin_kontrol.py` ve `araclar/denetim.py` aynen çalışır. `SORUN` varsa düzelt, sonra gönder.
