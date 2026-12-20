import { useState } from 'react';
import {
  Droplets,
  Hammer,
  Package,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';

export type FallbackType =
  | 'logo'
  | 'hero'
  | 'why-us'
  | 'el-aletleri'
  | 'elektrikli-el-aletleri'
  | 'elektrik-malzemeleri'
  | 'yapistirici-kimyasallar'
  | 'product';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  theme?: 'light' | 'dark';
  fallbackType?: FallbackType;
  brand?: string;
}

function getCategoryIcon(type: FallbackType) {
  switch (type) {
    case 'el-aletleri':
      return Wrench;
    case 'elektrikli-el-aletleri':
      return Hammer;
    case 'elektrik-malzemeleri':
      return Zap;
    case 'yapistirici-kimyasallar':
      return Droplets;
    case 'why-us':
      return ShieldCheck;
    default:
      return Package;
  }
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  theme = 'light',
  fallbackType = 'product',
  brand,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    if (fallbackType === 'logo') {
      return (
        <img
          src="/favicon.svg"
          alt={alt}
          className={className}
        />
      );
    }

    if (fallbackType === 'hero') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`relative flex flex-col items-center justify-center p-6 sm:p-8 bg-gradient-to-br from-[#133155] via-[#0F2744] to-[#0B1C30] text-white overflow-hidden ${fallbackClassName || className}`}
        >
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 w-full max-w-sm">
            {[
              { Icon: Wrench, label: 'El Aletleri', sub: 'İzeltaş · Knipex' },
              { Icon: Hammer, label: 'Elektrikli Aletler', sub: 'Bosch · SGS' },
              { Icon: Zap, label: 'Elektrik', sub: 'Viko · Cata · Far' },
              { Icon: Droplets, label: 'Kimyasallar', sub: 'Dayson · Soudal' },
            ].map(({ Icon, label, sub }) => (
              <div
                key={label}
                className="rounded-xl bg-white/[0.07] border border-white/15 p-3.5 sm:p-4 flex flex-col gap-1.5"
              >
                <Icon className="w-6 h-6 text-light-inverse-primary shrink-0" aria-hidden="true" />
                <span className="font-headline font-bold text-sm text-white leading-tight">
                  {label}
                </span>
                <span className="text-[11px] text-on-hero-surface/80 truncate">
                  {sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (fallbackType === 'why-us') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center gap-4 p-8 bg-gradient-to-br from-[#133155] to-[#0B1C30] text-white text-center ${fallbackClassName || className}`}
        >
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Wrench className="w-8 h-8 text-light-inverse-primary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1 max-w-[240px]">
            <span className="font-headline font-bold text-lg text-white">
              Keskinler Yapı
            </span>
            <span className="text-sm text-on-hero-surface/85">
              İzeltaş · Bosch · Knipex · Viko · Dayson · Soudal
            </span>
          </div>
        </div>
      );
    }

    const Icon = getCategoryIcon(fallbackType);
    const toneClasses =
      theme === 'dark'
        ? 'bg-gradient-to-br from-hero-surface to-hero-dark text-light-inverse-primary'
        : 'bg-gradient-to-br from-light-surface-container-low to-light-surface-container/80 text-brand-gold';
    const subTextTone =
      theme === 'dark' ? 'text-on-hero-surface' : 'text-light-on-surface-variant';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${toneClasses} ${fallbackClassName || className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white/80 border border-light-outline-variant/60 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-brand-gold" aria-hidden="true" />
        </div>
        {brand && (
          <span className={`text-[11px] font-semibold uppercase tracking-wider ${subTextTone}`}>
            {brand}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
