"""Borsa mum grafiği: mumlar sırayla büyür, fiyat çizgisi son mumu izler, büyük ok (borsa düşüşü)."""
from _ekonomi import borsa, borsa_ses

BILGI = {"ad": "borsa_dusus",
         "anlatir": "Borsa ekranı: yeşil ve kırmızı mumlar sırayla aşağıdan büyür, genel yön aşağı, fiyat çizgisi son mumu izler, sonunda kırmızı ok aşağı",
         "kullan": "borsa endeksinin düşmesi, sert satış günü (kaynaktaki veri)",
         "kullanma": "borsa yükselişi (borsa_yukselis), panik dili, yatırım tavsiyesi",
         "yazi": "isteğe bağlı, kaynaktaki değişim: '%2,1' veya '10.250' (en fazla 8)",
         "odak": (0.75, 0.45)}

YONETIM = """Hareket: her mum aşağıdan büyüyüp biraz aşar ve oturur (asma), mumlar 0,16 sn arayla gelir;
ok geri çekilip fırlar, durunca sallanır. Işık: odak son mumlar ve ok. Kamera: yavaş yakınlaşma.
Ses: her mumda kısa tık/pop, okta asagi tonu, yazıda pop."""


def ciz(tv, lt, sure, yazi, r):
    borsa(tv, lt, sure, yazi, False)


def SES(sure):
    return borsa_ses(sure, False)
