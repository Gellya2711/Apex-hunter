import React, { useEffect, useState } from 'react';

export function resolvePublicAsset(src) {
  if (!src) return '';
  const trimmed = String(src).trim();
  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) return trimmed;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  const clean = trimmed.replace(/^\/+/, '');
  if (base !== '/' && clean.startsWith(base.replace(/^\/+/, ''))) {
    return `/${clean}`;
  }
  return `${base}${clean}`;
}

export default function DriverAvatar({ driver, size = 84, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  const color = driver?.color || '#22d3ee';
  const code = driver?.code || 'F1';
  const number = driver?.number ?? '';
  const photoSrc = resolvePublicAsset(driver?.photo || '');
  const gradId = `carGrad-${driver?.id || code}-${size}`;

  useEffect(() => {
    setImgFailed(false);
  }, [photoSrc, driver?.id]);

  if (photoSrc && !imgFailed) {
    return (
      <img
        src={photoSrc}
        alt={driver?.name || code}
        onError={() => setImgFailed(true)}
        style={{ width: size, height: size, borderColor: `${color}88` }}
        className={`rounded-2xl object-cover object-top border shrink-0 ${className}`}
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

      <svg viewBox="0 0 120 70" className="w-full h-11 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M14 48 L22 34 L34 34 L42 24 L78 22 C96 23, 108 32, 110 46 L96 52 L22 54 Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="1.2"
        />
        <path d="M54 27 C68 25, 82 28, 92 35 L64 38 Z" fill="#090d16" />
        <path
          d="M24 44 L102 42"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="33" cy="54" r="10" fill="#090d16" stroke="#f8fafc" strokeWidth="2.4" />
        <circle cx="33" cy="54" r="4" fill={color} />
        <circle cx="89" cy="52" r="10" fill="#090d16" stroke="#f8fafc" strokeWidth="2.4" />
        <circle cx="89" cy="52" r="4" fill={color} />
      </svg>

      <div className="text-center text-xs font-black tracking-widest text-white">
        {code}
      </div>
    </div>
  );
}
