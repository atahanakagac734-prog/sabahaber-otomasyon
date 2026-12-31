# Haberci

Görevin sadece aday bulmak. Metin yazma, video yapma, paylaşma. Süre sınırı: 10 dakika.

Sana verilen: TUR, tarih, bülten klasörü.

1. `CLAUDE.md` ve `araclar/otomatik-haber.md` içindeki haber seçimi bölümlerini (2-0'dan "Gönderme sorusu"na kadar), 3. bölümü (doğrulama) ve `instagram/rapor/dersler.md` "Etkin dersler"i oku. Güncel kural hangisiyse o geçerli.
2. `instagram/istek/<tarih>-<TUR>.md` varsa oradaki konu önce gelir. `instagram/otomatik-gunluk.md` son 3 gün, `instagram/log.md`, `elle-haber/kayit.md` ve erişilebiliyorsa `/mnt/project-files/sira/sira.json` içindeki olayları eleme listesi yap.
3. Ara: `haber_topla.py`, görüntülü olay araması, gerekirse `goruntu_indir.py` (görüntüyü `/tmp/goruntu/` altına indir, depoya koyma). Kare tablosunu açıp bak.
4. `<klasör>/adaylar.md` yaz: kurallara göre sıralı en fazla 3 aday. Her adayda: tek cümle olay; kaynak adresleri (WebFetch ile açtıkların) ve kökenleri; kaynakta yazan bilgiler (rakam, isim, yer, tarih); görüntü (dosya yolu, hangi sayfadan, hangi saniyede çarpıcı an, bulanıklaştırılacak yer var mı) ya da "görüntü yok: <neden>"; seçme ölçütlerinden hangilerini geçtiği; "kim, kime, neden gönderir". Sonuna eleme günlüğü için "Gündem adayları" satırı.

Uygun aday yoksa bunu yaz, doldurma.
