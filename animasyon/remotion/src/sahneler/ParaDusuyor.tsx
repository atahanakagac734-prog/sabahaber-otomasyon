import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Yukaridan bir madeni para duser, donerek iner, yerde seker ve kaybolur.
const Para: React.FC<{ gecikme: number; x: number; boy: number }> = ({ gecikme, x, boy }) => {
  const frame = useCurrentFrame() - gecikme;
  const { fps } = useVideoConfig();
  if (frame < 0) return null;
  // Dusus: yercekimi gibi hizlanir, sonra yerde yaylanarak oturur.
  const zemin = 1380;
  const dusus = spring({ frame, fps, config: { damping: 9, stiffness: 90, mass: 0.8 } });
  const y = interpolate(dusus, [0, 1], [-200, zemin]);
  // Donme: kenar gorunumu icin yatay olcek cos ile degisir; yere oturunca durur.
  const donus = Math.cos(frame * 0.45) * interpolate(frame, [0, 40], [1, 0.15], { extrapolateRight: "clamp" });
  const olcekX = Math.max(0.08, Math.abs(donus));
  const kaybol = interpolate(frame, [45, 60], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = boy / 2;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: boy, height: boy, opacity: kaybol, transform: `scaleX(${olcekX})` }}>
      <svg width={boy} height={boy} viewBox="0 0 200 200">
        <defs>
          <radialGradient id="altin" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="45%" stopColor="#f4c430" />
            <stop offset="100%" stopColor="#b8860b" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="96" fill="#9a6f00" />
        <circle cx="100" cy="100" r="88" fill="url(#altin)" />
        <circle cx="100" cy="100" r="72" fill="none" stroke="#c99a1a" strokeWidth="6" />
        <text x="100" y="128" textAnchor="middle" fontSize="84" fontWeight="900" fill="#8a6200" fontFamily="sans-serif">₺</text>
      </svg>
    </div>
  );
};

export const ParaDusuyor: React.FC<{ baslik: string }> = ({ baslik }) => {
  const frame = useCurrentFrame();
  const yaziGiris = interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#1f2a44 0%,#33476e 60%,#f07f1a 100%)" }}>
      {/* zemin */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1440, height: 8, background: "rgba(255,255,255,0.35)" }} />
      <Para gecikme={0} x={540} boy={260} />
      <Para gecikme={8} x={330} boy={170} />
      <Para gecikme={14} x={760} boy={190} />
      <div style={{ position: "absolute", top: 330, left: 60, right: 60, textAlign: "center", color: "white", fontFamily: "sans-serif", fontWeight: 900, fontSize: 86, lineHeight: 1.1, opacity: yaziGiris, transform: `translateY(${(1 - yaziGiris) * 40}px)` }}>
        {baslik}
      </div>
    </AbsoluteFill>
  );
};
