#!/usr/bin/env python3
"""Starship 2B videosunun sesi. Kullanım: python3 ses.py <çalışma klasörü> <çıktı.wav>"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "araclar"))
import bulten_ritim  # noqa: E402
import seslendirme as s  # noqa: E402

SURE = 20.4
# ad: (başlangıç sn, okunacak metin, heyecanlı mı)
METIN = {"kanca": (0.1, "Bu roket yere inmedi, kule onu tuttu!", True),
         "boy": (3.5, "Boyu 124 metre, yaklaşık 40 kat.", False),
         "donus": (7.05, "Dakikalar sonra, alt parça geri döndü.", False),
         "tut": (10.4, "Kule kollarını kapattı, onu havada tuttu!", True),
         "gece": (14.5, "Bu gece sıra üst parçada. O da tutulursa, bu bir ilk olacak.", False),
         "kapanis": (19.05, "SabaHaber'i takip et.", False)}
OLAY = [(0.0, "gurleme", 0.6, 2.8), (2.8, "flap", 0.6), (2.95, "flap", 0.6), (3.1, "flap", 0.6), (2.85, "whoosh", 0.6), (3.72, "kapi", 0.7),
        (3.85, "tikirti", 0.35, 1.5), (5.4, "zil", 0.4), (6.95, "gurleme", 1.0, 2.2), (8.4, "pat", 1.0), (8.42, "whoosh", 0.6),
        (8.6, "gurleme", 0.35, 1.2), (9.3, "ruzgar", 0.45, 2.4), (10.75, "gurleme", 0.8, 1.6), (11.25, "servo", 0.7), (11.7, "servo", 0.7),
        (12.3, "vurus", 1.2), (12.3, "kapi", 1.3), (12.35, "tink", 0.5), (12.45, "alkis", 0.8, 2.0),
        (14.25, "whoosh", 0.65), (15.1, "pop", 0.6), (14.8, "yukari", 0.2), (18.95, "whoosh", 0.6), (19.15, "vurus", 0.5)]


def main():
    kl, cikti = sys.argv[1:3]
    p = s.parcalari_uret({k: s.okunus(v[1]) for k, v in METIN.items()}, os.path.join(kl, "ses"), None,
                         {k: s.YONERGE_GOVDE for k, v in METIN.items() if not v[2]})
    kon = None
    if p:
        kon = {k: (METIN[k][0], y, s.hizlandir(y, s.HIZ_TABAN if k == "kanca" else s.HIZ_GOVDE)) for k, (y, _) in p.items()}
        print({k: (v[0], round(v[0] + v[2], 2)) for k, v in kon.items()})
        sira = list(kon.values())
        for (b, _, d), (b2, _, _) in zip(sira, sira[1:]):
            assert b + d < b2, "seslendirme üst üste biniyor"
    print(bulten_ritim.ses_yap(cikti, SURE, "starship-2b", OLAY, "piyano", (), kon))


if __name__ == "__main__":
    main()
