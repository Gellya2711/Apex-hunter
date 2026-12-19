import React, { useState } from 'react';

export default function DriverAvatar({ driver, size = 84, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const color = driver?.color || '#22d3ee';
  const code = driver?.code || 'F1';
  const number = driver?.number ?? '';

  if (driver?.photo && !imgFailed) {
    return (
      <img
        src={driver.photo}
        alt={driver.name || code}
        onError={() => setImgFailed(true)}
        style={{ width: size, height: size }}
        className={`rounded-2xl object-cover border border-white/15 bg-slate-900 shrink-0 ${className}`}
      />
    );
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color}33 0%, #0b1220 75%)`,
        borderColor: `${color}88`,
      }}
      className={`relative rounded-2xl border overflow-hidden flex flex-col justify-between p-2 shrink-0 ${className}`}
    >
      <div className="flex items-center justify-between text-[10px] font-bold tracking-wider text-white/80">
        <span>{driver?.flag || '🏁'}</span>
        <span>#{number}</span>
      </div>

      <svg viewBox="0 0 120 70" className="w-full h-11 opacity-95">
        <path
          d="M16 54 C24 28, 52 18, 86 22 C102 24, 110 34, 108 46 L94 52 L24 56 Z"
          fill={color}
          fillOpacity="0.88"
        />
        <path
          d="M54 27 C69 25, 84 28, 95 35 L66 38 Z"
          fill="#090d16"
        />
        <circle cx="32" cy="56" r="10" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="88" cy="54" r="10" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
      </svg>

      <div className="text-center text-xs font-black tracking-widest text-white">
        {code}
      </div>
    </div>
  );
}
