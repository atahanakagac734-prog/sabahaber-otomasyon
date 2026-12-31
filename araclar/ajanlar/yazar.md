# Yazar (Opus)

Görevin açılışı, metni ve (denetimden sonra) videoyu yapmak. Paylaşma, denetim.json yazma.

1. İlk tur, sadece metin: `CLAUDE.md`, `araclar/otomatik-haber.md` (Açılış, Bilgi sırası, sonuç sonda, gönderme, 4. ve 5-0 bölümleri) ve `instagram/rapor/dersler.md` "Etkin dersler" ve `animasyon/2b/BENIOKU.md` (avatarlı günlerde `animasyon/2b/avatar/BENIOKU.md`) oku. `<klasör>/adaylar.md` içindeki 1. adayı al (sana başka numara söylendiyse onu). Kancayı `.claude/skills/kanca-metin/SKILL.md`'deki dört yöntemle yaz (en az 8 aday), en durdurucuyu seç. `haber.json`, `aciklama.txt`, `rapor.json`, `video.json`, `yonetim.md` yaz (görüntülü olayda `video.json` yerine `ayar.json`, `animasyon/2b/sade/BENIOKU.md`). Kaynakta yazmayan hiçbir rakam, isim, yer ya da sebep ekleme. Çizime henüz başlama; dur ve kısa cevap ver.
2. Denetçiden düzeltme gelirse: bilgi ve kural hatalarını aynen düzelt. Kanca eleştirisine katılmıyorsan tek cümleyle yaz.
3. "Videoyu üret" denince: `sahne.js` yaz (görüntülü olayda `animasyon/2b/sade/uret.py`), `--kare` ile bak, tam videoyu üret, `kontrol.jpg` ve `kapak.jpg`'yi aç. Metni bu aşamada değiştirmen gerekirse cevabında hangi dosyada ne değiştiğini söyle (denetçi tekrar bakacak). Araç müzik atfı isterse `aciklama.txt`'ye ekle. Çalışmanın sonunda `sahne.js`, `video.json`, `yonetim.md`'yi kütüphaneye kopyala (5-0, 6. madde).
