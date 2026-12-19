import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Clock, ShieldCheck } from 'lucide-react';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';
import { CATEGORIES } from '../data/categories';
import { handleImageError } from '../config/images';

const CURRENT_YEAR = 2026;

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#12372A] text-[#FAF5EC] pt-14 pb-24 md:pb-10 border-t border-[#1a4a39]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={SHOP_CONFIG.logo}
                alt={`${ShahAli} logo`}
                width={44}
                height={44}
                loading="lazy"
                onError={handleImageError}
                className="w-11 h-11 rounded-full object-cover border border-white/15 bg-white"
              />
              <div>
                <span className="font-serif font-bold text-xl text-white tracking-tight leading-tight block">
                  {SHOP_CONFIG.name}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.18em] text-[#E8A044] uppercase">
                  {SHOP_CONFIG.locationTagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#FAF5EC]/80 leading-relaxed max-w-sm mb-5">
              Inclusive Mandir &amp; Dargah religious essentials in Jammu — pure alcohol-free Kannauj attars, natural dhoop &amp; agarbatti, chadars, tasbeeh, prayer caps, fresh garlands &amp; pooja kits.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-[#FAF5EC]/90 bg-white/5 border border-white/15 rounded-full px-3.5 py-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E8A044]" />
              <span>Pure Ingredients · Jammu Same-Day Delivery</span>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white mb-3.5">
              Categories
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF5EC]/75">
              {CATEGORIES.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-[#E8A044] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF5EC]/75">
              <li>
                <Link to="/track-order" className="hover:text-[#E8A044] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#E8A044] transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#E8A044] transition-colors">
                  Festival Blog
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E8A044] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E8A044] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#E8A044] transition-colors">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#E8A044] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Details Column */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white mb-3.5">
              Store Details
            </h3>
            <div className="space-y-3 text-sm text-[#FAF5EC]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8A044] shrink-0 mt-0.5" />
                <span>{SHOP_CONFIG.address}, Swankha, Jammu &amp; Kashmir</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6F9277] shrink-0" />
                <a href={`tel:${SHOP_CONFIG.phone}`} className="hover:text-white">
                  {SHOP_CONFIG.phone}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#E8A044] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">
                  Mon–Sat: {SHOP_CONFIG.timings.weekdays}
                  <br />
                  Sun: {SHOP_CONFIG.timings.sunday}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  WhatsApp Order Desk
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF5EC]/65">
          <p>
            © {CURRENT_YEAR} {SHOP_CONFIG.name}. All rights reserved.
          </p>
          <p>Mandir &amp; Dargah Religious Essentials · Swankha, Jammu (J&amp;K)</p>
        </div>
      </div>
    </footer>
  );
};
