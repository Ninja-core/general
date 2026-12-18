import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  SlidersHorizontal,
  X,
  Search,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { SeoHead } from '../components/SeoHead';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';
import type { Product, FaithTradition } from '../types/product';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedSubCategory = searchParams.get('sub') || 'All';
  const urlSearch = searchParams.get('search') || '';
  const urlSort = searchParams.get('sort') || 'featured';
  const focusSearch = searchParams.get('focusSearch') === '1';

  const [selectedFaith, setSelectedFaith] = useState<'All' | FaithTradition>('All');
  const [localSearchOverride, setLocalSearchOverride] = useState<string | null>(null);
  const [sortByOverride, setSortByOverride] = useState<string | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [filterSheetOpen, setFilterSheetOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const searchQuery = localSearchOverride !== null ? localSearchOverride : urlSearch;
  const sortBy = sortByOverride !== null ? sortByOverride : urlSort;

  const setSearchQuery = (val: string) => setLocalSearchOverride(val);
  const setSortBy = (val: string) => setSortByOverride(val);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [focusSearch]);

  const activeCategoryMeta = useMemo(
    () => CATEGORIES.find(c => c.name === selectedCategory),
    [selectedCategory]
  );

  const subCategoryChips = useMemo(() => {
    if (activeCategoryMeta) return ['All', ...activeCategoryMeta.subCategories];
    return ['All', 'Rose', 'Oud', 'Agarbatti', 'Loban', 'Chadar', 'Tasbeeh', 'Kapoor', 'Diya', 'Pooja Kits'];
  }, [activeCategoryMeta]);

  const updateCategoryParam = (catName: string) => {
    const next = new URLSearchParams(searchParams);
    if (catName === 'All') next.delete('category');
    else next.set('category', catName);
    next.delete('sub');
    setLocalSearchOverride(null);
    setSearchParams(next);
  };

  const updateSubParam = (subName: string) => {
    const next = new URLSearchParams(searchParams);
    if (subName === 'All') next.delete('sub');
    else next.set('sub', subName);
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSelectedFaith('All');
    setLocalSearchOverride(null);
    setSortByOverride(null);
    setMaxPrice(1500);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const matches = PRODUCTS.filter(prod => {
      // Category matching (supports virtual curated collections too)
      if (selectedCategory !== 'All') {
        if (selectedCategory === 'Shop Special') {
          if (!prod.isSpecial && prod.badge !== 'Best Seller') return false;
        } else if (selectedCategory === 'Pooja Kits') {
          if (!prod.isPoojaKit) return false;
        } else if (selectedCategory === 'Festival Specials') {
          if (!prod.isFestivalSpecial) return false;
        } else if (selectedCategory === 'Gift Sets') {
          if (!prod.isGiftSet) return false;
        } else if (prod.category !== selectedCategory) {
          return false;
        }
      }

      // Sub-category matching
      if (selectedSubCategory !== 'All') {
        const subLower = selectedSubCategory.toLowerCase();
        const subMatch =
          prod.subCategory.toLowerCase() === subLower ||
          prod.tags.some(t => t.toLowerCase().includes(subLower)) ||
          (subLower === 'mandir picks' && prod.faith === 'Mandir') ||
          (subLower === 'dargah picks' && prod.faith === 'Dargah') ||
          (subLower === 'best sellers' && prod.badge === 'Best Seller') ||
          (subLower === 'ramzan & eid' && prod.tags.some(t => t === 'ramzan' || t === 'eid')) ||
          (subLower === 'urs & jumme ki raat' && prod.tags.some(t => t === 'urs' || t === 'jumme ki raat')) ||
          (subLower === 'navratri & vaishno devi' && prod.tags.some(t => t === 'navratri' || t === 'vaishno devi yatra')) ||
          (subLower === 'diwali & shivratri' && prod.tags.some(t => t === 'diwali' || t === 'shivratri')) ||
          (subLower === 'daily pooja' && prod.faith === 'Mandir' && prod.isPoojaKit) ||
          (subLower === 'ziyarat kits' && prod.faith === 'Dargah' && prod.isPoojaKit) ||
          (subLower === 'festival kits' && prod.isFestivalSpecial && prod.isPoojaKit) ||
          (subLower === 'attar boxes' && prod.category === 'Attar & Itr' && prod.isGiftSet) ||
          (subLower === 'pooja hampers' && prod.category === 'Mandir Essentials' && prod.isGiftSet) ||
          (subLower === 'ziyarat combos' && prod.category === 'Dargah Essentials' && prod.isGiftSet) ||
          subLower === 'all specials';

        if (!subMatch) return false;
      }

      // Faith filter
      if (selectedFaith !== 'All') {
        if (prod.faith !== selectedFaith && prod.faith !== 'Both') return false;
      }

      // Price filter
      if (prod.price > maxPrice) return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hit =
          prod.name.toLowerCase().includes(q) ||
          prod.category.toLowerCase().includes(q) ||
          prod.subCategory.toLowerCase().includes(q) ||
          prod.shortDescription.toLowerCase().includes(q) ||
          prod.tags.some(t => t.toLowerCase().includes(q));
        if (!hit) return false;
      }

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') return b.discountPercent - a.discountPercent;
      return 0;
    });
  }, [selectedCategory, selectedSubCategory, selectedFaith, maxPrice, searchQuery, sortBy]);

  const pageTitle =
    selectedCategory === 'All'
      ? `All Religious Essentials | ${ShahAli} Jammu`
      : `${selectedCategory} | ${ShahAli} Jammu`;

  const pageDescription =
    activeCategoryMeta?.description || SHOP_CONFIG.seo.defaultDescription;

  return (
    <main className="min-h-screen pb-16">
      <SeoHead title={pageTitle} description={pageDescription} />

      {/* Category Hero Header (BrajMart Style) */}
      <section className="bg-[#FFFDF8] border-b border-[#E8E1D3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 sm:py-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#26352D]/65 mb-4">
            <Link to="/" className="hover:text-[#12372A]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            {selectedCategory !== 'All' ? (
              <>
                <button
                  type="button"
                  onClick={() => updateCategoryParam('All')}
                  className="hover:text-[#12372A] cursor-pointer"
                >
                  Shop
                </button>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="font-semibold text-[#12372A]">{selectedCategory}</span>
              </>
            ) : (
              <span className="font-semibold text-[#12372A]">All Collections</span>
            )}
          </nav>

          {/* Icon + Category Title + Count */}
          <div className="flex items-start sm:items-center gap-4">
            <img
              src={activeCategoryMeta?.image || CATEGORIES[0].image}
              alt={activeCategoryMeta?.alt || 'Shop Special collection'}
              width={64}
              height={64}
              loading="lazy"
              onError={handleImageError}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-[#E8E1D3] bg-[#F7F1E4] shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] tracking-tight">
                {selectedCategory === 'All'
                  ? `${ShahAli} Complete Catalogue`
                  : `${selectedCategory} Collection`}
              </h1>
              <p className="text-xs sm:text-sm text-[#26352D]/80 mt-1 max-w-2xl">
                {pageDescription}
              </p>
              <span className="inline-block text-[11px] font-bold tracking-[0.14em] text-[#9C4221] uppercase mt-2">
                {filteredProducts.length} PRODUCTS AVAILABLE
              </span>
            </div>
          </div>

          {/* Sub-Category Horizontal Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-5 pb-1">
            {subCategoryChips.map(chip => {
              const active = selectedSubCategory === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => updateSubParam(chip)}
                  className={`shrink-0 min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#12372A] text-white border-[#12372A] font-semibold'
                      : 'bg-[#FAF5EC] text-[#12372A] border-[#E8E1D3] hover:border-[#E87722]'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Controls & Product Grid */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-6 pt-5">
        {/* Search + Filter + Sort Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-[#FFFDF8] p-3 sm:p-4 rounded-2xl border border-[#E8E1D3]">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#26352D]/50 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                ref={searchInputRef}
                type="search"
                aria-label="Filter visible products"
                placeholder="Filter by name, rose, oud, kapoor..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full min-h-[42px] pl-9 pr-3 rounded-xl bg-[#FAF5EC] border border-[#E8E1D3] text-sm text-[#12372A] focus:border-[#E87722] focus:outline-none"
              />
            </div>

            {/* Desktop Tradition Pills */}
            <div className="hidden lg:flex items-center gap-1.5 ml-2">
              {(['All', 'Mandir', 'Dargah'] as const).map(faith => (
                <button
                  key={faith}
                  type="button"
                  onClick={() => setSelectedFaith(faith)}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    selectedFaith === faith
                      ? 'bg-[#E87722] text-white border-[#E87722]'
                      : 'bg-white text-[#12372A] border-[#E8E1D3] hover:border-[#12372A]'
                  }`}
                >
                  {faith === 'All' ? 'All Traditions' : `${faith} Only`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile/Tablet Bottom-Sheet Filter Trigger */}
            <button
              type="button"
              onClick={() => setFilterSheetOpen(true)}
              className="lg:hidden min-h-[42px] px-3.5 rounded-xl border border-[#D8CEBD] bg-white text-xs font-semibold text-[#12372A] flex items-center gap-1.5 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#E87722]" />
              <span>Filters</span>
            </button>

            <label className="sr-only" htmlFor="sort-select">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="min-h-[42px] px-3 rounded-xl border border-[#D8CEBD] bg-white text-xs sm:text-sm font-medium text-[#12372A] focus:border-[#E87722] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Product Grid: 5 desktop, 4 laptop, 3 tablet, 2 mobile */}
        {filteredProducts.length === 0 ? (
          <div className="bg-[#FFFDF8] rounded-2xl border border-[#E8E1D3] py-16 px-4 text-center">
            <Sparkles className="w-10 h-10 text-[#E8A044] mx-auto mb-3" />
            <h2 className="font-serif text-xl font-bold text-[#12372A] mb-1">
              No matching essentials found
            </h2>
            <p className="text-sm text-[#26352D]/70 mb-5">
              Try clearing your filters or search for attar, chadar, agarbatti, or kapoor.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="min-h-[44px] px-6 rounded-xl bg-[#E87722] text-white text-sm font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={p => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Mobile Bottom Sheet Filters */}
      {filterSheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter products">
          <div
            onClick={() => setFilterSheetOpen(false)}
            className="fixed inset-0 bg-[#12372A]/60 backdrop-blur-xs"
          />
          <div className="fixed inset-x-0 bottom-0 bg-[#FAF5EC] rounded-t-3xl border-t border-[#E8E1D3] p-5 z-10 max-h-[85vh] overflow-y-auto shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8E1D3] pb-3">
              <h2 className="font-serif text-lg font-bold text-[#12372A]">Filter Catalogue</h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                aria-label="Close filters"
                className="min-w-[44px] min-h-[44px] rounded-full hover:bg-[#EFE7D8] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#26352D]/70 block mb-2">
                Tradition
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['All', 'Mandir', 'Dargah'] as const).map(faith => (
                  <button
                    key={faith}
                    type="button"
                    onClick={() => setSelectedFaith(faith)}
                    className={`min-h-[44px] rounded-xl text-xs font-semibold border cursor-pointer ${
                      selectedFaith === faith
                        ? 'bg-[#12372A] text-white border-[#12372A]'
                        : 'bg-white text-[#12372A] border-[#D8CEBD]'
                    }`}
                  >
                    {faith}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-bold text-[#12372A] mb-2">
                <span>Max Price</span>
                <span>Up to ₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={50}
                max={1500}
                step={50}
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#E87722]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  setFilterSheetOpen(false);
                }}
                className="min-h-[46px] rounded-xl border border-[#D8CEBD] bg-white text-sm font-semibold text-[#12372A] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                className="min-h-[46px] rounded-xl bg-[#E87722] text-white text-sm font-semibold cursor-pointer"
              >
                Show {filteredProducts.length} Items
              </button>
            </div>
          </div>
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
};
