---
name: izlenme-analizi
description: "Hangi video neden tuttu", "izlenmiyor" ya da sıradaki videoda ne değişmeli sorusu geldiğinde kullan. Yalnız okur.
---
# İzlenme analizi

1. `python3 araclar/haftalik_rapor.py --cikti /tmp/rapor.md` (yalnız okur).
2. Ortalamaya değil ortancaya bak; tek dev video ortalamayı bozar.
3. Karşılaştır: ortalama izlenme saniyesi / video süresi, gönderme oranı, konu türü (olay, günlük hayat, resmi, ünlü), kanca kalıbı.
4. Az sayıdaki videodan kural çıkarma; "kesin" yerine "görünen" de ve sayıyı yaz.
5. Çıktı: en fazla 3 bulgu, her birine bir deneme ve nasıl ölçüleceği. `CLAUDE.md` kuralını Atahan demeden değiştirme.
