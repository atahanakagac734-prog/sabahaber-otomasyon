# Değişiklik günlüğü

Atahan'ın isteğiyle yapılan deneme niteliğindeki kural değişiklikleri. Geri almak için "Eski hâli" sütunundaki duruma dön.

## 2026-12-20: Gençlere dönük günlük video (DENEME)
- **Neden:** Atahan 15-25 yaş kitlesine dönük içerik denemek istiyor. İstek: "her video o kitleye değil, yine her gün en az bir video onlara olacak şekilde ekle".
- **Durum:** Deneme, aktif. Atahan değiştirene kadar sürer.

| Dosya | Değişiklik | Eski hâli |
|---|---|---|
| `CLAUDE.md` | Yeni bölüm "Gençlere dönük günlük video" (Tempo ve kapanış bölümünden önce) | Bölüm yoktu |
| `araclar/otomatik-haber.md` | Yeni bölüm "Gençlere dönük günlük video" (Günlük geri bildirim bölümünden önce) | Bölüm yoktu |
| `araclar/haftalik-rapor.md` | Yorum adımına `[GENC]` videoların izlenmesini medyanla kıyaslayan "GENÇ VİDEOLAR:" satırı | Satır yoktu |

Geri alma: üç dosyadaki yukarıdaki eklemeleri sil (sadece ekleme yapıldı, mevcut metin değişmedi) ve bu kaydın durumunu "Geri alındı" yap. `git revert <bu değişikliğin commit'i>` de aynısını yapar.
