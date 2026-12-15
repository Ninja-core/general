import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  PackageCheck,
  Truck,
  CheckCircle2,
  ClipboardList,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { SeoHead } from '../components/SeoHead';
import type { LocalOrderRecord, OrderStatusStep } from '../types/cart';

const STEPS: { key: OrderStatusStep; label: string; desc: string }[] = [
  { key: 'Placed', label: 'Order Placed', desc: 'Received at Swankha store desk' },
  { key: 'Packed', label: 'Packed Cleanly', desc: 'Mandir & Dargah items checked & sealed' },
  { key: 'Out for Delivery', label: 'Out for Delivery', desc: 'Rider on route across Jammu' },
  { key: 'Delivered', label: 'Delivered', desc: 'Handed over at your doorstep' },
];

export const TrackOrder: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { recentOrders } = useCart();

  const prefilledId = searchParams.get('id') || '';
  const prefilledOrder = prefilledId
    ? recentOrders.find(o => o.orderId.toLowerCase() === prefilledId.toLowerCase()) || null
    : null;

  const [orderIdInput, setOrderIdInput] = useState(prefilledId);
  const [phoneInput, setPhoneInput] = useState('');
  const [manualMatch, setManualMatch] = useState<LocalOrderRecord | null>(null);
  const [hasManualLookup, setHasManualLookup] = useState(false);
  const [searched, setSearched] = useState(Boolean(prefilledOrder));

  const matchedOrder = hasManualLookup ? manualMatch : prefilledOrder;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const idNorm = orderIdInput.trim().toLowerCase();
    const phoneNorm = phoneInput.replace(/\D/g, '').slice(-10);

    const found = recentOrders.find(order => {
      const orderPhone = order.phone.replace(/\D/g, '').slice(-10);
      const idMatch = idNorm ? order.orderId.toLowerCase() === idNorm : true;
      const phoneMatch = phoneNorm ? orderPhone === phoneNorm : true;
      return idMatch && phoneMatch && (idNorm !== '' || phoneNorm !== '');
    });

    setManualMatch(found || null);
    setHasManualLookup(true);
    setSearched(true);
  };

  const activeStepIndex = matchedOrder
    ? Math.max(
        0,
        STEPS.findIndex(s => s.key === matchedOrder.status)
      )
    : 0;

  return (
    <main className="py-8 sm:py-12 pb-20 max-w-4xl mx-auto px-4 sm:px-6 min-h-[75vh]">
      <SeoHead
        title={`Track Order | ${ShahAli} Jammu`}
        description={`Check live order dispatch status for ${ShahAli} Swankha, Jammu deliveries.`}
      />

      <div className="text-center max-w-xl mx-auto mb-8">
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
          LIVE ORDER STATUS
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] mb-2">
          Track Your {ShahAli} Order
        </h1>
        <p className="text-sm text-[#26352D]/75">
          Enter your Order ID (e.g. <code className="font-semibold text-[#12372A]">SA-104821</code>) and phone number used at checkout.
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleLookup}
        className="bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E8E1D3] shadow-xs mb-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="track-id" className="block text-xs font-semibold text-[#12372A] mb-1">
              Order ID
            </label>
            <input
              id="track-id"
              type="text"
              placeholder="e.g. SA-104821"
              value={orderIdInput}
              onChange={e => setOrderIdInput(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="track-phone" className="block text-xs font-semibold text-[#12372A] mb-1">
              Phone Number (Optional if Order ID entered)
            </label>
            <input
              id="track-phone"
              type="tel"
              placeholder="e.g. 9419188320"
              value={phoneInput}
              onChange={e => setPhoneInput(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#FAF5EC] border border-[#D8CEBD] text-sm focus:border-[#E87722] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="min-h-[46px] px-6 rounded-xl bg-[#E87722] hover:bg-[#D46514] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Check Order Status</span>
          </button>

          {recentOrders.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const sample = recentOrders[0];
                setOrderIdInput(sample.orderId);
                setPhoneInput(sample.phone);
                setManualMatch(sample);
                setHasManualLookup(true);
                setSearched(true);
              }}
              className="text-xs font-semibold text-[#9C4221] hover:underline cursor-pointer"
            >
              View Latest Order ({recentOrders[0].orderId})
            </button>
          )}
        </div>
      </form>

      {/* Result Timeline */}
      {searched && !matchedOrder && (
        <div className="bg-[#FFFDF8] rounded-2xl p-6 border border-[#E8E1D3] text-center">
          <p className="text-sm font-semibold text-[#12372A] mb-2">
            No matching order found on this device.
          </p>
          <p className="text-xs text-[#26352D]/75 mb-4">
            If you ordered via WhatsApp or another phone, message our Swankha desk with your name for an instant live update.
          </p>
          <a
            href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              `Assalamu Alaikum / Namaste ${ShahAli}! Please share status for Order ID: ${orderIdInput || 'N/A'}, Phone: ${phoneInput || 'N/A'}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-5 rounded-xl bg-[#25D366] text-white text-xs font-semibold inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      )}

      {matchedOrder && (
        <section className="bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#E8E1D3] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F0EAE0]">
            <div>
              <span className="text-xs text-[#26352D]/65 block">Order Reference</span>
              <h2 className="font-serif text-xl font-bold text-[#12372A]">
                {matchedOrder.orderId}
              </h2>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 bg-[#15803D]/15 text-[#15803D] text-xs font-bold px-3 py-1 rounded-full">
                <Truck className="w-3.5 h-3.5" />
                <span>{matchedOrder.status}</span>
              </span>
              <p className="text-xs text-[#26352D]/65 mt-1">
                Total: ₹{matchedOrder.total} · {matchedOrder.paymentMethod.toUpperCase()}
              </p>
            </div>
          </div>

          {/* 4-Step Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {STEPS.map((step, index) => {
              const completed = index <= activeStepIndex;
              const StepIcon =
                index === 0
                  ? ClipboardList
                  : index === 1
                  ? PackageCheck
                  : index === 2
                  ? Truck
                  : CheckCircle2;

              return (
                <div
                  key={step.key}
                  className={`p-4 rounded-2xl border ${
                    completed
                      ? 'bg-[#FAF5EC] border-[#15803D]/40'
                      : 'bg-white border-[#E8E1D3] opacity-60'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center mb-2.5 ${
                      completed
                        ? 'bg-[#15803D] text-white'
                        : 'bg-[#EFE7D8] text-[#26352D]/60'
                    }`}
                  >
                    <StepIcon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-bold text-[#12372A]">{step.label}</p>
                  <p className="text-[11px] text-[#26352D]/70 mt-0.5">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Delivery Destination & Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#F0EAE0]">
            <div className="text-xs space-y-1">
              <p className="font-bold text-[#12372A] flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-[#E87722]" />
                <span>Delivering To</span>
              </p>
              <p className="font-semibold text-[#12372A]">{matchedOrder.customerName}</p>
              <p className="text-[#26352D]/80">
                {matchedOrder.address} — {matchedOrder.pincode}
              </p>
              <p className="text-[#26352D]/70">Phone: {matchedOrder.phone}</p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#12372A]">Items ({matchedOrder.items.length})</p>
              {matchedOrder.items.map(item => (
                <div key={`${item.id}-${item.size}`} className="flex items-center justify-between text-xs">
                  <span className="text-[#26352D]/85 truncate pr-3">
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="font-semibold text-[#12372A]">
                    ₹{item.unitPrice * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};
