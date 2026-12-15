import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutGrid, Search, ShoppingCart, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';

export const MobileNavigation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, setIsCartOpen } = useCart();

  const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Namaste ${ShahAli}! I would like to order Mandir/Dargah essentials in Jammu.`
  )}`;

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-t border-[#E8E1D3] px-2 py-1 shadow-[0_-4px_20px_rgba(18,55,42,0.08)]"
    >
      <div className="grid grid-cols-5 items-center">
        <button
          type="button"
          onClick={() => {
            navigate('/');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            location.pathname === '/' ? 'text-[#E87722] font-bold' : 'text-[#26352D]/75'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Home</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/shop')}
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            location.pathname === '/shop' ? 'text-[#E87722] font-bold' : 'text-[#26352D]/75'
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px]">Categories</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/shop?focusSearch=1')}
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[#26352D]/75 cursor-pointer"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px]">Search</span>
        </button>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Cart (${cartCount} items)`}
          className="relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[#12372A] cursor-pointer"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-[#E87722] text-white font-bold text-[9px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold">Cart</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[#15803D] font-semibold"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px]">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
};
