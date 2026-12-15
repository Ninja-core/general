import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, Truck, RotateCcw, Lock } from 'lucide-react';
import { ContactSection } from '../components/ContactSection';
import { SeoHead } from '../components/SeoHead';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';

export const AboutPage: React.FC = () => (
  <main className="py-10 sm:py-14 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
    <SeoHead
      title={`About ${ShahAli} | Mandir & Dargah Essentials in Jammu`}
      description={`Learn about ${ShahAli} in Swankha, Jammu — serving Hindu and Muslim devotees with pure attar, dhoop, chadars, and pooja samagri.`}
    />

    <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-10 border border-[#E8E1D3] space-y-6">
      <div>
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
          OUR STORY · SWANKHA, JAMMU
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#12372A] mb-3">
          One Trusted Roof for Mandir &amp; Dargah Devotees
        </h1>
        <p className="text-sm sm:text-base text-[#26352D]/85 leading-relaxed">
          Located at {SHOP_CONFIG.address} in Swankha, Jammu, {ShahAli} brings together everyday worship and ziyarat essentials for every household across Jammu, Samba, Vijaypur, and pilgrims travelling the Vaishno Devi route.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        <div className="p-5 rounded-2xl bg-[#FAF5EC] border border-[#E8E1D3]">
          <HeartHandshake className="w-6 h-6 text-[#E87722] mb-2" />
          <h2 className="font-serif text-xl font-bold text-[#12372A] mb-1.5">
            Respectful &amp; Separate Packing
          </h2>
          <p className="text-xs sm:text-sm text-[#26352D]/80 leading-relaxed">
            Mandir samagri and Dargah offerings are stored on dedicated shelves and packed separately with clean hands so every family receives sacred items with dignity.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF5EC] border border-[#E8E1D3]">
          <ShieldCheck className="w-6 h-6 text-[#15803D] mb-2" />
          <h2 className="font-serif text-xl font-bold text-[#12372A] mb-1.5">
            Direct Sourcing &amp; Fair Rates
          </h2>
          <p className="text-xs sm:text-sm text-[#26352D]/80 leading-relaxed">
            From alcohol-free Kannauj attars and Moradabad brass diyas to emerald zari chadars and fresh Jammu marigold garlands, we verify purity before listing any SKU.
          </p>
        </div>
      </div>

      <div className="pt-2">
        <Link
          to="/shop"
          className="min-h-[46px] px-6 rounded-xl bg-[#E87722] text-white text-sm font-semibold inline-flex items-center"
        >
          Browse Full Catalogue
        </Link>
      </div>
    </div>
  </main>
);

export const ContactPage: React.FC = () => (
  <main className="pb-16">
    <SeoHead
      title={`Contact & Store Map | ${ShahAli} Swankha, Jammu`}
      description={`Visit ${ShahAli} at ${SHOP_CONFIG.address}, Swankha, Jammu or call ${SHOP_CONFIG.phone}.`}
    />
    <ContactSection />
  </main>
);

export const ShippingReturnsPage: React.FC = () => (
  <main className="py-10 sm:py-14 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
    <SeoHead title={`Shipping & Returns | ${ShahAli} Jammu`} />
    <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-10 border border-[#E8E1D3] space-y-6">
      <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A]">
        Shipping &amp; Returns Policy
      </h1>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-bold text-[#12372A] flex items-center gap-2">
          <Truck className="w-5 h-5 text-[#E87722]" />
          <span>Jammu &amp; J&amp;K Delivery</span>
        </h2>
        <p className="text-sm text-[#26352D]/85 leading-relaxed">
          Orders above ₹{SHOP_CONFIG.delivery.freeThreshold} qualify for <strong>FREE doorstep delivery</strong> across Swankha, Vijaypur, Bari Brahmana, and Jammu city. Orders below ₹{SHOP_CONFIG.delivery.freeThreshold} carry a nominal ₹{SHOP_CONFIG.delivery.deliveryFee} local delivery charge.
        </p>
        <p className="text-sm text-[#26352D]/85 leading-relaxed">
          Fresh marigold garlands and rose petals are delivered on morning pre-order slots only to guarantee peak freshness.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-bold text-[#12372A] flex items-center gap-2">
          <RotateCcw className="w-5 h-5 text-[#15803D]" />
          <span>Replacements &amp; Returns</span>
        </h2>
        <p className="text-sm text-[#26352D]/85 leading-relaxed">
          If an attar bottle, brass diya, or chadar arrives damaged in transit, please share a photo on WhatsApp ({SHOP_CONFIG.phone}) within 24 hours of delivery for a prompt free replacement or refund. Opened incense, camphor, and fresh flower garlands cannot be returned once accepted at delivery unless damaged on arrival.
        </p>
      </section>
    </div>
  </main>
);

export const PrivacyPage: React.FC = () => (
  <main className="py-10 sm:py-14 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
    <SeoHead title={`Privacy Policy | ${ShahAli} Jammu`} />
    <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-10 border border-[#E8E1D3] space-y-5">
      <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] flex items-center gap-2.5">
        <Lock className="w-7 h-7 text-[#12372A]" />
        <span>Privacy Policy</span>
      </h1>
      <p className="text-sm text-[#26352D]/85 leading-relaxed">
        {ShahAli} respects your privacy. Cart items, saved wishlist products, and recent order references are stored locally in your browser&rsquo;s <code>localStorage</code> so your basket stays intact between visits.
      </p>
      <p className="text-sm text-[#26352D]/85 leading-relaxed">
        Contact details (name, phone number, delivery address, and pincode) entered during checkout are used solely to dispatch your order and confirm delivery via phone or WhatsApp. We never sell or rent devotee contact details to third parties.
      </p>
    </div>
  </main>
);
