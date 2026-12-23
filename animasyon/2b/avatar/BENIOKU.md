# Avatarlı bölünmüş ekran (deneme, 23 Aralık 2026)
Üst yarıda haberi anlatan çizim, alt yarıda konuşan sunucu. Atahan onaylayana kadar rutin bültende ve paylaşımda KULLANILMAZ.

`python3 animasyon/2b/avatar/uret.py <klasör> --cikti <klasör> [--kare 1,3.5,8]` (tam üretim yaklaşık 1 dakika). Örnek: `animasyon/kutuphane/ozel/fiyat_denetimi_avatar_2b/`.

- `video.json`: `seslendirme` sırayla okunur, zamanlar kendiliğinden hesaplanır. `/` altyazı sayfasını böler, `{2 milyon|iki milyon}` ekranda birinciyi yazar, ikinciyi okur. `sesler` ve `kapak` anı kelimeye bağlanabilir: `"s4:3+0.1"` = s4 cümlesinin 3. kelimesi (0'dan sayılır) + 0,1 sn.
- `sahne.js`: `SAHNE.ciz(t)` üst yarıyı çizer (görünür alan y 390..925). `kb('s4',4)` kelimenin başladığı an.
- `SAHNE.sunucu`: `bas`, `sol`, `sag` duruş listeleri; değer sırası örneğin sonunda yazılı.
- El hareketi az olur (Atahan, 23 Aralık 2026): eller masada birleşik durur, videoda en fazla 2-3 sakin hareket yapılır, kalkan el titremez.
- `video.json`'da cümleye `"ara": 0.55` yazılırsa sonrasında o kadar beklenir.
- `hizala.py` harflerin zamanını sesten bulur, ağız şeklini çıkarır; ek paket gerekmez. Gemini ses vermezse video üretilmez, çünkü sunucu sessiz kalamaz.
