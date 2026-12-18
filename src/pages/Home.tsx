import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Truck,
  CreditCard,
  HeartHandshake,
  Star,
  Calendar,
  Mail,
  CheckCircle2,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { ContactSection } from '../components/ContactSection';
import { SeoHead } from '../components/SeoHead';
import { CATEGORIES, FESTIVAL_PILLS } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { BLOG_ARTICLES, TESTIMONIALS } from '../data/editorial';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { handleImageError, webpImage } from '../config/images';
import type { Product } from '../types/product';

export const Home: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedFestivalTag, setSelectedFestivalTag] = useState<string>(FESTIVAL_PILLS[0].tag);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const bestSellers = useMemo(
    () => PRODUCTS.filter(p => p.badge === 'Best Seller').slice(0, 10),
    []
  );

  const newArrivals = useMemo(() => {
    const news = PRODUCTS.filter(p => p.badge === 'New' || p.badge === 'Combo');
    return news.slice(0, 5);
  }, []);

  const festivalProducts = useMemo(() => {
    const matched = PRODUCTS.filter(p =>
      p.tags.some(t => t.toLowerCase() === selectedFestivalTag.toLowerCase())
    );
    return matched.slice(0, 5);
  }, [selectedFestivalTag]);

  const kitsProducts = useMemo(
    () => PRODUCTS.filter(p => p.isPoojaKit || p.isGiftSet).slice(0, 5),
    []
  );

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('shahali_newsletter_v1') || '[]');
      localStorage.setItem(
        'shahali_newsletter_v1',
        JSON.stringify([...new Set([...existing, newsletterEmail.trim()])])
      );
    } catch {
      // ignore storage errors
    }
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  return (
    <main className="min-h-screen">
      <SeoHead
        title={SHOP_CONFIG.seo.defaultTitle}
        description={SHOP_CONFIG.seo.defaultDescription}
      />

      {/* 1. Hero Carousel */}
      <Hero />

      {/* 2. Category Circles */}
      <section className="py-10 sm:py-12 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
              BROWSE BY COLLECTION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
              Shop Devotional Categories
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3 sm:gap-4">
          {CATEGORIES.map(cat => (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group flex flex-col items-center text-center p-2 rounded-2xl hover:bg-white transition-colors"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#F7F1E4] border-2 border-[#E8E1D3] group-hover:border-[#E87722] overflow-hidden shadow-xs transition-all">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  width={256}
                  height={256}
                  loading="lazy"
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="mt-2 text-xs sm:text-[13px] font-semibold text-[#12372A] group-hover:text-[#9C4221] leading-tight">
                {cat.shortName}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Shop-by-Faith Split Banner (Mandir | Dargah) */}
      <section className="py-4 sm:py-6 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Mandir Card */}
          <Link
            to="/shop?category=Mandir%20Essentials"
            className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E8A044]/50 bg-gradient-to-r from-[#FFF7E8] to-[#FDEBD2] p-5 sm:p-7 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
          >
            <div className="flex-1 z-10">
              <span className="inline-block text-[10px] font-bold tracking-[0.16em] uppercase bg-[#B45309] text-white px-2.5 py-0.5 rounded-full mb-2.5">
                MANDIR ESSENTIALS
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#12372A] mb-1.5">
                Diyas, Kapoor, Roli &amp; Pooja Kits
              </h3>
              <p className="text-xs sm:text-sm text-[#26352D]/80 mb-4 max-w-xs">
                Daily home mandir, Navratri, Diwali &amp; Vaishno Devi Yatra samagri.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#9C4221] group-hover:translate-x-1 transition-transform">
                <span>Explore Mandir</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <img
              src={webpImage('banners/banner-mandir')}
              alt="Brass diya, camphor tablets, roli bowl and marigold flowers"
              width={240}
              height={180}
              loading="lazy"
              onError={handleImageError}
              className="w-28 h-28 sm:w-44 sm:h-36 object-cover rounded-2xl border border-white shadow-sm shrink-0"
            />
          </Link>

          {/* Dargah Card */}
          <Link
            to="/shop?category=Dargah%20Essentials"
            className="group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#6F9277]/45 bg-gradient-to-r from-[#F2F7F3] to-[#E1EEE4] p-5 sm:p-7 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all"
          >
            <div className="flex-1 z-10">
              <span className="inline-block text-[10px] font-bold tracking-[0.16em] uppercase bg-[#12372A] text-white px-2.5 py-0.5 rounded-full mb-2.5">
                DARGAH ESSENTIALS
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#12372A] mb-1.5">
                Zari Chadars, Tasbeeh, Topi &amp; Attar
              </h3>
              <p className="text-xs sm:text-sm text-[#26352D]/80 mb-4 max-w-xs">
                Green velvet chadars, prayer mats, 99-bead tasbeehs &amp; alcohol-free itr.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#12372A] group-hover:translate-x-1 transition-transform">
                <span>Explore Dargah</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
            <img
              src={webpImage('banners/banner-dargah')}
              alt="Green velvet gold-zari chadar, wooden tasbeeh, white prayer cap and attar bottle"
              width={240}
              height={180}
              loading="lazy"
              onError={handleImageError}
              className="w-28 h-28 sm:w-44 sm:h-36 object-cover rounded-2xl border border-white shadow-sm shrink-0"
            />
          </Link>
        </div>
      </section>

      {/* 4. Best Sellers (5/4/3/2 responsive grid) */}
      <section className="py-10 sm:py-12 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
              MOST LOVED IN JAMMU
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop?sort=rating"
            className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
          >
            <span>Shop All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {bestSellers.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={p => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="py-10 sm:py-12 bg-[#F4EDE0]/55 border-y border-[#E8E1D3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
                FRESHLY STOCKED
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
                New Arrivals &amp; Combos
              </h2>
            </div>
            <Link
              to="/shop?category=Shop%20Special"
              className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
            >
              <span>See More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {newArrivals.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={p => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Festival Collection */}
      <section className="py-10 sm:py-14 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
              SEASONAL &amp; YATRA ESSENTIALS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
              Festival &amp; Ziyarat Collection
            </h2>
          </div>
          <Link
            to="/shop?category=Festival%20Specials"
            className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
          >
            <span>All Festival Items</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontally scrollable festival chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5">
          {FESTIVAL_PILLS.map(fest => {
            const active = selectedFestivalTag === fest.tag;
            return (
              <button
                key={fest.id}
                type="button"
                onClick={() => setSelectedFestivalTag(fest.tag)}
                className={`shrink-0 min-h-[42px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#12372A] text-white border-[#12372A]'
                    : 'bg-[#FFFDF8] text-[#12372A] border-[#E8E1D3] hover:border-[#E87722]'
                }`}
              >
                {fest.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {festivalProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={p => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* 7. Pooja & Ziyarat Kits */}
      <section className="py-10 sm:py-12 bg-[#FFFDF8] border-y border-[#E8E1D3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
                READY-TO-OFFER SETS
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
                Pooja &amp; Ziyarat Kits
              </h2>
            </div>
            <Link
              to="/shop?category=Pooja%20Kits"
              className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
            >
              <span>All Kits &amp; Gift Sets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {kitsProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={p => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us */}
      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
            THE {ShahAli.toUpperCase()} PROMISE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
            Pure Ingredients. Respectful Packing. Local Trust.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: Sparkles, ...SHOP_CONFIG.features[0] },
            { icon: Truck, ...SHOP_CONFIG.features[1] },
            { icon: CreditCard, ...SHOP_CONFIG.features[2] },
            { icon: HeartHandshake, ...SHOP_CONFIG.features[3] },
          ].map(feat => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-[#FFFDF8] rounded-2xl p-5 sm:p-6 border border-[#E8E1D3] shadow-2xs"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FAF5EC] border border-[#E8A044]/40 text-[#9C4221] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#12372A] mb-1.5">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#26352D]/80 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-12 bg-[#12372A] text-[#FAF5EC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-9">
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#E8A044] uppercase block mb-1">
              DEVOTEE REVIEWS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Trusted by Families Across Jammu
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TESTIMONIALS.map(item => (
              <blockquote
                key={item.id}
                className="bg-white/8 border border-white/12 rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-[#E8A044] mb-2.5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#E8A044]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#FAF5EC]/90 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="pt-3 border-t border-white/10">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-[#E8A044]">{item.area} · {item.faithTag}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Blog Preview */}
      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
              GUIDES &amp; CHECKLISTS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
              From the {ShahAli} Journal
            </h2>
          </div>
          <Link
            to="/blog"
            className="text-xs sm:text-sm font-semibold text-[#E87722] hover:text-[#9C4221] inline-flex items-center gap-1 shrink-0"
          >
            <span>All Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BLOG_ARTICLES.map(post => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group bg-[#FFFDF8] rounded-2xl border border-[#E8E1D3] overflow-hidden hover:shadow-md transition-all flex flex-col"
            >
              <img
                src={post.coverImage}
                alt={post.coverAlt}
                width={600}
                height={315}
                loading="lazy"
                onError={handleImageError}
                className="w-full aspect-[1200/630] object-cover bg-[#F7F1E4] group-hover:scale-103 transition-transform duration-300"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[#9C4221] mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.category}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#12372A] group-hover:text-[#E87722] transition-colors mb-2">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#26352D]/80 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#12372A] mt-4">
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Newsletter */}
      <section className="py-10 max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#12372A] to-[#1D4E3D] rounded-3xl p-6 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E8A044] uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Festival Reminders &amp; Fresh Flower Alerts</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-2">
              Get Ramzan, Navratri &amp; Diwali Kit Alerts in Jammu
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF5EC]/80">
              Occasional festive checklists and early pre-order reminders for fresh garlands &amp; festival hampers. Zero spam.
            </p>
          </div>

          {newsletterSaved ? (
            <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-3 text-sm font-semibold text-[#FDE68A]">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Subscribed! We&rsquo;ll notify you before upcoming festivals.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5 min-w-0 sm:min-w-[380px]"
            >
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-[#26352D]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  aria-label="Email address for festival updates"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-xl bg-white text-sm text-[#12372A] placeholder-[#26352D]/50 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold cursor-pointer shrink-0 transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 12. Store Location & Map */}
      <ContactSection />

      {/* Quick View Sheet */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
};
