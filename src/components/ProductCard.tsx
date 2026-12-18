import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Eye, Star, ShoppingCart, Truck } from 'lucide-react';
import type { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const isWishlisted = isInWishlist(product.id);

  const handleAddCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      navigate(`/product/${product.slug}`);
    }
  };

  const badgeStyle =
    product.badge === 'New'
      ? 'bg-[#B45309] text-white'
      : product.badge === 'Combo'
      ? 'bg-[#3F2E1E] text-white'
      : 'bg-[#12372A] text-white';

  return (
    <article className="bg-[#FFFDF8] rounded-xl sm:rounded-2xl border border-[#E8E1D3] hover:border-[#D4C5AA] hover:shadow-[0_10px_28px_rgba(18,55,42,0.08)] transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Square Image Container on Soft Cream Background */}
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-square bg-[#F7F1E4] overflow-hidden block"
      >
        <img
          src={product.image}
          alt={product.alt}
          width={400}
          height={400}
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />

        {/* Subtle Tulsi Leaf Accent Bottom-Left (behind pill) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 36 36"
          className="absolute bottom-7 left-2 w-6 h-6 text-[#6F9277]/35 pointer-events-none"
          fill="currentColor"
        >
          <path d="M18 4 C24 10, 26 20, 18 30 C10 20, 12 10, 18 4 Z" />
        </svg>

        {/* Subtle Shop Watermark */}
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-1/2 translate-x-1/2 text-[10px] font-serif font-semibold tracking-[0.18em] text-[#12372A]/15 uppercase pointer-events-none select-none"
        >
          {ShahAli}
        </span>

        {/* Corner Tag Top-Left */}
        {product.badge && (
          <span
            className={`absolute top-2 left-2 text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs uppercase tracking-wide ${badgeStyle}`}
          >
            {product.badge === 'New' ? 'NEW' : product.badge}
          </span>
        )}

        {/* Top-Right Wishlist & Quick-View Icons */}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs border border-[#E8E1D3] flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
              isWishlisted ? 'text-[#DC2626]' : 'text-[#26352D]/75 hover:text-[#DC2626]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#DC2626]' : ''}`} />
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-xs border border-[#E8E1D3] text-[#26352D]/75 hover:text-[#12372A] flex items-center justify-center shadow-xs transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom-Left Green Rating Pill */}
        <div className="absolute bottom-2 left-2 bg-[#15803D] text-white text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 shadow-xs">
          <span>{product.rating.toFixed(1)}</span>
          <Star className="w-3 h-3 fill-white" aria-hidden="true" />
        </div>

        {/* Bottom-Right Red Discount Pill */}
        {product.discountPercent > 0 && (
          <div className="absolute bottom-2 right-2 bg-[#DC2626] text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs">
            -{product.discountPercent}%
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-2.5 sm:p-3.5 flex-1 flex flex-col justify-between gap-2">
        <div>
          <Link
            to={`/product/${product.slug}`}
            className="text-xs sm:text-sm font-semibold text-[#12372A] hover:text-[#9C4221] transition-colors line-clamp-2 min-h-[2.25rem] sm:min-h-[2.5rem] leading-snug block"
          >
            {product.name}
          </Link>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1 text-[11px] text-[#26352D]/75">
            <span className="inline-flex items-center gap-0.5 font-medium text-[#12372A]">
              <Star className="w-3 h-3 fill-[#E8A044] text-[#E8A044]" aria-hidden="true" />
              {product.rating.toFixed(1)}
              <span className="text-[#26352D]/60">({product.reviewCount})</span>
            </span>
            {product.codAvailable !== false && (
              <span className="inline-flex items-center gap-1 text-[#15803D] font-medium">
                <Truck className="w-3 h-3" aria-hidden="true" />
                <span>COD</span>
              </span>
            )}
          </div>

          <div className="flex items-baseline flex-wrap gap-1.5 mt-1.5">
            <span className="text-sm sm:text-base font-bold text-[#12372A]">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <>
                <span className="text-xs text-[#26352D]/50 line-through">
                  ₹{product.mrp}
                </span>
                <span className="text-[11px] font-semibold text-[#15803D]">
                  {product.discountPercent}% off
                </span>
              </>
            )}
          </div>
        </div>

        {/* Two Action Buttons: Add Cart (outline) + Buy Now (orange) */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-1">
          <button
            type="button"
            onClick={handleAddCart}
            className="min-h-[44px] px-2 rounded-lg border border-[#D8CEBD] bg-white hover:border-[#12372A] hover:bg-[#FAF5EC] text-[#12372A] text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Add Cart</span>
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="min-h-[44px] px-2 rounded-lg bg-[#E87722] hover:bg-[#D46514] text-white text-[11px] sm:text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
};
