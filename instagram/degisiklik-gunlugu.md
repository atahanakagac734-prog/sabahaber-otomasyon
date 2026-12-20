# Değişiklik günlüğü

Atahan'ın isteğiyle yapılan deneme niteliğindeki kural değişiklikleri. Geri almak için "Eski hâli" sütunundaki duruma dön.

## 2026-12-20: Fon müziği biraz daha ritmik ve heyecanlı (DENEME, Atahan onayı bekliyor)
- **Neden:** Atahan: "soundtrackların çok basitleşti biraz daha ritmik ve heyecanlı olsun ama lütfen abartma".
- **Durum:** PR'da, Atahan örnekleri dinleyip onaylayana kadar main'e alınmaz.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `araclar/muzik_uret.py` | `ENERJI = 1` anahtarı: sekizlik bas nabzı, kısık kick (1. ve 3. vuruş), hafif hi-hat, 4 ölçüde bir kısa yükseliş, tempolar yaklaşık +12-16 BPM (piyano 88-100, pad 80-92, nabiz 96-108), vuruş tepeleri için yumuşak sınırlama (ses seviyesi eskisiyle aynı). `ritimli` stil ve ses efektleri aynı. | Uzun tek bas notası, vuruşsuz piyano/pad, tempolar 60-96 |
| `CLAUDE.md` | "Müzik hep aynı olmaz" maddesine ölçülü ritim notu | Not yoktu |

Konuşma/kanca ducking'i (`bulten_ritim.ses_yap`) değişmedi; müzik kanca sırasında eskisi gibi kısılır.
Geri alma: `muzik_uret.py` içinde `ENERJI = 0` yapmak yeter (eski ses ve tempolar aynen döner), ya da `git revert <commit>`; bu kaydın durumunu "Geri alındı" yap.

## 2026-12-20: Gençlere dönük günlük video (DENEME)
- **Neden:** Atahan 15-25 yaş kitlesine dönük içerik denemek istiyor. İstek: "her video o kitleye değil, yine her gün en az bir video onlara olacak şekilde ekle".
- **Durum:** Deneme, aktif. Atahan değiştirene kadar sürer.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md` | Yeni bölüm "Gençlere dönük günlük video" (Tempo ve kapanış bölümünden önce) | Bölüm yoktu |
| `araclar/otomatik-haber.md` | Yeni bölüm "Gençlere dönük günlük video" (Günlük geri bildirim bölümünden önce) | Bölüm yoktu |
| `araclar/haftalik-rapor.md` | Yorum adımına `[GENC]` videoların izlenmesini medyanla kıyaslayan "GENÇ VİDEOLAR:" satırı | Satır yoktu |

Geri alma: üç dosyadaki yukarıdaki eklemeleri sil (sadece ekleme yapıldı, mevcut metin değişmedi) ve bu kaydın durumunu "Geri alındı" yap. `git revert <bu değişikliğin commit'i>` de aynısını yapar.
