import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { SeoHead } from '../components/SeoHead';
import { ShahAli } from '../config/shopConfig';
import type { Product } from '../types/product';

export const Wishlist: React.FC = () => {
  const { wishlistProducts, clearWishlist } = useWishlist();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <main className="py-8 sm:py-12 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 min-h-[70vh]">
      <SeoHead title={`Wishlist | ${ShahAli} Jammu`} />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E8E1D3]">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
            Saved Wishlist ({wishlistProducts.length})
          </h1>
          <p className="text-xs sm:text-sm text-[#26352D]/75 mt-1">
            Your saved Mandir, Dargah, and Attar favourites at {ShahAli}.
          </p>
        </div>

        {wishlistProducts.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="min-h-[42px] px-4 rounded-xl border border-[#D8CEBD] text-xs font-semibold text-[#12372A] hover:border-[#DC2626] hover:text-[#DC2626] cursor-pointer"
          >
            Clear All Saved
          </button>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="bg-[#FFFDF8] rounded-3xl border border-[#E8E1D3] py-16 px-4 text-center max-w-lg mx-auto">
          <Heart className="w-10 h-10 text-[#E87722]/60 mx-auto mb-3" />
          <h2 className="font-serif text-xl font-bold text-[#12372A] mb-2">
            Your wishlist is empty
          </h2>
          <p className="text-sm text-[#26352D]/70 mb-6">
            Tap the heart icon on any item to bookmark it for your next pooja, ziyarat, or festival order.
          </p>
          <Link
            to="/shop"
            className="min-h-[46px] px-6 rounded-xl bg-[#E87722] text-white text-sm font-semibold inline-flex items-center gap-2"
          >
            <span>Explore Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {wishlistProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={p => setQuickViewProduct(p)}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </main>
  );
};
