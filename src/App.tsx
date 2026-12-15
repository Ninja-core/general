import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { MobileNavigation } from './components/MobileNavigation';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Home } from './pages/Home';

const Shop = lazy(() => import('./pages/Shop').then(m => ({ default: m.Shop })));
const ProductDetails = lazy(() =>
  import('./pages/ProductDetails').then(m => ({ default: m.ProductDetails }))
);
const Checkout = lazy(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })));
const Wishlist = lazy(() => import('./pages/Wishlist').then(m => ({ default: m.Wishlist })));
const TrackOrder = lazy(() =>
  import('./pages/TrackOrder').then(m => ({ default: m.TrackOrder }))
);
const Blog = lazy(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const AboutPage = lazy(() => import('./pages/InfoPages').then(m => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/InfoPages').then(m => ({ default: m.ContactPage }))
);
const ShippingReturnsPage = lazy(() =>
  import('./pages/InfoPages').then(m => ({ default: m.ShippingReturnsPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/InfoPages').then(m => ({ default: m.PrivacyPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#12372A]/70">
    Loading...
  </div>
);

const AppContent: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EC] text-[#26352D]">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Blog />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </div>

      <CartDrawer />
      <WishlistDrawer />
      <MobileNavigation />
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
