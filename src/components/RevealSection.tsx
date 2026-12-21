import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function RevealSection({ id, className = '', children }: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    // Uzun bölümleri (özellikle mobil ürün kataloğu) asla opacity:0 veya GPU katmanına hapsetme
    const rect = el.getBoundingClientRect();
    const isTallOnScreen = rect.height > window.innerHeight * 1.1;
    if (isTallOnScreen || rect.top < window.innerHeight * 1.15) {
      setVisible(true);
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' },
    );

    observer.observe(el);

    // Eski mobil WebView'lar için emniyet zamanlayıcısı
    const safetyTimer = window.setTimeout(() => {
      setVisible(true);
    }, 900);

    return () => {
      window.clearTimeout(safetyTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
