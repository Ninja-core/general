import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send, ExternalLink } from 'lucide-react';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';

export const ContactSection: React.FC = () => {
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalamu Alaikum / Namaste ${ShahAli}!\nMy Name: ${inquiryName}\nPhone: ${inquiryPhone}\nMessage: ${inquiryMessage}`;
    const url = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Namaste ${ShahAli}! I would like to place an order or inquire about Mandir & Dargah essentials in Jammu.`
  )}`;

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 bg-[#F4EDE0]/60 scroll-mt-24 border-t border-[#E8DEC9]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#9C4221] uppercase block mb-2">
            VISIT OR MESSAGE OUR SWANKHA STORE
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] tracking-tight mb-3">
            Serving Devotees Across Jammu &amp; Swankha
          </h2>
          <p className="text-sm sm:text-base text-[#26352D]/80">
            Visit us near Kabir Mandir in Swankha or send your list directly on WhatsApp for same-day Jammu delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Business Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#FFFDF8] rounded-2xl p-5 sm:p-6 border border-[#E8E1D3] shadow-xs">
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src={SHOP_CONFIG.logo}
                  alt={`${ShahAli} logo`}
                  width={48}
                  height={48}
                  loading="lazy"
                  onError={handleImageError}
                  className="w-12 h-12 rounded-full object-cover bg-white"
                />
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#12372A]">
                    {SHOP_CONFIG.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#9C4221] uppercase tracking-wider">
                    MANDIR &amp; DARGAH ESSENTIALS
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm text-[#26352D]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E87722] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#12372A]">Store Address</span>
                    <p className="text-[#26352D]/85">{SHOP_CONFIG.address}</p>
                    <p className="text-xs text-[#26352D]/65 mt-0.5">
                      Swankha, Jammu &amp; Kashmir · Landmark: {SHOP_CONFIG.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#6F9277] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#12372A]">Phone &amp; WhatsApp</span>
                    <a
                      href={`tel:${SHOP_CONFIG.phone}`}
                      className="text-[#12372A] hover:text-[#E87722] font-semibold block"
                    >
                      Phone: {SHOP_CONFIG.phone}
                    </a>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#15803D] hover:text-[#E87722] font-semibold block mt-0.5"
                    >
                      WhatsApp: {SHOP_CONFIG.whatsappDisplay}
                    </a>
                    <span className="text-xs text-[#26352D]/65 block mt-0.5">
                      Same-day Jammu order desk
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#12372A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block text-[#12372A]">Store Timings</span>
                    <p className="text-xs text-[#26352D]/85">
                      <strong>Mon – Sat:</strong> {SHOP_CONFIG.timings.weekdays}
                    </p>
                    <p className="text-xs text-[#26352D]/85 mt-0.5">
                      <strong>Sunday:</strong> {SHOP_CONFIG.timings.sunday}
                    </p>
                    <span className="inline-block mt-1.5 bg-[#6F9277]/15 text-[#12372A] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                      {SHOP_CONFIG.timings.statusNote}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F0EAE0]">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] bg-[#25D366] hover:bg-[#1EB954] text-white font-semibold px-5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Order Directly on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-[#FAF5EC] rounded-2xl p-5 border border-[#E8E1D3]">
              <h4 className="text-xs font-bold tracking-widest text-[#12372A] uppercase mb-1.5">
                Jammu Delivery Coverage
              </h4>
              <p className="text-xs text-[#26352D]/80 leading-relaxed">
                Free delivery above ₹{SHOP_CONFIG.delivery.freeThreshold} across{' '}
                {SHOP_CONFIG.delivery.areas.slice(0, 7).join(', ')} &amp; surrounding J&amp;K pin codes.
              </p>
            </div>
          </div>

          {/* Right Column: Store Map + WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFDF8] rounded-2xl overflow-hidden border border-[#E8E1D3] shadow-xs">
              <div className="p-4 sm:p-5 border-b border-[#F0EAE0] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E87722]" />
                  <span className="font-serif font-semibold text-[#12372A] text-base">
                    Store Location Map — Swankha, Jammu
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=Swankha+Near+Kabir+Mandir+Jammu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#9C4221] hover:underline flex items-center gap-1"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative bg-[#E8E2D5] aspect-[16/9] sm:aspect-[21/9] flex items-center justify-center p-6 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#12372A_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 max-w-sm bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-[#E3D8C4]">
                  <div className="w-10 h-10 rounded-full bg-[#12372A] text-[#FAF5EC] flex items-center justify-center mx-auto mb-2.5">
                    <MapPin className="w-5 h-5 text-[#E8A044]" />
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#12372A]">
                    {SHOP_CONFIG.name}
                  </h4>
                  <p className="text-xs text-[#26352D]/85 mt-1">{SHOP_CONFIG.address}</p>
                  <p className="text-[11px] text-[#15803D] font-semibold mt-1">
                    Swankha, Jammu &amp; Kashmir
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFFDF8] rounded-2xl p-5 sm:p-6 border border-[#E8E1D3] shadow-xs">
              <h3 className="font-serif text-xl font-semibold text-[#12372A] mb-1">
                Bulk Festival, Yatra or Ziyarat Inquiry?
              </h3>
              <p className="text-xs sm:text-sm text-[#26352D]/70 mb-4">
                Ask about custom pooja hampers, Urs chadar quantities, or pre-order fresh garlands on WhatsApp.
              </p>

              <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-semibold text-[#12372A] mb-1">
                      Your Name
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma / Tariq Khan"
                      value={inquiryName}
                      onChange={e => setInquiryName(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF5EC] border border-[#E3D8C4] rounded-xl px-3.5 text-sm text-[#12372A] focus:border-[#E87722] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#12372A] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={inquiryPhone}
                      onChange={e => setInquiryPhone(e.target.value)}
                      className="w-full min-h-[44px] bg-[#FAF5EC] border border-[#E3D8C4] rounded-xl px-3.5 text-sm text-[#12372A] focus:border-[#E87722] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-msg" className="block text-xs font-semibold text-[#12372A] mb-1">
                    Message / Requirement List
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={3}
                    required
                    placeholder="Need 10 Pooja Kits for Navratri or green velvet chadar + attar..."
                    value={inquiryMessage}
                    onChange={e => setInquiryMessage(e.target.value)}
                    className="w-full bg-[#FAF5EC] border border-[#E3D8C4] rounded-xl px-3.5 py-2.5 text-sm text-[#12372A] focus:border-[#E87722] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[46px] bg-[#12372A] hover:bg-[#1a4a39] text-[#FAF5EC] font-semibold px-6 rounded-xl text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
