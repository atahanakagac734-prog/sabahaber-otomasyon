#!/usr/bin/env python3
"""Starship videosunun sesi: Charon seslendirme (kanca + başlıklar), kısık müzik ve kodla üretilen efektler.
Kullanım: python3 ses.py <çalışma klasörü> <çıktı.wav>   (Gemini cevap vermezse sadece müzik + efekt)"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..", "araclar"))
import bulten_ritim  # noqa: E402
import seslendirme as s  # noqa: E402

SURE = 21.0
# ad: (başlangıç sn, okunacak metin, heyecanlı mı)
METIN = {"kanca": (0.1, "Dev roketi, havada yakaladılar!", True),
         "boy": (3.05, "Boyu 124 metre, 40 katlı bina kadar.", False),
         "donus": (6.55, "Alt parça, dakikalar sonra geri döndü.", False),
         "yakala": (9.75, "Kulenin mekanik kolları, onu havada kaptı!", True),
         "gece": (14.15, "Bu gece sıra üst parçada. Başarırlarsa bir ilk olacak.", False),
         "kapanis": (19.6, "SabaHaber'i takip et.", False)}
OLAY = [(0.0, "gurleme", 0.75, 2.9), (0.0, "ruzgar", 0.35, 2.9),
        (2.8, "whoosh", 0.55), (3.25, "yukari", 0.35), (3.5, "tikirti", 0.18, 1.2), (4.6, "zil", 0.40),
        (6.3, "whoosh", 0.55), (6.4, "gurleme", 0.4, 0.9), (7.15, "kapi", 0.9), (7.2, "gurleme", 0.6, 2.4),
        (9.5, "whoosh", 0.55), (9.6, "gurleme", 1.0, 1.9), (9.6, "ruzgar", 0.4, 2.0), (10.45, "servo", 0.6), (10.85, "servo", 0.6),
        (11.45, "vurus", 1.3), (11.45, "kapi", 1.4), (11.5, "tink", 0.5), (11.62, "gumbur", 0.5, 1.6), (12.0, "alkis", 0.75, 2.0),
        (13.9, "whoosh", 0.55), (14.0, "vizilti", 0.12, 5.4)] + \
       [(14.35 + i * 0.62, "bip", 0.22) for i in range(6)] + [(19.4, "whoosh", 0.55), (19.6, "vurus", 0.5)]


def main():
    kl, cikti = sys.argv[1:3]
    p = s.parcalari_uret({k: s.okunus(v[1]) for k, v in METIN.items()}, os.path.join(kl, "ses"), None,
                         {k: s.YONERGE_GOVDE for k, v in METIN.items() if not v[2]})
    kon = None
    if p:
        kon = {k: (METIN[k][0], y, s.hizlandir(y, s.HIZ_TABAN if k == "kanca" else s.HIZ_GOVDE)) for k, (y, _) in p.items()}
        sira = list(kon.values())
        for (b, _, d), (b2, _, _) in zip(sira, sira[1:]):
            assert b + d < b2, "seslendirme üst üste biniyor"
        print({k: (v[0], round(v[0] + v[2], 2)) for k, v in kon.items()})
    print(bulten_ritim.ses_yap(cikti, SURE, "starship-yakalama", OLAY, "nabiz", (), kon))


if __name__ == "__main__":
    main()
