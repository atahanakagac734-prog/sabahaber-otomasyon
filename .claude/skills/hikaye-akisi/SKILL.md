---
name: hikaye-akisi
description: Bir video için olay akışı, senaryo ya da hikaye kurulurken, "olay akışı ver", "hikayeleştir" denildiğinde veya akış kopuk ve sıkıcı bulunduğunda kullan. Metin cümlelerinden ve çekim planından önce çalışır.
---
# Hikaye akışı

Sıra: **hikaye-akisi** (ne oluyor, hangi sırayla) > `kanca-metin` (cümleler) > `yonetmen` (kamera). Kurallar `CLAUDE.md`'dedir ve her zaman üstündür.

## Adımlar
1. **Gerçek hikayeyi bul.** Kaynaktaki bilgileri listele. Tek cümle yaz: "[Kim] [ne istiyor/yapıyor], ama [engel ya da şaşırtan şey], sonunda [ne oluyor]." "Ama" kısmı yoksa hikaye yoktur: bilgi haberi olarak düz anlat, gerilim uydurma.
2. **Ana soruyu seç.** Video boyunca açık kalacak tek soru. Cevabı sondan bir önceki bölümde verilir, daha önce yazıda, seste ya da çizimde görünmez.
3. **Beş durak kur:** en çarpıcı an (soru açılır) > durum > gerilim artar > dönüş ("ama/peki") > cevap. Sonra yorum sorusu ve kapanış.
4. **Zincir testi.** İki durağın arasına "bu yüzden" ya da "ama" koy. Sadece "bir de" oluyorsa o durak kopuktur: bağla ya da at.
5. **Ana soru testi.** Her durak ana soruyu büyütüyor ya da cevaba yaklaştırıyor mu? Hayırsa at.
6. **Somut ayrıntı.** Her durakta gözle görülen tek bir şey olsun (füze ayrılıyor, koltuk parçalanıyor). Soyut cümleyi sahneye çevir.
   Büyük ölçü varsa bilinen bir şeyle karşılaştırılır ve bu çizimle gösterilir (`CLAUDE.md` "Ölçüler karşılaştırmayla gösterilir").
7. **Sessiz test.** Sesi yok say: ekrandakilere bakan hikayeyi anlıyor mu?
8. **Döngü.** Son görüntü ilk görüntüye bağlansın, video başa sarınca kesik durmasın. Kapanış yine en fazla 1 sn.

## Teslim
Numaralı duraklar: `saniye | ekranda ne oluyor | söylenen cümle`. 15-16 sn (en fazla 18), 30-40 kelime. Altına ana soru ve cevabın hangi durakta geldiği yazılır. Atahan akışı onaylayacağını söylediyse onaydan önce video çizilmez.

## Referanslar
`referanslar/the-beats-framework.md` ve `arcs-formats-and-specifics.md` (hikaye kalıpları), `the-watch-framework.md` ve `script-anatomy-and-templates.md` (izleyici tutma). İngilizce marka içeriği için yazıldılar; yalnız yapı fikri için okunur. Uygulanmayanlar: marka/müşteri kalıpları, "save this" çağrıları, 25-35 sn süre, 5 kancalı test, WoopSocial, kaynaksız oranlar.
