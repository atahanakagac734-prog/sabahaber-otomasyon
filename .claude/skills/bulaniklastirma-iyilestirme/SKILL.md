---
name: bulaniklastirma-iyilestirme
description: Gerçek görüntüde hareket eden yüz, yara ya da plakayı takip ederek bulanıklaştırmak veya bozuk, karanlık görüntüyü toparlamak gerektiğinde kullan.
---
# Bulanıklaştırma ve iyileştirme

Neyin bulanacağı `CLAUDE.md`'de (çocuk yüzü, yara, kan; ölüm varsa görüntü yok).

- `python3 .claude/skills/bulaniklastirma-iyilestirme/takip_bulanik.py giris.mp4 cikis.mp4 x y g y` (ilk karedeki kutu). Takip numpy ile şablon eşleştirmedir, yeni paket gerekmez.
- Kutuyu cömert tut. Hızlı dönen, örtülen ya da kadrajdan çıkan hedefte takip kaçar: **her çıktı kare kare kontrol edilir**, kaçtığı yerde video parçalara bölünüp kutu yeniden verilir.
- İyileştirme (yalnız ışık, gürültü, keskinlik; olmayan ayrıntı üretilmez): `ffmpeg -i giris.mp4 -vf "hqdn3d=3:3:6:6,eq=gamma=1.25:contrast=1.08:saturation=1.1,unsharp=5:5:0.8" cikis.mp4`
- "Olay videosu seçme ölçütü"nü geçmeyen bulanık görüntü iyileştirmeyle kurtarılmaya çalışılmaz.
