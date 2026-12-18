import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowLeft,
  MessageCircle,
  Truck,
  ShieldCheck,
  CheckCircle2,
  Banknote,
  QrCode,
  MapPin,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { SeoHead } from '../components/SeoHead';
import type { CheckoutCustomerInfo } from '../types/cart';
import { handleImageError } from '../config/images';

export const Checkout: React.FC = () => {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartSavings,
    deliveryFee,
    orderTotal,
    generateWhatsAppOrderUrl,
    saveOrderRecord,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState<CheckoutCustomerInfo>({
    fullName: '',
    phone: '',
    address: '',
    pincode: '',
    landmark: '',
    notes: '',
    paymentMethod: 'cod',
  });

  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string>('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (
    e: React.FormEvent,
    overrideMethod?: CheckoutCustomerInfo['paymentMethod']
  ) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.address.trim() || !formData.pincode.trim()) {
      alert('Please fill in your name, phone number, delivery address, and pincode.');
      return;
    }

    const payload: CheckoutCustomerInfo = overrideMethod
      ? { ...formData, paymentMethod: overrideMethod }
      : formData;

    const record = saveOrderRecord(payload);
    const waUrl = generateWhatsAppOrderUrl(payload, record.orderId);
    setSubmittedOrderId(record.orderId);
    setLastWhatsAppUrl(waUrl);

    if (payload.paymentMethod === 'whatsapp') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    clearCart();
  };

  if (submittedOrderId) {
    return (
      <main className="py-12 sm:py-16 max-w-xl mx-auto px-4">
        <SeoHead title={`Order Confirmed | ${ShahAli}`} />
        <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-8 border border-[#E8E1D3] text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#15803D]/15 text-[#15803D] flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A] mb-2">
            Order Placed Successfully
          </h1>
          <p className="text-sm text-[#26352D]/80 mb-4">
            Thank you for ordering from {ShahAli}, Swankha (Jammu). Your order reference is:
          </p>
          <div className="inline-block bg-[#FAF5EC] border border-[#E8A044] px-5 py-2 rounded-xl font-bold text-lg text-[#9C4221] mb-6">
            {submittedOrderId}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to={`/track-order?id=${encodeURIComponent(submittedOrderId)}`}
              className="min-h-[46px] px-6 rounded-xl bg-[#12372A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" />
              <span>Track Order</span>
            </Link>
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-6 rounded-xl bg-[#25D366] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Send Details on WhatsApp</span>
            </a>
          </div>
        </div>
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="py-20 text-center max-w-md mx-auto px-4">
        <SeoHead title={`Checkout | ${ShahAli}`} />
        <div className="w-16 h-16 rounded-full bg-[#EFE7D8] text-[#12372A] flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8 opacity-60" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#12372A] mb-2">
          Your Cart is Empty
        </h1>
        <p className="text-sm text-[#26352D]/70 mb-6">
          Add attars, dhoop, chadars, or pooja kits before checking out.
        </p>
        <Link
          to="/shop"
          className="min-h-[46px] bg-[#E87722] text-white px-6 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse Catalogue</span>
        </Link>
      </main>
    );
  }

  return (
    <main className="py-8 sm:py-12 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6">
      <SeoHead title={`Checkout | ${ShahAli} Jammu`} />

      <div className="mb-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] hover:text-[#E87722] mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#12372A]">
          Checkout &amp; Jammu Delivery
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
        {/* Customer Form */}
        <form
          onSubmit={e => handleSubmitOrder(e)}
          className="lg:col-span-7 bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E8E1D3] space-y-5"
        >
          <h2 className="font-serif text-xl font-bold text-[#12372A]">
            Delivery Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-[#12372A] mb-1">
                Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                placeholder="e.g. Amit Verma / Zubair Malik"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-[#12372A] mb-1">
                Phone / WhatsApp Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+91 94191 XXXXX"
                value={formData.phone}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="address" className="block text-xs font-semibold text-[#12372A] mb-1">
                Full Street Address / Mohalla *
              </label>
              <input
                id="address"
                name="address"
                type="text"
                required
                placeholder="House no., Street, Locality in Jammu"
                value={formData.address}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="pincode" className="block text-xs font-semibold text-[#12372A] mb-1">
                Pincode *
              </label>
              <input
                id="pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                placeholder="180001"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="landmark" className="block text-xs font-semibold text-[#12372A] mb-1">
                Nearby Landmark (Optional)
              </label>
              <input
                id="landmark"
                name="landmark"
                type="text"
                placeholder="Near Mandir / Masjid / Chowk"
                value={formData.landmark}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="notes" className="block text-xs font-semibold text-[#12372A] mb-1">
                Delivery Note (Optional)
              </label>
              <input
                id="notes"
                name="notes"
                type="text"
                placeholder="Pre-order morning time, gift wrap, etc."
                value={formData.notes}
                onChange={handleChange}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
              />
            </div>
          </div>

          {/* Payment Options */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#12372A] mb-2.5">
              Payment Method
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'cod', label: 'Cash on Delivery', sub: 'Pay at doorstep', icon: Banknote },
                { id: 'upi', label: 'UPI Payment', sub: SHOP_CONFIG.upiId, icon: QrCode },
                { id: 'whatsapp', label: 'Order on WhatsApp', sub: 'Instant confirmation', icon: MessageCircle },
              ].map(opt => {
                const Icon = opt.icon;
                const active = formData.paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        paymentMethod: opt.id as CheckoutCustomerInfo['paymentMethod'],
                      }))
                    }
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#E87722] bg-[#FFF7ED] ring-1 ring-[#E87722]'
                        : 'border-[#D8CEBD] bg-[#FAF5EC]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#9C4221] mb-1.5" />
                    <span className="block text-xs font-bold text-[#12372A]">{opt.label}</span>
                    <span className="block text-[11px] text-[#26352D]/65 truncate">{opt.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[48px] rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Place Order (₹{orderTotal})</span>
            </button>
            <button
              type="button"
              onClick={e => handleSubmitOrder(e, 'whatsapp')}
              className="min-h-[48px] rounded-xl bg-[#25D366] hover:bg-[#1EB954] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5 bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-[#E8E1D3] space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#12372A]">
            Order Summary ({cartCount} items)
          </h2>

          <div className="divide-y divide-[#F0EAE0] max-h-72 overflow-y-auto pr-1">
            {cartItems.map(item => (
              <div
                key={`${item.product.id}-${item.selectedSize}`}
                className="py-3 flex items-center gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.alt}
                  width={56}
                  height={56}
                  loading="lazy"
                  onError={handleImageError}
                  className="w-14 h-14 rounded-xl object-cover bg-[#F7F1E4] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#12372A] truncate">
                    {item.product.name}
                  </p>
                  <p className="text-[11px] text-[#26352D]/65">
                    {item.selectedSize} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#12372A]">
                  ₹{item.unitPrice * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E8E1D3] space-y-1.5 text-sm">
            <div className="flex justify-between text-[#26352D]/80">
              <span>Subtotal</span>
              <span>₹{cartSubtotal}</span>
            </div>
            {cartSavings > 0 && (
              <div className="flex justify-between text-[#15803D] font-medium">
                <span>Total MRP Savings</span>
                <span>-₹{cartSavings}</span>
              </div>
            )}
            <div className="flex justify-between text-[#26352D]/80">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[#12372A] pt-2 border-t border-[#F0EAE0]">
              <span>Grand Total</span>
              <span>₹{orderTotal}</span>
            </div>
          </div>

          <div className="bg-[#FAF5EC] rounded-xl p-3.5 text-xs text-[#26352D]/80 space-y-1.5 border border-[#E8E1D3]">
            <p className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#E87722] shrink-0" />
              <span>Free delivery above ₹{SHOP_CONFIG.delivery.freeThreshold} across Jammu</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" />
              <span>Mandir &amp; Dargah items packed cleanly &amp; separately</span>
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
};
