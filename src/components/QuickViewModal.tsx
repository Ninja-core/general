import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Star,
  Heart,
  Plus,
  Minus,
  ShoppingCart,
  MessageCircle,
  Truck,
  ExternalLink,
} from 'lucide-react';
import type { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedSizeState, setSelectedSizeState] = useState<{ id: string; size: string }>({
    id: product?.id || '',
    size: product?.sizes[0] || 'Standard',
  });

  if (!product) return null;

  const selectedSize =
    selectedSizeState.id === product.id
      ? selectedSizeState.size
      : product.sizes[0] || 'Standard';

  const setSelectedSize = (size: string) => {
    setSelectedSizeState({ id: product.id, size });
  };

  const isWishlisted = isInWishlist(product.id);
  const activeVariant = product.variants?.find(v => v.label === selectedSize);
  const displayPrice = activeVariant ? activeVariant.price : product.price;
  const displayMrp = activeVariant ? activeVariant.mrp : product.mrp;
  const displayDiscount =
    displayMrp > displayPrice
      ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100)
      : 0;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    onClose();
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize);
    onClose();
    navigate('/checkout');
  };

  const whatsappProductUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Namaste ${ShahAli}! I want to order: ${product.name} (${selectedSize}) × ${quantity} Qty (₹${displayPrice * quantity}). Please confirm delivery in Jammu.`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center md:p-6" role="dialog" aria-modal="true" aria-label={product.name}>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#12372A]/60 backdrop-blur-xs"
      />

      {/* Full-Screen Sheet on Mobile, Centered Modal on Tablet/Desktop */}
      <div className="relative z-10 w-full h-full md:h-auto md:max-h-[90vh] md:max-w-3xl bg-[#FFFDF8] md:rounded-3xl shadow-2xl overflow-y-auto flex flex-col md:grid md:grid-cols-2 border border-[#E8E1D3]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="fixed md:absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] rounded-full bg-white/95 border border-[#E8E1D3] text-[#12372A] flex items-center justify-center shadow-sm cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <div className="relative bg-[#F7F1E4] aspect-square md:aspect-auto md:h-full shrink-0 flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.alt}
            width={500}
            height={500}
            loading="lazy"
            onError={handleImageError}
            className="w-full h-full object-contain rounded-2xl"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-[#12372A] text-white text-xs font-bold px-2.5 py-1 rounded-md">
              {product.badge}
            </span>
          )}
          {displayDiscount > 0 && (
            <span className="absolute bottom-4 right-4 bg-[#DC2626] text-white text-xs font-bold px-2.5 py-1 rounded-md">
              -{displayDiscount}%
            </span>
          )}
        </div>

        {/* Right Details */}
        <div className="p-5 sm:p-7 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#9C4221] font-semibold uppercase tracking-wider mb-1">
              <span>{product.category}</span>
              <span>·</span>
              <span>{product.subCategory}</span>
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#12372A] leading-snug mb-2">
              {product.name}
            </h2>

            <div className="flex items-center gap-3 text-xs mb-3">
              <span className="inline-flex items-center gap-1 bg-[#15803D] text-white font-bold px-2 py-0.5 rounded-md">
                {product.rating.toFixed(1)} <Star className="w-3 h-3 fill-white" />
              </span>
              <span className="text-[#26352D]/70">{product.reviewCount} devotee reviews</span>
              <span className="inline-flex items-center gap-1 text-[#15803D] font-medium">
                <Truck className="w-3.5 h-3.5" /> COD
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 mb-3">
              <span className="text-2xl font-bold text-[#12372A]">₹{displayPrice}</span>
              {displayMrp > displayPrice && (
                <>
                  <span className="text-sm text-[#26352D]/50 line-through">₹{displayMrp}</span>
                  <span className="text-xs font-bold text-[#15803D]">{displayDiscount}% off</span>
                </>
              )}
            </div>

            <p className="text-sm text-[#26352D]/80 leading-relaxed mb-4">
              {product.description}
            </p>

            {/* Variant / Size Selector */}
            {product.sizes.length > 0 && (
              <div className="mb-4">
                <span className="block text-xs font-semibold text-[#12372A] mb-2">
                  Select Pack / Size:
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#12372A] text-white border-[#12372A]'
                          : 'bg-white text-[#12372A] border-[#D8CEBD] hover:border-[#12372A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Wishlist */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-[#D8CEBD] rounded-xl bg-[#FAF5EC]">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-[#12372A]">{quantity}</span>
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
                className={`min-h-[44px] px-4 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                  isWishlisted
                    ? 'border-[#DC2626] text-[#DC2626] bg-red-50'
                    : 'border-[#D8CEBD] text-[#12372A] hover:border-[#12372A]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#DC2626]' : ''}`} />
                <span>{isWishlisted ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-2 border-t border-[#F0EAE0]">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleAddToCart}
                className="min-h-[48px] rounded-xl border-2 border-[#12372A] text-[#12372A] hover:bg-[#FAF5EC] text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add Cart</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="min-h-[48px] rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold flex items-center justify-center cursor-pointer"
              >
                Buy Now
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={whatsappProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] rounded-xl bg-[#25D366] hover:bg-[#1EB954] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquire</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(`/product/${product.slug}`);
                }}
                className="min-h-[44px] rounded-xl bg-[#FAF5EC] hover:bg-[#EFE7D8] text-[#12372A] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Full Details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
