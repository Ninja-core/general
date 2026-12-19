import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  BookOpen,
  MapPin,
  ChevronRight,
  ChevronLeft,
  LayoutGrid,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { handleImageError } from '../config/images';

interface NavbarProps {
  onSearchChange?: (term: string) => void;
  searchTerm?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchChange, searchTerm = '' }) => {
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistIds } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchTerm);
  const [autocompleteOpen, setAutocompleteOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const categoryStripRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setAutocompleteOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentSearchParams = new URLSearchParams(location.search);
  const activeCategoryParam = currentSearchParams.get('category') || 'All';

  const autocompleteResults = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [localSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAutocompleteOpen(false);
    setMobileSearchOpen(false);
    if (onSearchChange) onSearchChange(localSearch);
    navigate(`/shop${localSearch.trim() ? `?search=${encodeURIComponent(localSearch.trim())}` : ''}`);
  };

  const handleSelectCategory = (catName: string, subCat?: string) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    if (catName === 'All') {
      navigate('/shop');
      return;
    }
    const params = new URLSearchParams();
    params.set('category', catName);
    if (subCat) params.set('sub', subCat);
    navigate(`/shop?${params.toString()}`);
  };

  const scrollCategoryStrip = (direction: 'left' | 'right') => {
    if (!categoryStripRef.current) return;
    categoryStripRef.current.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#E8E1D3] shadow-[0_2px_12px_rgba(18,55,42,0.05)]">
        {/* Main Header Bar */}
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          {/* Mobile Hamburger + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#12372A] hover:bg-[#F4EDE0] cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <img
                src={SHOP_CONFIG.logo}
                alt={`${ShahAli} logo`}
                width={40}
                height={40}
                loading="lazy"
                onError={handleImageError}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover shadow-xs transition-transform group-hover:scale-105 bg-white"
              />
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg sm:text-xl text-[#12372A] tracking-tight leading-none">
                  {ShahAli}
                </span>
                <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.14em] text-[#9C4221] uppercase mt-0.5">
                  {SHOP_CONFIG.tagline}
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Search Bar with Live Autocomplete */}
          <div ref={searchContainerRef} className="hidden md:block flex-1 max-w-2xl relative">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center w-full bg-white border border-[#D8CEBD] rounded-lg overflow-hidden focus-within:border-[#E87722] focus-within:ring-2 focus-within:ring-[#E87722]/20 transition-all shadow-2xs"
            >
              <input
                type="search"
                aria-label="Search religious essentials"
                placeholder="Search Attar, Dhoop, Chadar, Tasbeeh, Kapoor..."
                value={localSearch}
                onFocus={() => setAutocompleteOpen(true)}
                onChange={e => {
                  const val = e.target.value;
                  setLocalSearch(val);
                  setAutocompleteOpen(true);
                  if (onSearchChange) onSearchChange(val);
                }}
                className="w-full px-4 py-2.5 text-sm text-[#12372A] placeholder-[#26352D]/50 bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="bg-[#E87722] hover:bg-[#D46514] text-white px-5 py-2.5 min-h-[42px] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Search className="w-5 h-5" />
              </button>
            </form>

            {/* Live Autocomplete Dropdown */}
            {autocompleteOpen && localSearch.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#FFFDF8] border border-[#E8E1D3] rounded-xl shadow-xl z-50 overflow-hidden">
                {autocompleteResults.length > 0 ? (
                  <>
                    <div className="divide-y divide-[#F0EAE0]">
                      {autocompleteResults.map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setAutocompleteOpen(false);
                            navigate(`/product/${item.slug}`);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#FAF5EC] text-left transition-colors cursor-pointer"
                        >
                          <img
                            src={item.image}
                            alt={item.alt}
                            width={40}
                            height={40}
                            loading="lazy"
                            onError={handleImageError}
                            className="w-10 h-10 rounded-lg object-cover bg-[#F7F1E4] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#12372A] truncate">{item.name}</p>
                            <p className="text-xs text-[#26352D]/60">
                              {item.category} · {item.subCategory}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-sm font-bold text-[#12372A]">₹{item.price}</span>
                            {item.mrp > item.price && (
                              <span className="block text-[11px] text-[#26352D]/50 line-through">
                                ₹{item.mrp}
                              </span>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full py-2.5 px-4 bg-[#FAF5EC] text-xs font-semibold text-[#9C4221] hover:text-[#12372A] flex items-center justify-center gap-1 border-t border-[#E8E1D3] cursor-pointer"
                    >
                      <span>View all search results for &ldquo;{localSearch}&rdquo;</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="p-4 text-sm text-[#26352D]/70 text-center">
                    No matching products found for &ldquo;{localSearch}&rdquo;.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Icon+Label Actions */}
          <div className="flex items-center gap-1 sm:gap-3 lg:gap-5 shrink-0">
            {/* Mobile Search Toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen(prev => !prev)}
              aria-label="Toggle search"
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-[#12372A] hover:bg-[#F4EDE0] cursor-pointer"
            >
              {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <Link
              to="/blog"
              className="hidden md:flex flex-col items-center justify-center px-2 py-1 text-[#26352D] hover:text-[#E87722] transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[11px] font-medium mt-0.5">Blog</span>
            </Link>

            <Link
              to="/track-order"
              className="hidden md:flex flex-col items-center justify-center px-2 py-1 text-[#26352D] hover:text-[#E87722] transition-colors"
            >
              <MapPin className="w-5 h-5" />
              <span className="text-[11px] font-medium mt-0.5">Track Order</span>
            </Link>

            <Link
              to="/wishlist"
              className="hidden md:flex flex-col items-center justify-center px-2 py-1 text-[#26352D] hover:text-[#E87722] transition-colors relative"
            >
              <div className="relative">
                <Heart className="w-5 h-5" />
                {wishlistIds.length > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 bg-[#E87722] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistIds.length}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium mt-0.5">Wishlist</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open cart (${cartCount} items)`}
              className="min-w-[44px] min-h-[44px] flex flex-col items-center justify-center px-2 py-1 text-[#12372A] hover:text-[#E87722] transition-colors relative cursor-pointer"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 bg-[#E87722] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline text-[11px] font-medium mt-0.5">Cart</span>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Full-Width Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-3 pb-3 border-t border-[#F0EAE0] bg-[#FFFDF8]">
            <form
              onSubmit={handleSearchSubmit}
              className="mt-2.5 flex items-center w-full bg-white border border-[#D8CEBD] rounded-lg overflow-hidden"
            >
              <input
                type="search"
                autoFocus
                placeholder="Search Attar, Dhoop, Chadar, Tasbeeh..."
                value={localSearch}
                onChange={e => {
                  setLocalSearch(e.target.value);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
                className="w-full px-3.5 py-2.5 text-sm text-[#12372A] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="bg-[#E87722] text-white px-4 min-h-[44px] flex items-center justify-center cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
            {localSearch.trim().length > 0 && autocompleteResults.length > 0 && (
              <div className="mt-2 bg-white border border-[#E8E1D3] rounded-xl divide-y divide-[#F0EAE0] max-h-64 overflow-y-auto">
                {autocompleteResults.map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileSearchOpen(false);
                      navigate(`/product/${item.slug}`);
                    }}
                    className="w-full flex items-center gap-3 p-2.5 text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={36}
                      height={36}
                      loading="lazy"
                      onError={handleImageError}
                      className="w-9 h-9 rounded-md object-cover shrink-0 bg-[#F7F1E4]"
                    />
                    <span className="text-xs font-medium text-[#12372A] flex-1 truncate">
                      {item.name}
                    </span>
                    <span className="text-xs font-bold text-[#12372A]">₹{item.price}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Horizontally Scrollable Category Nav Strip + Leading "All" Mega-Menu */}
        <div className="border-t border-[#F0EAE0] bg-[#FAF5EC]/80 relative" ref={megaMenuRef}>
          <div className="max-w-[1440px] mx-auto px-2 sm:px-6 flex items-center gap-1">
            {/* Leading All Mega-Menu Trigger */}
            <button
              type="button"
              onClick={() => setMegaMenuOpen(prev => !prev)}
              aria-expanded={megaMenuOpen}
              className={`shrink-0 flex items-center gap-1.5 px-3 min-h-[44px] text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                megaMenuOpen || (location.pathname === '/shop' && activeCategoryParam === 'All')
                  ? 'text-[#9C4221] bg-[#E87722]/10'
                  : 'text-[#12372A] hover:bg-[#F0EAE0]'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              <span>All</span>
            </button>

            <span className="h-6 w-px bg-[#D8CEBD] shrink-0 hidden sm:inline-block" aria-hidden="true" />

            {/* Left Scroll Button (Desktop) */}
            <button
              type="button"
              onClick={() => scrollCategoryStrip('left')}
              aria-label="Scroll categories left"
              className="hidden lg:flex w-7 h-7 items-center justify-center rounded-full hover:bg-[#E8E1D3]/60 text-[#26352D]/70 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrollable Category Strip */}
            <div
              ref={categoryStripRef}
              className="flex-1 flex items-center gap-1.5 sm:gap-3 overflow-x-auto no-scrollbar py-1.5"
            >
              {CATEGORIES.map(cat => {
                const isActive =
                  location.pathname === '/shop' && activeCategoryParam === cat.name;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.name)}
                    className={`shrink-0 flex items-center gap-2 px-2.5 py-1 min-h-[40px] rounded-full border transition-all text-xs sm:text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-white border-[#12372A] text-[#12372A] font-semibold shadow-2xs ring-1 ring-[#12372A]/15'
                        : 'bg-transparent border-transparent hover:bg-white/80 hover:border-[#E8E1D3] text-[#26352D]'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.alt}
                      width={28}
                      height={28}
                      loading="lazy"
                      onError={handleImageError}
                      className="w-7 h-7 rounded-full object-cover bg-[#F7F1E4] border border-[#E8E1D3] shrink-0"
                    />
                    <span>{cat.shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Scroll Button (Desktop) */}
            <button
              type="button"
              onClick={() => scrollCategoryStrip('right')}
              aria-label="Scroll categories right"
              className="hidden lg:flex w-7 h-7 items-center justify-center rounded-full hover:bg-[#E8E1D3]/60 text-[#26352D]/70 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* All Categories Mega-Menu Panel */}
          {megaMenuOpen && (
            <div className="absolute left-0 right-0 top-full bg-[#FFFDF8] border-b border-[#E8E1D3] shadow-2xl z-50 max-h-[75vh] overflow-y-auto">
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F0EAE0]">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#12372A]">
                      Browse All {ShahAli} Categories
                    </h3>
                    <p className="text-xs text-[#26352D]/70">
                      Mandir, Dargah, Attar, Agarbatti, Fresh Flowers &amp; Festival Kits
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Link
                      to="/shop"
                      onClick={() => setMegaMenuOpen(false)}
                      className="text-xs font-semibold text-white bg-[#E87722] hover:bg-[#D46514] px-4 py-2 rounded-lg"
                    >
                      View All {PRODUCTS.length} Products
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMegaMenuOpen(false)}
                      aria-label="Close mega menu"
                      className="p-2 rounded-lg hover:bg-[#F4EDE0] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {CATEGORIES.map(cat => (
                    <div
                      key={cat.id}
                      className="p-3.5 rounded-xl border border-[#EFE7D8] bg-[#FAF5EC]/50 hover:border-[#E8A044] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(cat.name)}
                        className="flex items-center gap-3 w-full text-left mb-2 cursor-pointer group"
                      >
                        <img
                          src={cat.image}
                          alt={cat.alt}
                          width={40}
                          height={40}
                          loading="lazy"
                          onError={handleImageError}
                          className="w-10 h-10 rounded-full object-cover border border-[#E8E1D3]"
                        />
                        <div>
                          <span className="font-serif font-semibold text-sm text-[#12372A] group-hover:text-[#E87722] block">
                            {cat.name}
                          </span>
                          <span className="text-[11px] text-[#26352D]/60 line-clamp-1">
                            {cat.description}
                          </span>
                        </div>
                      </button>
                      <div className="flex flex-wrap gap-1.5 pl-13">
                        {cat.subCategories.map(sub => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => handleSelectCategory(cat.name, sub)}
                            className="text-[11px] bg-white border border-[#E8E1D3] hover:border-[#12372A] text-[#26352D] px-2.5 py-1 rounded-full cursor-pointer transition-colors"
                          >
                            {sub}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Hamburger Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#12372A]/60 backdrop-blur-xs"
          />
          <aside className="fixed top-0 left-0 bottom-0 w-[85%] max-w-xs bg-[#FAF5EC] z-10 flex flex-col shadow-2xl overflow-y-auto">
            <div className="p-4 border-b border-[#E8E1D3] flex items-center justify-between bg-[#FFFDF8]">
              <div className="flex items-center gap-2.5">
                <img src={SHOP_CONFIG.logo} alt={`${ShahAli} logo`} width={36} height={36} loading="lazy" onError={handleImageError} className="w-9 h-9 rounded-full object-cover bg-white" />
                <div>
                  <span className="font-serif font-bold text-lg text-[#12372A] block leading-none">
                    {ShahAli}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-[#9C4221] uppercase">
                    Swankha, Jammu
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-[#F4EDE0] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div>
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#26352D]/60 mb-2">
                  Shop by Tradition
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('Mandir Essentials')}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#E8A044]/50 text-xs font-semibold text-[#12372A] text-left cursor-pointer"
                  >
                    Mandir Essentials
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory('Dargah Essentials')}
                    className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFFDF8] border border-[#6F9277]/50 text-xs font-semibold text-[#12372A] text-left cursor-pointer"
                  >
                    Dargah Essentials
                  </button>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold tracking-wider uppercase text-[#26352D]/60 mb-2">
                  Categories
                </p>
                <div className="space-y-1">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.name)}
                      className="w-full flex items-center justify-between min-h-[44px] px-3 rounded-xl hover:bg-white text-sm font-medium text-[#12372A] cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <img
                          src={cat.image}
                          alt={cat.alt}
                          width={24}
                          height={24}
                          loading="lazy"
                          onError={handleImageError}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        {cat.name}
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#26352D]/40" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E8E1D3] pt-4 space-y-1">
                {[
                  { label: 'Track Order', to: '/track-order' },
                  { label: `Wishlist (${wishlistIds.length})`, to: '/wishlist' },
                  { label: 'Devotional Blog & Guides', to: '/blog' },
                  { label: `About ${ShahAli}`, to: '/about' },
                  { label: 'Contact & Store Map', to: '/contact' },
                  { label: 'Shipping & Returns', to: '/shipping-returns' },
                  { label: 'Privacy Policy', to: '/privacy' },
                ].map(item => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[44px] px-3 rounded-xl hover:bg-white text-sm font-medium text-[#26352D]"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#26352D]/40" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-[#E8E1D3] bg-[#FFFDF8] space-y-2">
              <a
                href={`tel:${SHOP_CONFIG.phone}`}
                className="flex items-center gap-2 text-xs font-semibold text-[#12372A] py-1"
              >
                <Phone className="w-4 h-4 text-[#E87722]" />
                <span>{SHOP_CONFIG.phone}</span>
              </a>
              <a
                href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Assalamu Alaikum / Namaste ${ShahAli}! I would like to inquire about religious essentials in Jammu.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] rounded-xl bg-[#25D366] text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Store Help</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
