import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  MessageCircle,
  Phone,
  Search,
  SearchX,
  Store,
  X,
} from 'lucide-react';
import {
  BRAND_DETAILS,
  CATEGORIES,
  SITE_INFO,
  getProductImageAlt,
  normalizeTurkish,
  type ProductCategory,
  type ProductItem,
} from '../data/catalog';
import { ImageWithFallback } from './ImageWithFallback';
import { RevealSection } from './RevealSection';

interface ProductCatalogSectionProps {
  activeCategory: string;
  onActiveCategoryChange: (catId: string) => void;
  expandedCategories: Record<string, boolean>;
  onToggleCategory: (catId: string) => void;
}

interface SelectedProduct {
  product: ProductItem;
  categoryTitle: string;
}

export function ProductCatalogSection({
  activeCategory,
  onActiveCategoryChange,
  expandedCategories,
  onToggleCategory,
}: ProductCatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<SelectedProduct | null>(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  const tokens = useMemo(() => {
    const norm = normalizeTurkish(searchQuery);
    return norm ? norm.split(/\s+/).filter(Boolean) : [];
  }, [searchQuery]);

  const visibleCategories: ProductCategory[] = useMemo(() => {
    return activeCategory === 'all'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.id === activeCategory);
  }, [activeCategory]);

  const searchResults = useMemo(() => {
    if (!tokens.length) return [];
    const results: Array<{ product: ProductItem; categoryTitle: string }> = [];
    for (const cat of visibleCategories) {
      for (const product of cat.products) {
        const haystack = normalizeTurkish(`${cat.title} ${product.brand} ${product.title}`);
        if (tokens.every((t) => haystack.includes(t))) {
          results.push({ product, categoryTitle: cat.title });
        }
      }
    }
    return results;
  }, [tokens, visibleCategories]);

  const isSearching = tokens.length > 0;

  return (
    <RevealSection
      id="urunlerimiz"
      className="py-16 md:py-20 bg-light-surface-dim/70 border-t border-light-outline-variant/60 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant pb-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
              Ürün Kataloğu
            </span>
            <h2 className="font-headline font-bold text-3xl sm:text-4xl text-hero-dark text-balance tracking-tight">
              Ürünlerimiz
            </h2>
            <p className="text-[15px] sm:text-base text-light-on-surface-variant text-pretty">
              Kategorilere göre ürünleri inceleyebilir, marka veya ürün adıyla arama yapıp WhatsApp&apos;tan hemen fiyat sorabilirsiniz.
            </p>
          </div>
          <a
            href={SITE_INFO.whatsappDefaultMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-btn self-start md:self-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp hover:bg-[#166534] text-white font-semibold text-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp&apos;tan Stok Sor</span>
          </a>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col gap-4">
          <div className="relative flex items-center w-full bg-white border border-light-outline-variant focus-within:border-brand-gold rounded-full px-4 py-2.5 transition-colors">
            <Search className="w-5 h-5 text-brand-gold mr-3 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün veya marka ara (İzeltaş, Bosch, Viko, Dayson...)"
              aria-label="Ürün veya marka ara"
              className="w-full bg-transparent border-0 p-0 text-[15px] text-hero-dark placeholder:text-light-on-surface-variant focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı temizle"
                className="ml-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-light-surface-container-low text-hero-dark hover:bg-light-surface-container transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Ürün kategorisi filtresi"
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onActiveCategoryChange('all')}
              className={`interactive-btn shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-brand-gold text-white'
                  : 'bg-white border border-light-outline-variant text-hero-dark hover:border-brand-gold/60'
              }`}
            >
              Tümü ({CATEGORIES.reduce((sum, c) => sum + c.products.length, 0)})
            </button>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onActiveCategoryChange(cat.id)}
                  className={`interactive-btn shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap ${
                    isActive
                      ? 'bg-brand-gold text-white'
                      : 'bg-white border border-light-outline-variant text-hero-dark hover:border-brand-gold/60'
                  }`}
                >
                  {cat.title} ({cat.products.length})
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Results View */}
        {isSearching ? (
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold text-light-on-surface-variant">
              {searchResults.length} sonuç bulundu
            </p>

            {searchResults.length === 0 ? (
              <div className="bg-white border border-light-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
                <SearchX className="w-10 h-10 text-brand-gold/70" aria-hidden="true" />
                <h3 className="font-headline font-bold text-lg text-hero-dark">
                  Eşleşen ürün bulunamadı
                </h3>
                <p className="text-[15px] text-light-on-surface-variant max-w-md">
                  Aradığınız ürün mağazamızda mevcut olabilir. WhatsApp üzerinden doğrudan stok ve fiyat sorabilirsiniz.
                </p>
                <a
                  href={`https://wa.me/905445305453?text=${encodeURIComponent(
                    `Merhaba, "${searchQuery.trim()}" ürünü hakkında stok ve fiyat bilgisi alabilir miyim?`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-btn mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp text-white font-semibold text-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp&apos;tan Sor</span>
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch">
                {searchResults.map(({ product, categoryTitle }) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryTitle={categoryTitle}
                    categoryId={CATEGORIES.find((c) => c.title === categoryTitle)?.id || 'product'}
                    onSelect={() => setSelected({ product, categoryTitle })}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Accordion Category Panels */
          <div className="flex flex-col gap-6">
            {visibleCategories.map((cat) => {
              const isOpen = !!expandedCategories[cat.id];
              return (
                <article
                  key={cat.id}
                  id={`kategori-${cat.id}`}
                  className="bg-white border border-light-outline-variant rounded-xl overflow-hidden scroll-mt-24"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => onToggleCategory(cat.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleCategory(cat.id);
                      }
                    }}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5 cursor-pointer hover:bg-light-surface-container-low/40 transition-colors"
                  >
                    <div className="relative w-full sm:w-44 aspect-[16/10] shrink-0 rounded-lg bg-light-surface-container-low/60 overflow-hidden">
                      <ImageWithFallback
                        src={cat.coverImage}
                        webpSrc={cat.coverImageWebp}
                        alt={cat.coverImageAlt}
                        loading="eager"
                        decoding="async"
                        fallbackType={cat.id as 'el-aletleri' | 'elektrikli-el-aletleri' | 'elektrik-malzemeleri' | 'yapistirici-kimyasallar'}
                        className="absolute inset-0 w-full h-full object-contain p-2"
                        fallbackClassName="absolute inset-0 w-full h-full rounded-md"
                      />
                    </div>

                    <div className="flex-1 flex flex-col gap-2 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-headline font-bold text-xl sm:text-2xl text-hero-dark">
                          {cat.title}
                        </h3>
                        <span className="text-xs font-semibold text-light-on-surface-variant tabular-nums">
                          {cat.products.length} ürün
                        </span>
                      </div>
                      <p className="text-sm text-light-on-surface-variant leading-relaxed text-pretty">
                        {cat.description}
                      </p>
                      <p className="text-xs font-semibold text-brand-gold/90">
                        {cat.brands.join(' · ')}
                      </p>
                      <div className="pt-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-gold">
                          <span>{isOpen ? 'Ürünleri Gizle' : 'Ürünleri Gör'}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="p-4 sm:p-6 border-t border-light-outline-variant bg-light-surface-container-low/40">
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 items-stretch">
                        {cat.products.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            categoryTitle={cat.title}
                            categoryId={cat.id}
                            onSelect={() => setSelected({ product, categoryTitle: cat.title })}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
        {/* Mağazamızdaki Markalar */}
        <div className="pt-8 border-t border-light-outline-variant flex flex-col gap-6">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-brand-gold uppercase">
              Seçkin Markalar
            </span>
            <h3 className="font-headline font-bold text-2xl sm:text-[26px] text-hero-dark tracking-tight">
              Mağazamızdaki Markalar
            </h3>
            <p className="text-sm sm:text-[15px] text-light-on-surface-variant leading-relaxed text-pretty">
              Erenler ve Sakarya&apos;daki ustalar, işletmeler ve ev kullanıcıları için el aletleri, elektrikli makineler, elektrik tesisatı ve yapı kimyasallarında güvenilir markaları bir araya getiriyoruz.
            </p>
          </div>

          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {BRAND_DETAILS.map((brand) => (
              <div
                key={brand.name}
                className="flex flex-col gap-1 pt-3.5 border-t border-light-outline-variant/70"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <dt className="font-headline font-bold text-[15px] text-hero-dark">
                    {brand.name}
                  </dt>
                  <span className="text-[11px] font-semibold text-brand-gold/90 whitespace-nowrap">
                    {brand.category}
                  </span>
                </div>
                <dd className="text-[13px] text-light-on-surface-variant leading-relaxed">
                  {brand.summary}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Product Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-hero-dark/70 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-light-outline-variant shadow-2xl p-5 sm:p-7 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
              <span className="text-xs font-semibold text-brand-gold uppercase tracking-wider">
                {selected.categoryTitle}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Kapat"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-hero-dark hover:bg-light-surface-container transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 items-center">
              <div className="relative w-full aspect-square rounded-xl border border-light-outline-variant bg-white overflow-hidden">
                <ImageWithFallback
                  src={selected.product.image}
                  alt={getProductImageAlt(selected.product, selected.categoryTitle)}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  fallbackType={(CATEGORIES.find((c) => c.title === selected.categoryTitle)?.id || 'product') as 'el-aletleri' | 'elektrikli-el-aletleri' | 'elektrik-malzemeleri' | 'yapistirici-kimyasallar' | 'product'}
                  brand={selected.product.brand}
                  className="absolute inset-0 w-full h-full object-contain p-4"
                  fallbackClassName="absolute inset-0 w-full h-full rounded-lg"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div className="text-xs font-semibold text-light-on-surface-variant">
                  <span className="text-brand-gold uppercase">{selected.product.brand}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>Stokta</span>
                </div>

                <h3
                  id="modal-product-title"
                  className="font-headline font-bold text-2xl text-hero-dark leading-snug text-balance"
                >
                  {selected.product.title}
                </h3>

                <p className="text-sm text-light-on-surface-variant leading-relaxed">
                  Güncel fiyat ve stok teyidi için WhatsApp üzerinden doğrudan bize yazabilir veya telefonla arayabilirsiniz.
                </p>

                <div className="flex flex-col gap-2 text-sm text-hero-dark bg-light-surface-container-low rounded-xl p-3.5 border border-light-outline-variant/60">
                  <div className="flex items-start gap-2">
                    <Store className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Erenler / Sakarya mağazamızdan elden teslim</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      Hafta içi {SITE_INFO.weekdayHours} · Hafta sonu {SITE_INFO.weekendHours}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-1">
                  <a
                    href={selected.product.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-whatsapp hover:bg-[#166534] text-white font-semibold text-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp&apos;tan Fiyat &amp; Stok Sor</span>
                  </a>
                  <a
                    href={SITE_INFO.phone1Href}
                    className="interactive-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-low border border-light-outline-variant text-hero-dark font-mono font-semibold text-sm tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-brand-gold shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.phone1Display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </RevealSection>
  );
}

interface ProductCardProps {
  product: ProductItem;
  categoryTitle: string;
  categoryId: string;
  onSelect: () => void;
}

function ProductCard({ product, categoryTitle, categoryId, onSelect }: ProductCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="interactive-card h-full rounded-xl border border-light-outline-variant hover:border-brand-gold bg-white overflow-hidden flex flex-col justify-between cursor-pointer text-left"
    >
      <div className="relative w-full aspect-square bg-white border-b border-light-outline-variant/60 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={getProductImageAlt(product, categoryTitle)}
          loading="eager"
          decoding="async"
          fetchPriority="low"
          fallbackType={categoryId as 'el-aletleri' | 'elektrikli-el-aletleri' | 'elektrik-malzemeleri' | 'yapistirici-kimyasallar' | 'product'}
          brand={product.brand}
          className="absolute inset-0 w-full h-full object-contain p-3"
          fallbackClassName="absolute inset-0 w-full h-full rounded-lg"
        />
      </div>

      <div className="p-3 sm:p-3.5 flex flex-col justify-between gap-2.5 flex-1">
        <div className="flex flex-col gap-1">
          <div className="text-[11px] font-semibold text-light-on-surface-variant flex items-center gap-1.5">
            <span className="text-brand-gold uppercase">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>Stokta</span>
          </div>
          <h4 className="font-headline font-semibold text-sm text-hero-dark leading-snug line-clamp-2">
            {product.title}
          </h4>
        </div>

        <a
          href={product.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-whatsapp hover:underline pt-2 border-t border-light-outline-variant/60"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Fiyat Sor</span>
        </a>
      </div>
    </div>
  );
}
