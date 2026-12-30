---
name: kanca-metin
description: Video için açılış cümlesi, anlatım metni ya da sondaki yorum sorusu yazılırken veya "sıkıcı, izlenmiyor" denen bir metin yeniden yazılırken kullan.
---
# Kanca ve metin

Kurallar `CLAUDE.md`'de ("kanca ve açık kalan merak", "Açılış", "Kısa video", "Olay haberinde sonuç sonda", "Arkadaşa gönderilecek video"). Burada yalnız çalışma sırası var.

1. Tek cümle yaz: bunu kim, kime, neden gönderir? Cevap yoksa açı değiştir.
2. Kaynaktaki bilgileri listele. Listede olmayan hiçbir şey metne girmez.
3. Beş kanca yaz, her biri ayrı kalıp (olay, rakam, seslenme, çelişki, soru). En fazla 7 kelime, 50 karakter.
4. Her adaya üç soru: ilk iki kelime tanıdık mı; bir soru açıyor mu; cevabı saklıyor mu?
5. Seçilen kancayla en fazla 6 cümle, 30-40 kelime. Her cümleye "hâlâ izlemek için sebep var mı?" diye sor.
6. Son cümle gönderilecek kişiyi anar ya da ona çağrı yapar.
7. `python3 araclar/metin_kontrol.py` ile denetle.
