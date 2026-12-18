import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Truck,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../config/shopConfig';
import { handleImageError } from '../config/images';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartSavings,
    deliveryFee,
    orderTotal,
  } = useCart();

  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeThreshold = SHOP_CONFIG.delivery.freeThreshold;
  const remaining = Math.max(0, freeThreshold - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / freeThreshold) * 100);

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping Cart">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-[#12372A]/60 backdrop-blur-xs"
      />

      {/* Slide-up Sheet on Mobile, Right Drawer on Desktop */}
      <aside className="fixed inset-x-0 bottom-0 max-h-[88vh] md:max-h-full md:inset-y-0 md:left-auto md:right-0 md:w-full md:max-w-md bg-[#FAF5EC] rounded-t-3xl md:rounded-none shadow-2xl flex flex-col border-t md:border-t-0 md:border-l border-[#E3D8C4] z-10">
        {/* Mobile Drag Handle */}
        <div className="md:hidden flex justify-center pt-2.5 pb-1">
          <span className="w-10 h-1 rounded-full bg-[#D8CEBD]" />
        </div>

        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#E8E1D3] flex items-center justify-between bg-[#FFFDF8] md:rounded-none rounded-t-3xl">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#12372A] text-[#FAF5EC] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-[#12372A]">Your Cart</h2>
              <p className="text-xs text-[#26352D]/65">
                {cartItems.reduce((s, i) => s + i.quantity, 0)} items · {SHOP_CONFIG.name}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="min-w-[44px] min-h-[44px] rounded-full hover:bg-[#F4EDE0] flex items-center justify-center text-[#12372A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cartItems.length > 0 && (
          <div className="px-5 py-2.5 bg-[#FFFDF8] border-b border-[#F0EAE0]">
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              {remaining > 0 ? (
                <span className="flex items-center gap-1.5 text-[#12372A]">
                  <Truck className="w-3.5 h-3.5 text-[#E87722]" />
                  Add <strong className="text-[#9C4221]">₹{remaining}</strong> more for free Jammu delivery
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-[#15803D] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Unlocked FREE Jammu Delivery!
                </span>
              )}
              <span className="text-[11px] font-semibold text-[#26352D]/60">₹{freeThreshold}</span>
            </div>
            <div className="w-full h-1.5 bg-[#EFE7D8] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#E87722] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {cartItems.length === 0 ? (
            <div className="py-14 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#EFE7D8] text-[#12372A]/60 flex items-center justify-center mb-3">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#12372A] mb-1">
                Your cart is empty
              </h3>
              <p className="text-xs text-[#26352D]/70 max-w-xs mb-5">
                Explore pure Kannauj attars, dhoop, agarbatti, dargah chadars, and pooja kits.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('/shop');
                }}
                className="min-h-[44px] bg-[#E87722] hover:bg-[#D46514] text-white px-6 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Browse Catalogue
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="bg-[#FFFDF8] p-3 rounded-2xl border border-[#E8E1D3] flex gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.alt}
                  width={72}
                  height={72}
                  loading="lazy"
                  onError={handleImageError}
                  className="w-18 h-18 rounded-xl object-cover bg-[#F7F1E4] shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-[#12372A] line-clamp-2">
                        {item.product.name}
                      </h4>
                      <span className="text-[11px] text-[#26352D]/65 block mt-0.5">
                        Pack: {item.selectedSize}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                      aria-label={`Remove ${item.product.name}`}
                      className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#26352D]/50 hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-[#D8CEBD] rounded-lg bg-[#FAF5EC]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1, item.selectedSize)
                        }
                        aria-label="Decrease quantity"
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#12372A] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#12372A]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1, item.selectedSize)
                        }
                        aria-label="Increase quantity"
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#12372A] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-bold text-[#12372A]">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                      {item.unitMrp > item.unitPrice && (
                        <span className="block text-[11px] text-[#26352D]/50 line-through">
                          ₹{item.unitMrp * item.quantity}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-[#E8E1D3] bg-[#FFFDF8] space-y-3">
            <div className="space-y-1 text-xs sm:text-sm">
              <div className="flex justify-between text-[#26352D]/80">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {cartSavings > 0 && (
                <div className="flex justify-between text-[#15803D] font-medium">
                  <span>MRP Savings</span>
                  <span>-₹{cartSavings}</span>
                </div>
              )}
              <div className="flex justify-between text-[#26352D]/80">
                <span>Jammu Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#12372A] pt-2 border-t border-[#F0EAE0]">
                <span>Total</span>
                <span>₹{orderTotal}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full min-h-[48px] bg-[#E87722] hover:bg-[#D46514] text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
