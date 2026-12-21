import { useEffect, useState } from 'react';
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
  webpSrc?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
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
  webpSrc,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'eager',
  decoding = 'sync',
  fetchPriority,
  width,
  height,
  theme = 'light',
  fallbackType = 'product',
  brand,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(!src);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setFailed(!src);
    setRetryCount(0);
  }, [src]);

  if (failed) {
    if (fallbackType === 'logo') {
      return (
        <img
          src="/images/logo.svg"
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
          className={`relative flex flex-col items-center justify-center p-6 sm:p-10 bg-gradient-to-br from-[#163963] via-[#0F2744] to-[#0B1C30] text-white text-center overflow-hidden ${fallbackClassName || className}`}
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-4">
            <Wrench className="w-7 h-7 sm:w-8 sm:h-8 text-light-inverse-primary" aria-hidden="true" />
          </div>
          <p className="font-headline font-bold text-lg sm:text-2xl text-white tracking-tight">
            Keskinler Yapı Malzemeleri
          </p>
          <p className="mt-2 text-xs sm:text-sm text-on-hero-surface/85 max-w-md leading-relaxed">
            İzeltaş · Bosch · Knipex · Viko · Dayson · Soudal
          </p>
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

  const effectiveSrc =
    retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}r=${retryCount}` : src;

  const imgElement = (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      onError={() => {
        if (retryCount < 1 && src) {
          window.setTimeout(() => setRetryCount((c) => c + 1), 600);
        } else {
          setFailed(true);
        }
      }}
      className={className}
    />
  );

  if (webpSrc && retryCount === 0) {
    return (
      <picture className="contents">
        <source srcSet={webpSrc} type="image/webp" />
        {imgElement}
      </picture>
    );
  }

  return imgElement;
}
