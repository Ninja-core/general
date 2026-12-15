import React, { useState } from 'react';
import { X, Truck } from 'lucide-react';
import { SHOP_CONFIG } from '../config/shopConfig';

const STORAGE_KEY = 'shahali_announcement_dismissed';

export const AnnouncementBar: React.FC = () => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage failure
    }
  };

  return (
    <div
      role="region"
      aria-label="Store announcement"
      className="bg-gradient-to-r from-[#9C4221] via-[#B45309] to-[#9C4221] text-white text-xs sm:text-[13px] font-medium relative z-50"
    >
      <div className="max-w-7xl mx-auto px-9 py-2 flex items-center justify-center gap-2 text-center">
        <Truck className="w-3.5 h-3.5 shrink-0 text-[#FDE68A] hidden sm:inline" aria-hidden="true" />
        <span>{SHOP_CONFIG.announcementBar}</span>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
