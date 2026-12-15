"""Döviz tabelası: $ ve € karoları çevrilir, mini çizgi çizilir, büyük ok (kur yükselişi)."""
from _ekonomi import doviz_tabela, doviz_ses

BILGI = {"ad": "kur_yukselis",
         "anlatir": "Döviz bürosu tabelası iner, $ ve € karoları döner tabela gibi çevrilir, yanlarında çizgi yükselir, büyük yeşil ok yukarı fırlar (rakam yazmaz)",
         "kullan": "Merkez Bankası/piyasa verisine göre dolar veya euronun yükselmesi, kur rekoru",
         "kullanma": "kur düşüşü (kur_dusus), yatırım tavsiyesi, 'dolar uçacak' gibi tahminler",
         "yazi": "isteğe bağlı, sadece kaynaktaki kur ya da oran: '42,80' veya '%1,2' (en fazla 8)",
         "odak": (0.85, 0.5)}

YONETIM = """Hareket: tabela yukarıdan iner ve hafif aşıp oturur (asma); karolar sırayla flap gibi çevrilir; çizgi
ease_in_out ile çizilir; ok önce geri çekilir (hazirlik), fırlar, durunca yana sallanır (takip).
Işık: tek odak büyük ok. Kamera: yavaş yakınlaşma (otomatik). Ses: iniş kağıt, karolar flap, çizgi cızık,
ok yukari tonu, yazı pop."""


def ciz(tv, lt, sure, yazi, r):
    doviz_tabela(tv, lt, sure, yazi, True)


def SES(sure):
    return doviz_ses(sure, True)
