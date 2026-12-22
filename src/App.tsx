import { useCallback, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Tag,
} from 'lucide-react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Header } from './components/Header';
import { ImageWithFallback } from './components/ImageWithFallback';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { RevealSection } from './components/RevealSection';
import { CATEGORIES, SITE_INFO } from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'el-aletleri': false,
    'elektrikli-el-aletleri': false,
    'elektrik-malzemeleri': false,
    'yapistirici-kimyasallar': false,
  });

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'ust') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenCategory = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: true,
    }));
    const target = document.getElementById('urunlerimiz');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleCategory = useCallback((categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        {/* HERO BÖLÜMÜ */}
        <section
          id="ust"
          className="bg-hero-dark text-white pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
              {/* Sol Kolon (Mobilde altta): Başlık, açıklama ve aksiyonlar */}
              <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-3.5 sm:gap-5">
                <p className="hero-enter text-xs font-semibold tracking-wider text-light-inverse-primary uppercase">
                  {SITE_INFO.locationBadge}
                </p>

                <h1 className="hero-enter font-display font-bold text-[30px] sm:text-4xl lg:text-[44px] xl:text-[50px] leading-[1.08] tracking-tight text-white text-balance">
                  Yapı işlerinizde{' '}
                  <span className="text-light-inverse-primary">güvenilir</span> adresiniz.
                </h1>

                <p className="hero-enter-delay-1 text-[15px] sm:text-base text-on-hero-surface leading-relaxed max-w-md text-pretty">
                  Sakarya Erenler&apos;de nalbur ve hırdavat ihtiyaçlarınız için kaliteli el aletleri, elektrikli makineler, elektrik malzemeleri ve yapı kimyasallarını seçkin markalarla sunuyoruz.
                </p>

                <div className="hero-enter-delay-2 flex flex-col gap-2.5 pt-1">
                  <a
                    href={SITE_INFO.whatsappDefaultMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-whatsapp hover:bg-[#166534] text-white font-semibold text-[15px] whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp&apos;tan Fiyat Sor</span>
                  </a>

                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    <a
                      href={SITE_INFO.phone1Href}
                      className="interactive-btn inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-full bg-hero-surface border border-white/20 hover:border-light-inverse-primary text-white font-headline font-bold text-xs sm:text-[13px] tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-light-inverse-primary shrink-0" aria-hidden="true" />
                      <span>{SITE_INFO.phone1Display}</span>
                    </a>
                    <a
                      href={SITE_INFO.phone2Href}
                      className="interactive-btn inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-full bg-hero-surface border border-white/20 hover:border-light-inverse-primary text-white font-headline font-bold text-xs sm:text-[13px] tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-light-inverse-primary shrink-0" aria-hidden="true" />
                      <span>{SITE_INFO.phone2Display}</span>
                    </a>
                  </div>
                </div>

                <p className="hero-enter-delay-2 text-xs sm:text-[13px] text-on-hero-surface/80 tabular-nums pt-0.5">
                  Hafta içi {SITE_INFO.weekdayHours} · Hafta sonu {SITE_INFO.weekendHours}
                </p>
              </div>

              {/* Sağ Kolon (Mobilde üstte): Geniş ve tam çerçeve kahraman görseli */}
              <div className="order-1 lg:order-2 lg:col-span-7 hero-enter-delay-1">
                <div className="relative w-full aspect-[16/9] lg:aspect-[16/10] rounded-2xl overflow-hidden bg-hero-dark border border-white/15 shadow-2xl shadow-black/45">
                  <ImageWithFallback
                    src={SITE_INFO.heroImageUrl}
                    webpSrc={SITE_INFO.heroImageWebp}
                    alt={SITE_INFO.heroImageAlt}
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    width={1383}
                    height={748}
                    fallbackType="hero"
                    className="absolute inset-0 w-full h-full object-cover object-right"
                    fallbackClassName="absolute inset-0 w-full h-full rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BÖLÜM 1: HİZMETLER VE ÜRÜN GRUPLARI */}
        <RevealSection
          id="hizmetler"
          className="py-16 md:py-20 bg-light-surface scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-2 border-b border-light-outline-variant pb-6 max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
                Ürün Grupları ve Hizmetler
              </span>
              <h2 className="font-headline font-bold text-3xl sm:text-4xl text-hero-dark text-balance tracking-tight">
                Hizmetlerimiz ve Ürün Gruplarımız
              </h2>
              <p className="text-[15px] sm:text-base text-light-on-surface-variant text-pretty">
                Erenler ve Sakarya genelindeki tadilat, tesisat ve şantiye işleri için ürün grubunu seçip çeşitleri inceleyebilir, WhatsApp üzerinden hemen fiyat sorabilirsiniz.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {CATEGORIES.map((category) => (
                <article
                  key={category.id}
                  className="interactive-card bg-white border border-light-outline-variant hover:border-brand-gold rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenCategory(category.id)}
                      className="w-full block bg-white border-b border-light-outline-variant/60 cursor-pointer text-left"
                      aria-label={`${category.title} ürünlerini gör`}
                    >
                      <div className="relative w-full aspect-[16/10] bg-white">
                        <ImageWithFallback
                          src={category.coverImage}
                          webpSrc={category.coverImageWebp}
                          alt={category.coverImageAlt}
                          loading="eager"
                          decoding="async"
                          fallbackType={category.id as 'el-aletleri' | 'elektrikli-el-aletleri' | 'elektrik-malzemeleri' | 'yapistirici-kimyasallar'}
                          className="absolute inset-0 w-full h-full object-contain p-3"
                          fallbackClassName="absolute inset-0 w-full h-full rounded-lg"
                        />
                      </div>
                    </button>

                    <div className="p-5 flex flex-col gap-2">
                      <h3 className="font-headline font-bold text-lg text-hero-dark">
                        {category.title}
                      </h3>
                      <p className="text-[13px] text-light-on-surface-variant leading-relaxed">
                        {category.description}
                      </p>
                      <p className="text-xs font-semibold text-brand-gold/90 pt-0.5 leading-relaxed">
                        {category.brands.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-light-outline-variant/60 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenCategory(category.id)}
                      className="interactive-btn w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-container text-hero-dark text-sm font-semibold"
                    >
                      <span>Ürünleri Gör</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                    <a
                      href={`https://wa.me/905445305453?text=${encodeURIComponent(
                        `Merhaba, ${category.title} ürünleri hakkında fiyat alabilir miyim?`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-1.5 text-sm font-semibold text-whatsapp hover:underline"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>WhatsApp&apos;tan Fiyat Sor</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* BÖLÜM 2: NEDEN BİZ? */}
        <RevealSection
          id="neden-biz"
          className="py-16 md:py-20 bg-brand-gold text-white scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex items-center">
                <div className="relative w-full aspect-[3/2] lg:aspect-[4/3] rounded-xl overflow-hidden bg-hero-dark border border-white/15 shadow-xl shadow-black/25">
                  <ImageWithFallback
                    src={SITE_INFO.whyUsImageUrl}
                    webpSrc={SITE_INFO.whyUsImageWebp}
                    alt={SITE_INFO.whyUsImageAlt}
                    loading="eager"
                    decoding="async"
                    width={1190}
                    height={789}
                    fallbackType="why-us"
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    fallbackClassName="absolute inset-0 w-full h-full rounded-xl"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center gap-6">
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-semibold tracking-wider text-light-inverse-primary uppercase">
                    Neden Biz?
                  </span>
                  <h2 className="font-headline font-bold text-3xl sm:text-4xl text-white text-balance tracking-tight">
                    Keskinler Yapı Malzemeleri
                  </h2>
                  <p className="text-[15px] text-on-hero-surface leading-relaxed max-w-2xl text-pretty pt-1">
                    Erenler nalbur ve Sakarya hırdavat arayışınızda Çaybaşı Yeniköy Mahallesi&apos;ndeki mağazamızla ustaların, şantiyelerin ve ev kullanıcılarının yanındayız. Yapı malzemeleri Sakarya genelinde doğru ürün ve hızlı bilgi desteği arayan herkese Pazar günü dahil hizmet veriyoruz.
                  </p>
                </div>

                <div className="flex flex-col divide-y divide-white/20 border-y border-white/20">
                  <div className="py-5 flex items-start gap-3.5">
                    <BadgeCheck className="w-6 h-6 text-light-inverse-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline font-bold text-lg text-white">
                        Güvenilir Markalar
                      </h3>
                      <p className="text-[15px] text-on-hero-surface leading-relaxed">
                        İzeltaş, Bosch, Knipex, Viko, Dayson, Soudal ve daha birçok seçkin markayı tek çatı altında sunuyoruz.
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-3.5">
                    <Tag className="w-6 h-6 text-light-inverse-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline font-bold text-lg text-white">
                        Kaliteli Ürün, Uygun Fiyat
                      </h3>
                      <p className="text-[15px] text-on-hero-surface leading-relaxed">
                        Güncel fiyat ve stok bilgisi için WhatsApp veya telefon üzerinden doğrudan hızlıca ulaşabilirsiniz.
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-3.5">
                    <Clock className="w-6 h-6 text-light-inverse-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline font-bold text-lg text-white">
                        Pazar Günü Açık
                      </h3>
                      <p className="text-[15px] text-on-hero-surface leading-relaxed tabular-nums">
                        Hafta içi {SITE_INFO.weekdayHours}, hafta sonu {SITE_INFO.weekendHours} saatleri arasında hizmetinizdeyiz.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* BÖLÜM 3: İNTERAKTİF ÜRÜN KATALOĞU */}
        <ProductCatalogSection
          activeCategory={activeCategory}
          onActiveCategoryChange={setActiveCategory}
          expandedCategories={expandedCategories}
          onToggleCategory={handleToggleCategory}
        />

        {/* BÖLÜM 4: ADRES, ÇALIŞMA SAATLERİ VE GÖMÜLÜ GOOGLE HARİTASI */}
        <RevealSection
          id="iletisim"
          className="py-16 md:py-20 bg-hero-dark text-white scroll-mt-16"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-xs font-semibold tracking-wider text-light-inverse-primary uppercase">
                Ulaşım ve İletişim
              </span>
              <h2 className="font-headline font-bold text-3xl sm:text-4xl text-white text-balance tracking-tight">
                Adres, Çalışma Saatleri ve Harita
              </h2>
              <p className="text-[15px] text-on-hero-surface leading-relaxed text-pretty pt-1">
                Sakarya nalbur ve yapı malzemeleri ihtiyaçlarınız için Erenler Çaybaşı Yeniköy&apos;deki mağazamızı ziyaret edebilir, telefon veya WhatsApp üzerinden güncel stok bilgisi alabilirsiniz.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Sol Kolon: Bilgiler */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2 border-b border-white/15 pb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-on-hero-surface uppercase">
                      <MapPin className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
                      <span>Açık Adres</span>
                    </div>
                    <address className="not-italic text-[16px] text-white leading-relaxed">
                      {SITE_INFO.address}
                    </address>
                  </div>

                  <div className="flex flex-col gap-2 border-b border-white/15 pb-5">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-on-hero-surface uppercase">
                      <Clock className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
                      <span>Çalışma Saatleri</span>
                    </div>
                    <div className="flex flex-col gap-1 text-[15px] text-white tabular-nums">
                      <p>
                        Hafta içi:{' '}
                        <span className="font-headline font-semibold">{SITE_INFO.weekdayHours}</span>
                      </p>
                      <p>
                        Hafta sonu:{' '}
                        <span className="font-headline font-semibold">{SITE_INFO.weekendHours}</span>{' '}
                        <span className="text-light-inverse-primary font-semibold">(Pazar Açık)</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <span className="text-xs font-semibold tracking-wider text-on-hero-surface uppercase">
                      Telefon ve WhatsApp
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={SITE_INFO.phone1Href}
                        className="interactive-btn inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-hero-surface border border-white/20 hover:border-light-inverse-primary font-headline font-bold text-sm text-white tabular-nums whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
                        <span>{SITE_INFO.phone1Display}</span>
                      </a>
                      <a
                        href={SITE_INFO.phone2Href}
                        className="interactive-btn inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-hero-surface border border-white/20 hover:border-light-inverse-primary font-headline font-bold text-sm text-white tabular-nums whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
                        <span>{SITE_INFO.phone2Display}</span>
                      </a>
                    </div>
                    <a
                      href={SITE_INFO.whatsappDefaultMsg}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-btn w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-whatsapp hover:bg-[#166534] text-white font-semibold text-[15px]"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>
                        WhatsApp: <span className="font-headline font-bold tabular-nums">{SITE_INFO.phone1Display}</span>
                      </span>
                    </a>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-sm text-on-hero-surface hover:text-white hover:underline underline-offset-4 transition-colors text-center sm:text-left pt-0.5 break-all"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Sağ Kolon: Gerçek Google Haritalar Gömülü Harita + Yol Tarifi Al */}
              <div className="lg:col-span-7 bg-hero-surface border border-white/20 rounded-xl overflow-hidden flex flex-col">
                <div className="relative w-full min-h-[300px] sm:min-h-[340px] flex-1 bg-light-surface-container-low">
                  <iframe
                    title="Keskinler Yapı Malzemeleri Konum Haritası"
                    src={SITE_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="w-full h-full min-h-[300px] sm:min-h-[340px] border-0 block"
                  />
                </div>
                <div className="p-4 sm:p-5 border-t border-white/15 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                  <a
                    href={SITE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white hover:bg-light-surface-container-low text-hero-dark font-semibold text-[15px]"
                  >
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Yol Tarifi Al</span>
                  </a>
                  <a
                    href={SITE_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-sm font-semibold text-on-hero-surface hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>Haritalar&apos;da Aç</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* ALT BİLGİ (FOOTER) */}
      <footer className="bg-light-surface-dim text-hero-dark border-t border-light-outline-variant py-10 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <ImageWithFallback
                src={SITE_INFO.logoUrl}
                alt={SITE_INFO.logoAlt}
                width={36}
                height={36}
                decoding="async"
                fallbackType="logo"
                className="w-9 h-9 rounded-lg object-contain bg-white p-0.5 shrink-0"
              />
              <span className="font-headline font-bold text-[17px] text-hero-dark">
                {SITE_INFO.name}
              </span>
            </div>
            <p className="text-sm font-medium text-brand-gold">
              Erenler / Sakarya · Nalbur, Hırdavat ve Yapı Malzemeleri
            </p>
            <address className="not-italic text-sm text-light-on-surface-variant">
              {SITE_INFO.shortAddress}
            </address>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-headline font-bold text-hero-dark tabular-nums">
              <a
                href={SITE_INFO.phone1Href}
                className="hover:text-brand-gold hover:underline underline-offset-4 transition-colors"
              >
                {SITE_INFO.phone1Display}
              </a>
              <span className="text-light-outline" aria-hidden="true">·</span>
              <a
                href={SITE_INFO.phone2Href}
                className="hover:text-brand-gold hover:underline underline-offset-4 transition-colors"
              >
                {SITE_INFO.phone2Display}
              </a>
            </div>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="text-sm text-light-on-surface-variant hover:text-hero-dark hover:underline underline-offset-4 transition-colors"
            >
              {SITE_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
