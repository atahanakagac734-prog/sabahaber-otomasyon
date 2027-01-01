---
name: video-izle
description: Bitmiş ya da gelen bir video dosyasını sık ve büyük karelerle incelemek gerektiğinde, son kontrolde kısa süren bir hata şüphesi olduğunda ya da "videoyu izle" denildiğinde kullan.
---
# Video izle

bradautomates/claude-video `watch` scriptlerinden (MIT, `LICENSE`; commit 03ceb42, 1 Ocak 2027) uyarlandı. Burada yalnız yerel dosyadan kare çıkarır: indirme, Gemini ve Whisper `watch.py` içinde kapatıldı. Bu kilidi Atahan'ın izni olmadan kaldırma.

Yarım saniyede bir kare (en fazla 50 sn'lik video):

```bash
V=video.mp4
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V" | awk '{for(t=0.25;t<$1;t+=0.5) printf "%s%.2f", (n++?",":""), t}')
python3 .claude/skills/video-izle/scripts/watch.py "$V" --detail transcript --timestamps "$T" --resolution 360 --out-dir /tmp/izle
```

Listelenen kareleri Read ile aç. Yazı ya da yüz okunmuyorsa `--start/--end` ile o aralığı `--resolution 1080` çıkar. `--timestamps` vermeden çalıştırma: sahne seçimi 18 sn'lik videoda 8 kare alıp yazıları kaçırdı. İş bitince çalışma klasörünü sil.

## Neyi anlayamaz
- Kareler arası hareket (takılma, titreme) görülmez.
- Ses hiç duyulmaz. Seviye ve sessizlik için `ses-kontrol`; ses tonu, telaffuz ve efektin güzelliği ölçülemez, Atahan dinler.
