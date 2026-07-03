import React from 'react';
import { LanguageProvider } from './components/LanguageContext';
import { CartProvider } from './components/CartContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { FeaturesBanner } from './components/FeaturesBanner';
import { Testimonials } from './components/Testimonials';
import { TrustMetrics } from './components/TrustMetrics';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <div className="min-h-screen bg-[#fafafa] selection:bg-neutral-900 selection:text-white antialiased text-neutral-900">
          
          {/* Static promotional banner on top of navbar */}
          <div className="bg-neutral-950 text-white py-2 px-4 text-center text-[9px] sm:text-[10px] font-display font-bold uppercase tracking-widest border-b border-neutral-800 flex items-center justify-center space-x-2">
            <span>🚀 LIVRAISON EXPRESS SUR 58 WILAYAS</span>
            <span className="opacity-40">•</span>
            <span>PAIEMENT À LA LIVRAISON (COD)</span>
            <span className="opacity-40 hidden sm:inline">•</span>
            <span className="hidden sm:inline">SUPPORT CLIENT: 0556253102</span>
          </div>

          {/* Navigation */}
          <Navbar />

          {/* Main Layout Elements */}
          <main>
            <Hero />
            <ProductGrid />
            <FeaturesBanner />
            <Testimonials />
            <TrustMetrics />
          </main>

          {/* Footer */}
          <Footer />

          {/* Side Drawer & Popups (Absolute Overlays) */}
          <ProductDetailModal />
          <CartDrawer />
          <OrderSuccessModal />

        </div>
      </CartProvider>
    </LanguageProvider>
  );
}
