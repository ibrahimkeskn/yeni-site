import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { SITE_INFO } from '../data/catalog';
import { ImageWithFallback } from './ImageWithFallback';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'hizmetler', label: 'Hizmetler' },
  { id: 'urunlerimiz', label: 'Ürünlerimiz' },
  { id: 'neden-biz', label: 'Neden Biz?' },
  { id: 'iletisim', label: 'İletişim' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-light-outline-variant/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand */}
        <a
          href="#ust"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('ust');
          }}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group"
        >
          <ImageWithFallback
            src={SITE_INFO.logoUrl}
            alt={SITE_INFO.logoAlt}
            loading="eager"
            decoding="sync"
            width={40}
            height={40}
            fallbackType="logo"
            className="w-10 h-10 rounded-lg object-contain bg-white shrink-0"
          />
          <span className="font-headline font-bold text-[17px] tracking-tight text-hero-dark">
            {SITE_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Desktop nav links */}
        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-light-on-surface-variant"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-hero-dark hover:underline underline-offset-4 decoration-brand-gold/70 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action & Mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SITE_INFO.whatsappDefaultMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-brand-gold hover:bg-hero-surface text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Fiyat Sor</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-hero-dark hover:bg-light-surface-container transition-colors"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Menu */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobil menü"
          className="md:hidden border-t border-light-outline-variant bg-light-surface-container-low px-4 py-3 flex flex-col gap-1 shadow-lg"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="py-3 px-3 rounded-lg font-semibold text-[15px] text-hero-dark hover:bg-light-surface-container transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE_INFO.phone1Href}
            className="mt-1 py-3 px-3 rounded-lg font-mono font-semibold text-[15px] text-brand-gold bg-white border border-light-outline-variant/70 text-center tabular-nums"
          >
            Ara: {SITE_INFO.phone1Display}
          </a>
        </nav>
      )}
    </header> <link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/logo.png" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

  );
}
