import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  theme?: 'light' | 'dark';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  loading = 'lazy',
  theme = 'light',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const toneClasses =
      theme === 'dark'
        ? 'bg-gradient-to-br from-hero-surface to-hero-dark text-light-inverse-primary'
        : 'bg-gradient-to-br from-light-surface-container-low to-light-surface-container text-light-primary/60';
    const textTone =
      theme === 'dark' ? 'text-on-hero-surface' : 'text-light-on-surface-variant';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2.5 p-6 text-center ${toneClasses} ${fallbackClassName || className}`}
      >
        <Wrench className="w-9 h-9 shrink-0" aria-hidden="true" />
        <span className={`text-sm font-medium line-clamp-2 max-w-[220px] ${textTone}`}>
          {alt}
        </span>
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
