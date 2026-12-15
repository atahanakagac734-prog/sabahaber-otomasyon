import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// Ekranin bir ucundan obur ucuna hizla gecen kodla cizilmis yaris arabasi.
// Marka logosu kullanilmaz; sadece renk ve siluet.
const Teker: React.FC<{ cx: number; aci: number }> = ({ cx, aci }) => (
  <g transform={`translate(${cx},150) rotate(${aci})`}>
    <circle r="42" fill="#111" />
    <circle r="22" fill="#bbb" />
    {[0, 60, 120].map((a) => (
      <rect key={a} x="-3" y="-22" width="6" height="44" fill="#666" transform={`rotate(${a})`} />
    ))}
  </g>
);

export const ArabaGeciyor: React.FC<{ baslik: string; renk: string }> = ({ baslik, renk }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 45], [-900, 1200], { easing: Easing.inOut(Easing.cubic), extrapolateRight: "clamp" });
  const hiz = Math.abs(interpolate(frame, [0, 22, 45], [0.2, 1, 0.2], { extrapolateRight: "clamp" }));
  const aci = frame * 40;
  const yazi = interpolate(frame, [28, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#0e1a2b 0%,#203a5c 55%,#3a3a3a 55%,#2a2a2a 100%)" }}>
      {/* pist cizgileri */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ position: "absolute", top: 1320, left: ((i * 260 - frame * 30) % 1560 + 1560) % 1560 - 240, width: 140, height: 14, background: "#f0f0f0" }} />
      ))}
      {/* hiz cizgileri */}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", top: 1040 + i * 38, left: x - 380 - i * 40, width: 300 * hiz, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.5)" }} />
      ))}
      <svg style={{ position: "absolute", top: 900, left: x }} width="1040" height="274" viewBox="0 0 760 200">
        <path d="M20 150 L40 110 Q120 95 220 70 Q300 40 420 45 Q500 50 560 85 L700 105 Q740 115 745 150 Z" fill={renk} />
        <path d="M250 75 Q320 50 410 55 L440 90 L240 95 Z" fill="#1d2b3a" opacity="0.85" />
        <rect x="690" y="118" width="40" height="10" fill="#ffd54a" />
        <Teker cx={170} aci={aci} />
        <Teker cx={600} aci={aci} />
      </svg>
      <div style={{ position: "absolute", top: 360, left: 60, right: 60, textAlign: "center", color: "white", fontFamily: "sans-serif", fontWeight: 900, fontSize: 92, opacity: yazi, transform: `scale(${0.8 + 0.2 * yazi})` }}>
        {baslik}
      </div>
    </AbsoluteFill>
  );
};
