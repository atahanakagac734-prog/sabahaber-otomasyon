---
name: ses-efekti
description: Videoya ses efekti eklenirken ya da yeni bir ses (uçak, füze, patlama, geçiş, çarpma) kodla üretilirken kullan.
---
# Ses efekti

Efektler yalnız kodla üretilir (`araclar/sahne_sesleri.py`); hazır ses kaydı indirilmez, yeni paket kurulmaz. `CLAUDE.md` üstündür: sade olay videosunda efekt yok.

## Eklemek
`video.json` içindeki `sesler`e zaman, ad, hacim, süre yazılır (biçim için o videonun `sesler` satırlarına bak).

| Ad | Ses |
|---|---|
| `jet_motoru` | uçak ekrandayken süren motor |
| `ucak_gecisi` | yanından geçiş; en yakın an sürenin ortasında |
| `art_yakici` | hızlanma, art yakıcı |
| `fuze` | füze ateşleme |
| `patlama` | patlama (ölüm ya da yaralanma haberinde yok) |
| `teker_ciglik` | tekerleğin yere vurması |
| `halat` | çelik halatın gerilmesi |
| `deniz` | açık deniz, köpüren su |

Diğer adlar dosyanın başındaki listede.

## Kurallar
- Her belirgin harekete bir ses; ses hareketin karesinde başlar (`ucak_gecisi` için başlangıç = geçiş anı eksi sürenin yarısı).
- Konuşmanın altında kal: motor kısık yatak, vurgu yalnız boşlukta.
- Gerçek olayın görüntüsüne o olayda duyulmuş sanılacak ses eklenmez.
- Dinleyemezsin: ölç (`ses-kontrol`), spektrogram çıkar, Atahan'a dinlet.

## Yeni ses yazmak
`sahne_sesleri.py`'ye `ad(rng, sure)` yazılır, `SESLER`'e ve baştaki listeye eklenir. Gerekirse oku: `referanslar/tasarim.md` (katmanlar, sayılar), `referanslar/katmanlar.md`, `referanslar/yerlestirme.md`.
