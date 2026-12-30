"""Stüdyodaki 3D bardak ve altın isimliği yeniden çizer (animasyon/3d/avatar/spiker.js "masa ve fincan"). Sadece yazı ya da eşya değişince çalıştırılır, ~2 dakika.
python3 animasyon/3d/avatar/esya.py  ->  animasyon/2b/avatar/studyo3d-{aksam,gece}.jpg ve spikerin önüne gelen studyo3d-on-{aksam,gece}.png"""
import os, subprocess, tempfile
import numpy as np
from PIL import Image

BU = os.path.dirname(os.path.abspath(__file__))
AV = os.path.join(BU, "..", "..", "2b", "avatar")
KIRP = {"bardak": (0, .05, .30, .36), "isimlik": (.50, .03, .48, .22)}      # x, y (alttan), en, boy
TH = round(935 / 2) * 2


def ciz(ad, ek):
    y = os.path.join(tempfile.mkdtemp(), "k.png")
    return y, subprocess.Popen(["node", os.path.join(BU, "cek.js"), y, "1", "9", '{"bos":true%s}' % ek, ",".join(map(str, KIRP[ad]))], stdout=subprocess.DEVNULL)


def main():
    maske = {ad: ciz(ad, ',"maske":true') for ad in KIRP}
    for vakit, ek in (("aksam", ""), ("gece", ',"gece":true')):
        yol = os.path.join(AV, f"studyo3d-{vakit}.jpg")
        A = np.asarray(Image.open(yol).convert("RGB")).astype(float)
        on = np.zeros((*A.shape[:2], 4))
        for ad, (y, p) in {ad: ciz(ad, ek) for ad in KIRP}.items():
            assert p.wait() == 0 and maske[ad][1].wait() == 0, "çizilemedi: " + ad
            im = np.asarray(Image.open(y).convert("RGB")).astype(float)
            m = np.asarray(Image.open(maske[ad][0]).convert("L")).astype(float)
            h, w = m.shape
            x0, y0 = round(KIRP[ad][0] * 1080), TH - round(KIRP[ad][1] * TH) - h
            yy, xx = np.mgrid[:h, :w]
            yan = np.minimum(w - 1 - xx, xx if x0 else w)                # parçanın kenarı ışık payı yüzünden koyu çıkar: yanlarda geniş geçiş
            f = np.clip(np.minimum(np.minimum(yy, h - 1 - yy) / 14, (yan - 22) / 36), 0, 1)
            f = (f * f * (3 - 2 * f))[..., None]
            kes = np.s_[y0:y0 + h, x0:x0 + w]
            A[kes] = A[kes] * (1 - f) + im * f
            on[kes] = np.dstack([im, np.clip((m - 238) / 14, 0, 1) * 255])
        Image.fromarray(A.round().astype("uint8")).save(yol, quality=95)
        Image.fromarray(on.round().astype("uint8"), "RGBA").save(os.path.join(AV, f"studyo3d-on-{vakit}.png"))


if __name__ == "__main__":
    main()
