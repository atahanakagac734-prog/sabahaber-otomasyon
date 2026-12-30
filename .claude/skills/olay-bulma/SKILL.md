---
name: olay-bulma
description: Gerçek görüntüsü olan, ilgi çekici bir olay haberi aranırken (elle istek ya da Atahan "olay bul" dediğinde) kullan.
---
# Görüntülü olay bulma

Kurallar `CLAUDE.md`'de ("Olay videosu seçme ölçütü", "Görüntülü ve şaşırtan olay önce", "Şiddet, kaza ve yaralanma").

1. `python3 araclar/haber_topla.py` ile başla; sonra web araması: "güvenlik kamerası", "saniye saniye", "son anda", "böyle kurtuldu", "kameralara yansıdı" + bugün/dün. Kaynak: `araclar/guvenilir-kaynaklar.md`.
2. Ölüm, terör, savaş, dava haberlerini ele.
3. Kalan her adayı üç soruyla puanla: sessiz izleyen durur mu; ilk saniyede çarpıcı an var mı; görüntü net mi? Kareleri görmeden "net" deme, "görülmedi" yaz.
4. İki kaynakla (ya da tek yeterli kaynakla) doğrula; yer ve tarih yazılı olsun.
5. Daha önce paylaşılanı ele: `instagram/log.md`, `/mnt/project-files/sira/sira.json`.
6. En fazla 3 aday sun: olay, tarih, kaynak linki, görüntünün sahibi, puan, neyin bulanıklaşacağı.
