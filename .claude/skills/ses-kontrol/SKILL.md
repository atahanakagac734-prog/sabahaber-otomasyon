---
name: ses-kontrol
description: Bitmiş videonun ses seviyesi, patlama ve sessiz boşluk kontrolü gerektiğinde ya da "ses kısık, bozuk, kesiliyor" denildiğinde kullan.
---
# Ses kontrolü

`python3 .claude/skills/ses-kontrol/olc.py video.mp4`

- Ölçülen: süre, boyut, seviye (-14 LUFS hedef), tepe, 0,6 sn'den uzun sessizlik. Sondaki kısa sessizlik de listelenir.
- Ölçülemeyen: yanlış okunan kelime, müziğin havaya uyup uymadığı, tonlama. "Sesi dinleyemedim" diye açıkça yaz; "ses iyi" deme.
- Yanlış okuma bildirilirse `araclar/seslendirme.py` içindeki `okunus` düzeltilir.
- Konuşmayı yazıya döken araç (yeni paket) kurulu değil; kurmadan önce Atahan'a sorulur.
