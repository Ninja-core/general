import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SHOP_CONFIG, ShahAli } from '../config/shopConfig';

export const FloatingWhatsApp: React.FC = () => {
  const prefilledUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Namaste ${ShahAli}! I would like to place an order or ask about Mandir & Dargah essentials in Jammu.`
  )}`;

  return (
    <a
      href={prefilledUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order on WhatsApp with ${ShahAli}`}
      className="fixed bottom-16 md:bottom-6 right-4 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EB954] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-7 h-7 fill-white" />
    </a>
  );
};
