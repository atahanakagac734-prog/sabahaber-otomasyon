# Sade olay videosu: Başakşehir'de köpekten panikleyen motosikletli (31 Aralık 2026)
Atahan'ın onayına hazırlandı. Sunucu, seslendirme ve ses efekti yok; tam ekran gerçek görüntü, dikey SabaHaber etiketi, yer etiketi, kısa başlık, sonda soru.

Fikir: foreshadowing. İlk 1 sn köpek motosikletin dibinde, sürücü başını çevirir; çarpışma gösterilmeden kesilir, görüntü baştan başlar.
Gönderme: Motosiklete binen ya da köpekten çekinen biri, en çabuk kaçacak arkadaşına takılmak için gönderir.
Kanca adayları: "ARKASINA BİR BAKTI Kİ..." (seçildi: ekrandaki hareketin kendisi, sonucu söylemez) | "PEŞİNE BİRİ TAKILDI" | "YANINA BİRİ GELDİ" | "YALNIZ OLDUĞUNU SANIYORDU" (sürücünün düşüncesi bilinmiyor, elendi) | "KÖPEK MOTORU DEVİRDİ" (köpeği suçluyor, elendi)
Sıra: köpek motosikletin dibinde (0-1) > köpek arabaların arasından çıkar (1-4,4) > sürücü bakar, öndekine yaklaşır, ağır çekim (4,4-8,4) > çarpışma ve düşme (8,4-10) > öndeki kalkar (10-11,6) > Berduş sırtüstü yuvarlanır ve soru (11,6-15,5).
Hareket: ağır çekimde ara kare, yumuşatılmış hız ve kamera. Kadraj köpek ile motosikleti birlikte tutar.
Işık: kontrast biraz artar. Kesmelerde kısa beyaz geçiş.
Ses: yalnız müzik, merak (kodla). Orijinal ses ve röportajlar alınmadı.
Bulanık: iki motosikletin ve arabaların plakaları, kalkan sürücünün başı.
Kaynak video iki parçadan birleştirildi, kare numaraları ona göredir (0-182 güvenlik kamerası, 183 ve sonrası Berduş):
`ffmpeg -i v.mp4 -filter_complex "[0:v]split[a][b];[a]trim=start_frame=108:end_frame=291,setpts=PTS-STARTPTS[x];[b]trim=start=103.9:end=108,setpts=PTS-STARTPTS[y];[x][y]concat=n=2:v=1" -an -r 25 -c:v libx264 -crf 6 k.mp4`
Dikkat: SABAH TV ve İHA logoları kadraj dışında ("yasak" denetler).
Kaynak: İHA (haberler.com, gzt.com). Görüntü: İHA. Kaynak video depoda yok.

## 2. sürüm (Atahan: görüntü kötü, kanca kötü, müzik E5 gerilimi olsun)
Geçerli olan budur, yukarıdaki kanca, süre ve müzik satırlarının yerine geçer. Başlık "KÖPEK MOTORUN PEŞİNE TAKILDI!" üstte (`alt`), kadraj 360-440 yerine 600 piksel geniş, `keskin` 35, müzik gerilim, 14 sn.
