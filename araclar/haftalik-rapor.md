# Haftalık performans raporu talimatı

Bu talimat buluttaki haftalık zamanlanmış görevden çalışır (depo: sabahaber-otomasyon, her pazar). Rutin bültenden (`otomatik-haber.md`) ve elle haber akışından tamamen ayrıdır: onların dosyalarına, zamanlamasına ve `instagram/otomatik.txt` dosyasına dokunma. Bu iş **sadece okur**: Instagram'da hiçbir şey paylaşma, silme, yanıtlama, DM atma.

Önce `CLAUDE.md` dosyasını oku. Komutları depo klasöründe `python3` ile çalıştır. Atahan'a soru sorma.

## 1. Eşik kontrolü (Atahan'ın kuralı, 14 Aralık 2026)
Atahan: "Şimdiden kur. Ama hemen kullanmaya başlama. 15 tane videodan sonra kullanmaya başla."

`python3 araclar/haftalik_rapor.py --cikti instagram/rapor/haftalik-<YYYY-AA-GG>.md`

- Çıktı `BEKLE:` ile başlıyorsa hesapta 15'ten az Reel var. **Hiçbir şey yapma**: dosya yazma, commit atma, kimseye mesaj gönderme. Son mesajın sadece `BEKLE` satırı olsun ve dur.
- `HATA:` çıkarsa tekrar deneme; 3. adımdaki mesajda hata metnini bildir (anahtarları asla yazdırma).

## 2. Yorum (ig-audit skill'inin kuralları, Türkçe)
Rapor dosyasını oku ve en sondaki `{{YORUM}}` yerine 3-5 maddelik Türkçe bir yorum yaz:
- Ham izlenmeye değil **sıra dışılık katına** (izlenme / hesabın medyanı) ve **gönderme oranına** (paylaşım / erişim) bak.
- En iyi ve en zayıf Reel'ler arasındaki farkı bul: tür (sabah/öğle/akşam bülteni, elle haber), konu (ilk satırdan ve haber başlıklarından), uzunluk. Gün ve saate **en son** bak.
- Erişim yüksek ama takip yoksa bunun video değil profil sorunu olduğunu söyle.
- Her bulguyu kanıtıyla (sayı ve n) yaz ve ne kadar emin olduğunu söyle. Az veriyle örüntü uydurma; "bu kadar veriyle söylenemez" demek daha doğru.
- **Genç kitle denemesi (20 Aralık 2026):** `instagram/otomatik-gunluk.md` içinde `[GENC]` etiketli videoları bul, her birinin izlenmesini hesabın medyanıyla kıyasla ve yorumda "GENÇ VİDEOLAR:" satırı yaz (kaç video, medyanın kaç katı, n; n azsa "bu kadar veriyle söylenemez"). Etiketli video yoksa satıra "etiketli video yok" yaz.
- Sonunda tek satır: **DAHA ÇOK:** ... ve **DAHA AZ:** ...
- Rakam uydurma, sadece rapordaki sayıları kullan. Em dash (—) ve abartılı kelime yok. Skill'lerin İngilizce araçlarını (`hookscore.py`, `humanize.py`) çalıştırma: Türkçe metni bozuyorlar.
- Raporda "Eksik veri" bölümü varsa yorumun ilk maddesi o olsun (hangi izin eksik, Atahan'ın ne yapması gerekiyor).

ig-viral (nişte iyi giden Reel'leri bulma) bu görevde **çalıştırılmaz**: Instagram'ı tarayıcıyla gezmeyi gerektiriyor, CLAUDE.md'deki "Hesap güvenliği" kuralı bunu otomatik işte yasaklıyor. Atahan isterse ayda bir laptopta sohbette elle kullanılır; yorumda gerekirse bunu bir cümleyle hatırlat.

## 3. Kaydet ve bildir
- Sadece rapor dosyasını kaydet:
  `git add instagram/rapor/ && git commit -m "<tarih> haftalık performans raporu" && git push origin main`
  Push reddedilirse `git pull --rebase origin main` yapıp bir kez daha dene.
- Sonra kısa bir Türkçe özet gönder (talimatı başlatan mesajdaki oturuma `send_message` ile; yoksa son mesajın olarak yaz): kaç Reel incelendi, en iyi ve en zayıf Reel, DAHA ÇOK / DAHA AZ satırı, varsa eksik veri uyarısı.
