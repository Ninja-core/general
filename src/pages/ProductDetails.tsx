import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Star,
  Heart,
  Plus,
  Minus,
  ShoppingCart,
  Truck,
  ShieldCheck,
  MessageCircle,
  ArrowLeft,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { PRODUCTS, getProductBySlugOrId } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { SeoHead } from '../components/SeoHead';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';
import type { Product, ProductReview } from '../types/product';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const product = id ? getProductBySlugOrId(id) : undefined;

  const [quantity, setQuantity] = useState(1);
  const [selectedSizeState, setSelectedSizeState] = useState<{ id: string; size: string }>({
    id: product?.id || '',
    size: product?.sizes[0] || 'Standard',
  });
  const [pincode, setPincode] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [customReviews, setCustomReviews] = useState<ProductReview[]>([]);
  const [reviewName, setReviewName] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  const selectedSize =
    product && selectedSizeState.id === product.id
      ? selectedSizeState.size
      : product?.sizes[0] || 'Standard';

  const setSelectedSize = (size: string) => {
    if (product) setSelectedSizeState({ id: product.id, size });
  };

  const baseReviews: ProductReview[] = useMemo(() => {
    if (!product) return [];
    return [
      {
        id: 'seed-1',
        author: 'Rakesh Jamwal',
        location: 'Swankha, Jammu',
        rating: 5,
        date: '2026-11-12',
        comment: `Authentic ${product.subCategory} quality and clean packaging. Same-day delivery reached before evening prayers.`,
      },
      {
        id: 'seed-2',
        author: 'Farhan Mir',
        location: 'Gandhi Nagar, Jammu',
        rating: 5,
        date: '2026-10-28',
        comment: 'Fair pricing compared to local markets and genuine ingredients.',
      },
    ];
  }, [product]);

  if (!product) {
    return (
      <main className="py-24 text-center max-w-lg mx-auto px-4">
        <h1 className="font-serif text-3xl font-bold text-[#12372A] mb-3">
          Product Not Found
        </h1>
        <p className="text-sm text-[#26352D]/75 mb-6">
          This item could not be found in our {ShahAli} catalogue.
        </p>
        <Link
          to="/shop"
          className="min-h-[46px] bg-[#12372A] text-[#FAF5EC] px-6 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalogue</span>
        </Link>
      </main>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const activeVariant = product.variants?.find(v => v.label === selectedSize);
  const displayPrice = activeVariant ? activeVariant.price : product.price;
  const displayMrp = activeVariant ? activeVariant.mrp : product.mrp;
  const displayDiscount =
    displayMrp > displayPrice
      ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
      : 0;

  const relatedProducts = PRODUCTS.filter(
    p => p.id !== product.id && (p.category === product.category || p.faith === product.faith)
  ).slice(0, 5);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeStatus('Please enter a valid 6-digit Jammu / J&K pincode.');
      return;
    }
    if (
      SHOP_CONFIG.delivery.jammuPincodes.includes(cleaned) ||
      cleaned.startsWith('180') ||
      cleaned.startsWith('181') ||
      cleaned.startsWith('184')
    ) {
      setPincodeStatus(
        `Available for same-day / next-morning delivery to ${cleaned}. Free above ₹${SHOP_CONFIG.delivery.freeThreshold}.`
      );
    } else if (cleaned.startsWith('18') || cleaned.startsWith('19')) {
      setPincodeStatus(
        `J&K Courier delivery available to ${cleaned} in 2–4 days via DTDC / India Post.`
      );
    } else {
      setPincodeStatus(
        `Standard India Post / courier dispatch to ${cleaned} in 4–6 business days.`
      );
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;
    setCustomReviews(prev => [
      {
        id: `user-${Date.now()}`,
        author: reviewName.trim(),
        location: 'Jammu Devotee',
        rating: 5,
        date: new Date().toISOString().slice(0, 10),
        comment: reviewComment.trim(),
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewComment('');
  };

  const whatsappDirectUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Namaste ${ShahAli}! I would like to enquire/order: ${product.name} (${selectedSize}) × ${quantity} Qty (₹${displayPrice * quantity}).`
  )}`;

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.image,
    description: product.description,
    brand: { '@type': 'Brand', name: ShahAli },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: displayPrice,
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <main className="pb-16">
      <SeoHead
        title={`${product.name} | ${ShahAli} Jammu`}
        description={product.shortDescription}
        jsonLd={productJsonLd}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 sm:pt-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#26352D]/65 mb-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link to="/" className="hover:text-[#12372A]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-[#12372A]">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold text-[#12372A] truncate">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 bg-[#FFFDF8] rounded-3xl p-4 sm:p-8 border border-[#E8E1D3]">
          {/* Gallery Column */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative aspect-square rounded-2xl bg-[#F7F1E4] border border-[#E8E1D3] overflow-hidden">
              <img
                src={product.image}
                alt={product.alt}
                width={800}
                height={800}
                loading="lazy"
                onError={handleImageError}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#12372A] text-white text-xs font-bold px-3 py-1 rounded-md">
                  {product.badge}
                </span>
              )}
              {displayDiscount > 0 && (
                <span className="absolute bottom-3 right-3 bg-[#DC2626] text-white text-xs font-bold px-3 py-1 rounded-md">
                  -{displayDiscount}%
                </span>
              )}
            </div>
          </div>

          {/* Info & Actions Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#9C4221] uppercase tracking-wider mb-2">
                <span>{product.category}</span>
                <span>·</span>
                <span>{product.subCategory}</span>
                <span>·</span>
                <span className="bg-[#FAF5EC] border border-[#E8E1D3] px-2 py-0.5 rounded-full text-[#12372A]">
                  {product.faith === 'Both' ? 'Mandir & Dargah' : `${product.faith} Essential`}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A] leading-snug mb-3">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1 bg-[#15803D] text-white text-xs font-bold px-2.5 py-1 rounded-md">
                  {product.rating.toFixed(1)} <Star className="w-3.5 h-3.5 fill-white" />
                </span>
                <span className="text-xs sm:text-sm text-[#26352D]/75">
                  {product.reviewCount + customReviews.length} verified devotee ratings
                </span>
                <span className="text-xs font-semibold text-[#15803D]">
                  In Stock ({product.stock} units)
                </span>
              </div>

              <div className="flex items-baseline gap-3 pb-4 border-b border-[#F0EAE0] mb-4">
                <span className="text-3xl font-bold text-[#12372A]">₹{displayPrice}</span>
                {displayMrp > displayPrice && (
                  <>
                    <span className="text-base text-[#26352D]/50 line-through">₹{displayMrp}</span>
                    <span className="text-sm font-bold text-[#15803D]">Save {displayDiscount}%</span>
                  </>
                )}
                <span className="text-xs text-[#26352D]/60">(Incl. of all taxes)</span>
              </div>

              <p className="text-sm sm:text-base text-[#26352D]/85 leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Variants */}
              {product.sizes.length > 0 && (
                <div className="mb-5">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#12372A] mb-2">
                    Pack Size / Option
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                          selectedSize === size
                            ? 'bg-[#12372A] text-white border-[#12372A]'
                            : 'bg-[#FAF5EC] text-[#12372A] border-[#D8CEBD] hover:border-[#12372A]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="flex items-center border border-[#D8CEBD] rounded-xl bg-[#FAF5EC]">
                  <button
                    type="button"
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#12372A]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(q => q + 1)}
                    aria-label="Increase quantity"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                    isWishlisted
                      ? 'border-[#DC2626] text-[#DC2626] bg-red-50'
                      : 'border-[#D8CEBD] text-[#12372A] bg-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#DC2626]' : ''}`} />
                  <span>{isWishlisted ? 'Wishlisted' : 'Save'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, quantity, selectedSize);
                    setIsCartOpen(true);
                  }}
                  className="min-h-[48px] rounded-xl border-2 border-[#12372A] text-[#12372A] hover:bg-[#FAF5EC] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, quantity, selectedSize);
                    navigate('/checkout');
                  }}
                  className="min-h-[48px] rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold flex items-center justify-center cursor-pointer"
                >
                  Buy Now
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1EB954] text-white text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquire</span>
                </a>
              </div>

              {/* Pincode Delivery Checker */}
              <div className="bg-[#FAF5EC] rounded-2xl p-4 border border-[#E8E1D3]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#12372A] mb-2">
                  <MapPin className="w-4 h-4 text-[#E87722]" />
                  <span>Check Jammu &amp; J&amp;K Pincode Delivery</span>
                </div>
                <form onSubmit={handlePincodeCheck} className="flex gap-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6-digit pincode (e.g. 180001)"
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-white border border-[#D8CEBD] text-sm text-[#12372A] focus:border-[#E87722] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 rounded-xl bg-[#12372A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Check
                  </button>
                </form>
                {pincodeStatus && (
                  <p className="text-xs font-medium text-[#15803D] mt-2 flex items-start gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{pincodeStatus}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#F0EAE0] text-xs text-[#26352D]/80">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#E87722] shrink-0" />
                <span>Free delivery above ₹{SHOP_CONFIG.delivery.freeThreshold} in Jammu</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" />
                <span>Pure &amp; Respectfully Packed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[#FFFDF8] rounded-2xl p-5 sm:p-6 border border-[#E8E1D3]">
            <h2 className="font-serif text-xl font-bold text-[#12372A] mb-4">
              Devotee Reviews ({baseReviews.length + customReviews.length})
            </h2>
            <div className="space-y-4">
              {[...customReviews, ...baseReviews].map(rev => (
                <div key={rev.id} className="pb-4 border-b border-[#F0EAE0] last:border-b-0 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-[#12372A]">
                      {rev.author} <span className="text-xs font-normal text-[#26352D]/60">· {rev.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#15803D]">
                      {rev.rating} <Star className="w-3 h-3 fill-[#15803D]" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#26352D]/85">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF8] rounded-2xl p-5 sm:p-6 border border-[#E8E1D3]">
            <h3 className="font-serif text-lg font-bold text-[#12372A] mb-3">
              Share Your Experience
            </h3>
            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={reviewName}
                onChange={e => setReviewName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#E8E1D3] text-sm focus:border-[#E87722] focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Write a brief review of purity, fragrance or packing..."
                value={reviewComment}
                onChange={e => setReviewComment(e.target.value)}
                className="w-full p-3.5 rounded-xl bg-[#FAF5EC] border border-[#E8E1D3] text-sm focus:border-[#E87722] focus:outline-none resize-none"
              />
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-[#12372A] text-white text-xs font-semibold cursor-pointer"
              >
                Post Review
              </button>
            </form>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-[#12372A] mb-5">
              Related Essentials
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {relatedProducts.map(item => (
                <ProductCard
                  key={item.id}
                  product={item}
                  onQuickView={p => setQuickViewProduct(p)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
};
