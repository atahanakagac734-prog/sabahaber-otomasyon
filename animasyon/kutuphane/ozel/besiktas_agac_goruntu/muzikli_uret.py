#!/usr/bin/env python3
"""Kodla üretilen müzik yerine gerçek parçayla üretir (Atahan, 27 Aralık 2026: "videolara uygun müzikler seç").
python3 muzikli_uret.py <parça.mp3> <başlangıç sn> <uret.py argümanları...>
Parça: "Constancy Part One", Kevin MacLeod (incompetech.com), CC BY 4.0; açıklamaya atıf yazılır. Depoya konmaz."""
import os
import runpy
import subprocess
import sys

import numpy as np

KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
sys.path.insert(0, os.path.join(KOK, "araclar"))
import muzik_uret  # noqa: E402

parca, bas = sys.argv[1], sys.argv[2]
eski = muzik_uret.uret


def uret(sure, tohum, stil=None, sessizlik=()):
    ham = subprocess.run(["ffmpeg", "-v", "error", "-ss", bas, "-i", parca, "-t", str(sure), "-ac", "2", "-ar",
                          str(muzik_uret.ORNEK), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    st = np.zeros((int(sure * muzik_uret.ORNEK), 2))
    a = np.frombuffer(ham, np.float32).reshape(-1, 2)[:len(st)]
    st[:len(a)] = a
    ref = np.asarray(eski(sure, tohum, stil)[0])          # ses düzeyi eski müzikle aynı kalsın
    st *= np.sqrt(np.mean(ref ** 2)) / np.sqrt(np.mean(st ** 2))
    st *= min(1.0, 0.95 / np.abs(st).max())
    n = int(0.5 * muzik_uret.ORNEK)
    st[-n:] *= np.linspace(1, 0, n)[:, None]
    return st, "Constancy Part One (Kevin MacLeod, CC BY 4.0)"


muzik_uret.uret = uret
sys.argv = [os.path.join(KOK, "animasyon", "2b", "avatar", "uret.py")] + sys.argv[3:]
runpy.run_path(sys.argv[0], run_name="__main__")
