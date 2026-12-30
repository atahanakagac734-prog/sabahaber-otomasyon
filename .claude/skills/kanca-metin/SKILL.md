---
name: kanca-metin
description: Video için açılış cümlesi, anlatım metni ya da sondaki yorum sorusu yazılırken veya "sıkıcı, izlenmiyor" denen bir metin yeniden yazılırken kullan.
---
# Kanca ve metin

Kurallar `CLAUDE.md`'de ("kanca ve açık kalan merak", "Açılış", "Kısa video", "Olay haberinde sonuç sonda", "Arkadaşa gönderilecek video"). Burada yalnız çalışma sırası var.

1. Tek cümle yaz: bunu kim, kime, neden gönderir? Cevap yoksa açı değiştir.
2. Kaynaktaki bilgileri listele. Listede olmayan hiçbir şey metne girmez.
3. Dört yöntemin her biriyle 2 kanca yaz (en az 8 aday, en fazla 7 kelime ve 50 karakter, en az 4 ayrı kalıp):
   - **Bizim:** olay, rakam, seslenme, çelişki, soru.
   - **Merak kaldıraçları** (`referanslar/yaxeen.md`, `patterns.md`): merak boşluğu, duygu, engel, "ama" ile ters köşe.
   - **Tetikleyiciler** (`referanslar/motion.md`): alışılmışı boz, "bu sensin" de, kaybedeceğini göster.
   - **İzleyici tutma** (`referanslar/hewitt.md`): sonucu sezdir, anın ortasından başla; ses, görüntü ve yazı aynı şeyi söylesin.
4. Ele: kaynakta olmayan bilgi, yanıltma, kural dili, `CLAUDE.md`'deki yasaklar. Kalanlara `araclar/otomatik-haber.md`'deki 5 soruluk kanca testini uygula, en yükseği seç; eşitlikte somut rakam ya da isim kazanır. Seçileni ve adayları yöntemiyle günlüğe yaz.
5. Seçilen kancayla en fazla 6 cümle, 30-40 kelime. Her cümleye "hâlâ izlemek için sebep var mı?" diye sor.
6. Son cümle gönderilecek kişiyi anar ya da ona çağrı yapar.
7. `python3 araclar/metin_kontrol.py` ile denetle.

Referanslar İngilizce reklam ve YouTube için yazıldı; yalnız kanca fikri için okunur. Şunları uygulama: 20-30 saniyelik açılış, "stop scrolling" türü emir, takip ya da kaydetme çağrısı, uydurma sonuç, sosyal kanıt ve aciliyet, İngilizce çıktı biçimi. `CLAUDE.md` her zaman üstündür.
