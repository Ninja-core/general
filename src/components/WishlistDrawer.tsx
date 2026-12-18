import React from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { handleImageError } from '../config/images';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlistProducts,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    clearWishlist,
  } = useWishlist();
  const { addToCart, setIsCartOpen } = useCart();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div
        onClick={() => setIsWishlistOpen(false)}
        className="fixed inset-0 bg-[#12372A]/60 backdrop-blur-xs"
      />
      <aside className="fixed inset-x-0 bottom-0 max-h-[85vh] md:max-h-full md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-md bg-[#FAF5EC] rounded-t-3xl md:rounded-none shadow-2xl flex flex-col border-t md:border-l border-[#E3D8C4] z-10">
        <div className="px-5 py-4 border-b border-[#E8E1D3] flex items-center justify-between bg-[#FFFDF8] rounded-t-3xl md:rounded-none">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#DC2626] fill-[#DC2626]" />
            <h2 className="font-serif text-lg font-bold text-[#12372A]">
              Saved Wishlist ({wishlistProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
            className="min-w-[44px] min-h-[44px] rounded-full hover:bg-[#F4EDE0] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="py-12 text-center">
              <Heart className="w-10 h-10 text-[#12372A]/30 mx-auto mb-3" />
              <p className="text-sm font-semibold text-[#12372A] mb-1">No saved items yet</p>
              <p className="text-xs text-[#26352D]/65">
                Tap the heart icon on any attar, chadar, or pooja item to save it here.
              </p>
            </div>
          ) : (
            wishlistProducts.map(prod => (
              <div
                key={prod.id}
                className="bg-[#FFFDF8] p-3 rounded-2xl border border-[#E8E1D3] flex items-center gap-3"
              >
                <Link
                  to={`/product/${prod.slug}`}
                  onClick={() => setIsWishlistOpen(false)}
                  className="shrink-0"
                >
                  <img
                    src={prod.image}
                    alt={prod.alt}
                    width={64}
                    height={64}
                    loading="lazy"
                    onError={handleImageError}
                    className="w-16 h-16 rounded-xl object-cover bg-[#F7F1E4]"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${prod.slug}`}
                    onClick={() => setIsWishlistOpen(false)}
                    className="text-xs font-semibold text-[#12372A] line-clamp-2 hover:text-[#E87722]"
                  >
                    {prod.name}
                  </Link>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-bold text-[#12372A]">₹{prod.price}</span>
                    {prod.mrp > prod.price && (
                      <span className="text-xs text-[#26352D]/50 line-through">₹{prod.mrp}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(prod, 1);
                      setIsWishlistOpen(false);
                      setIsCartOpen(true);
                    }}
                    aria-label={`Add ${prod.name} to cart`}
                    className="min-w-[40px] min-h-[40px] rounded-xl bg-[#E87722] text-white flex items-center justify-center cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(prod)}
                    aria-label={`Remove ${prod.name}`}
                    className="min-w-[40px] min-h-[40px] rounded-xl border border-[#E8E1D3] text-[#26352D]/60 hover:text-[#DC2626] flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {wishlistProducts.length > 0 && (
          <div className="p-4 border-t border-[#E8E1D3] bg-[#FFFDF8] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={clearWishlist}
              className="text-xs font-semibold text-[#26352D]/70 hover:text-[#DC2626] cursor-pointer"
            >
              Clear Wishlist
            </button>
            <Link
              to="/wishlist"
              onClick={() => setIsWishlistOpen(false)}
              className="min-h-[44px] px-5 rounded-xl bg-[#12372A] text-white text-xs font-semibold flex items-center"
            >
              Open Full Wishlist Page
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
};
