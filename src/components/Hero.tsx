import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { ShahAli } from '../config/shopConfig';
import { handleImageError, webpImage } from '../config/images';

const SLIDES = [
  {
    id: 'mandir',
    eyebrow: 'MANDIR & VAISHNO DEVI YATRA ESSENTIALS',
    title: 'Pure Brass Diyas, Kapoor & Fresh Pooja Samagri',
    subtitle:
      'From morning-strung marigold garlands and Bhimseni camphor to complete Navratri & Diwali pooja kits — packed fresh in Swankha, Jammu.',
    ctaPrimary: { label: 'Shop Mandir Essentials', to: '/shop?category=Mandir%20Essentials' },
    ctaSecondary: { label: 'Browse Pooja Kits', to: '/shop?category=Pooja%20Kits' },
    desktopImage: webpImage('hero/hero-mandir-desktop.png'),
    mobileImage: webpImage('hero/hero-mandir-mobile.png'),
    alt: 'Brass diyas, marigold garlands, incense smoke, kumkum and camphor on a pooja thali in warm saffron glow',
    accentBg: 'from-[#FAF5EC] via-[#FFF6E8]/95 to-[#FDEBD2]/80',
  },
  {
    id: 'dargah',
    eyebrow: 'DARGAH SHARIF & ALCOHOL-FREE ATTARS',
    title: 'Velvet Zari Chadars, Wooden Tasbeeh & Kannauj Itr',
    subtitle:
      'Respectful emerald-green velvet chadars, crisp jali prayer caps, 99-bead tasbeehs, loban resin & pure Rose, Oud and Mogra attars.',
    ctaPrimary: { label: 'Shop Dargah Essentials', to: '/shop?category=Dargah%20Essentials' },
    ctaSecondary: { label: 'Explore Pure Attars', to: '/shop?category=Attar%20%26%20Itr' },
    desktopImage: webpImage('hero/hero-dargah-desktop.png'),
    mobileImage: webpImage('hero/hero-dargah-mobile'),
    alt: 'Green velvet chadar with gold zari border, rose petals, wooden tasbeeh, white prayer cap and crystal attar bottles',
    accentBg: 'from-[#FAF5EC] via-[#F2F7F3]/95 to-[#E5EFE7]/85',
  },
];

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide(prev => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SLIDES[activeSlide];

  return (
    <section
      aria-label={`${ShahAli} Featured Collections`}
      className="relative overflow-hidden bg-[#FAF5EC] border-b border-[#E8E1D3]"
    >
      <div className="max-w-[1440px] mx-auto relative">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 items-center bg-gradient-to-br ${slide.accentBg} transition-colors duration-500`}
        >
          {/* Copy Column */}
          <div className="lg:col-span-6 px-4 sm:px-8 lg:px-14 py-8 sm:py-12 lg:py-16 order-2 lg:order-1">
            <div className="inline-flex items-center gap-1.5 bg-white/90 border border-[#E8A044]/40 text-[#9C4221] text-[11px] font-bold tracking-[0.14em] uppercase px-3 py-1 rounded-full mb-4 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#E87722]" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#12372A] tracking-tight leading-[1.14] mb-4">
              {slide.title}
            </h1>

            <p className="text-sm sm:text-base text-[#26352D]/85 leading-relaxed max-w-xl mb-6">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={slide.ctaPrimary.to}
                className="min-h-[46px] px-6 rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition-colors"
              >
                <span>{slide.ctaPrimary.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={slide.ctaSecondary.to}
                className="min-h-[46px] px-5 rounded-xl bg-white hover:bg-[#FAF5EC] border border-[#12372A]/25 text-[#12372A] text-sm font-semibold inline-flex items-center transition-colors"
              >
                {slide.ctaSecondary.label}
              </Link>
            </div>
          </div>

          {/* Responsive Art-Directed Image Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative">
            <picture>
              <source media="(min-width: 768px)" srcSet={slide.desktopImage} />
              <img
                src={slide.mobileImage}
                alt={slide.alt}
                width={1920}
                height={700}
                loading="eager"
                fetchPriority="high"
                onError={handleImageError}
                className="w-full h-56 sm:h-72 lg:h-[400px] object-cover object-center"
              />
            </picture>
          </div>
        </div>

        {/* Carousel Prev/Next Controls */}
        <button
          type="button"
          onClick={() => setActiveSlide(prev => (prev - 1 + SLIDES.length) % SLIDES.length)}
          aria-label="Previous hero slide"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#E8E1D3] text-[#12372A] items-center justify-center shadow-md cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => setActiveSlide(prev => (prev + 1) % SLIDES.length)}
          aria-label="Next hero slide"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-[#E8E1D3] text-[#12372A] items-center justify-center shadow-md cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 py-2.5 bg-[#FFFDF8] border-t border-[#F0EAE0]">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}: ${s.id}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeSlide ? 'w-7 bg-[#E87722]' : 'w-2.5 bg-[#D8CEBD]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
