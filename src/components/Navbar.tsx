import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useCart } from './CartContext';
import { ShoppingBag, Menu, X, Instagram, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: t('home'), href: '#home' },
    { name: t('products'), href: '#products' },
    { name: t('testimonials'), href: '#testimonials' }
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo and Brand */}
            <a href="#home" className="flex items-center space-x-2 select-none group">
              {/* Custom SVG Logo matching attached design */}
              <div className="relative w-11 h-11 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full transform transition-transform duration-500 group-hover:rotate-180">
                  {/* Outer circle border */}
                  <circle cx="50" cy="50" r="47" fill="none" stroke="#111111" strokeWidth="2"/>
                  {/* Top Black half */}
                  <path d="M 8,50 A 42,42 0 0,1 92,50 Z" fill="#111111" />
                  {/* Bottom White half */}
                  <path d="M 8,50 A 42,42 0 0,0 92,50 Z" fill="#ffffff" stroke="#111111" strokeWidth="1" />
                  {/* Text Top - Black */}
                  <text x="50" y="34" fill="#ffffff" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.5" textAnchor="middle">Black</text>
                  {/* Text Bottom - White */}
                  <text x="50" y="74" fill="#111111" fontSize="13" fontWeight="900" fontFamily="system-ui, sans-serif" letterSpacing="0.5" textAnchor="middle">White</text>
                  {/* Center Ampersand Badge */}
                  <circle cx="50" cy="50" r="10" fill="#111111" stroke="#ffffff" strokeWidth="1"/>
                  <text x="50" y="54" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="system-ui, sans-serif" textAnchor="middle">&</text>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black tracking-widest text-sm sm:text-base text-neutral-900 leading-none">
                  {t('brandName')}
                </span>
              </div>
            </a>

            {/* Desktop Navigation Link */}
            <nav className="hidden md:flex space-x-8 lg:space-x-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display text-xs uppercase tracking-widest text-neutral-600 hover:text-neutral-950 font-medium transition-colors relative py-2 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-neutral-950 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Actions: Lang, Socials, Cart, Mobile Menu button */}
            <div className="flex items-center space-x-4 lg:space-x-6">
              
              {/* Instagram link */}
              <a
                href="https://www.instagram.com/blackandwhite_blida/"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex text-neutral-400 hover:text-neutral-950 p-2 transition-colors"
                title="Instagram blackandwhite_blida"
              >
                <Instagram size={18} />
              </a>

              {/* Phone call */}
              <a
                href="tel:0556253102"
                className="hidden lg:inline-flex items-center space-x-2 text-xs font-display uppercase tracking-widest text-neutral-600 hover:text-neutral-950"
              >
                <Phone size={14} />
                <span>0556253102</span>
              </a>

              {/* Language Selector */}
              <div className="flex border border-neutral-200 rounded-full overflow-hidden p-0.5 bg-neutral-50">
                <button
                  onClick={() => setLang('fr')}
                  className={`text-[10px] font-bold tracking-wider px-2 py-1 rounded-full transition-all ${
                    lang === 'fr'
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  FR
                </button>
                <button
                  onClick={() => setLang('ar')}
                  className={`text-[11px] font-bold px-2 py-1 rounded-full transition-all ${
                    lang === 'ar'
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  عربي
                </button>
              </div>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full transition-colors flex items-center justify-center cursor-pointer shadow-md"
                aria-label="View Cart"
              >
                <ShoppingBag size={18} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-white border border-neutral-900 text-neutral-900 text-[9px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-sm"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile Burger Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-neutral-600 hover:text-neutral-950 md:hidden transition-colors"
                aria-label="Open Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Slideout */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: lang === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed top-0 bottom-0 ${
                lang === 'ar' ? 'right-0' : 'left-0'
              } w-[80vw] max-w-[320px] bg-white shadow-2xl z-50 flex flex-col justify-between p-6 md:hidden`}
            >
              <div>
                {/* Logo and close button */}
                <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
                  <div className="flex items-center space-x-2">
                    <span className="font-display font-black tracking-widest text-base text-neutral-900">
                      {t('brandName')}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 text-neutral-400 hover:text-neutral-950"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col space-y-6 mt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="font-display text-sm uppercase tracking-widest font-semibold text-neutral-700 hover:text-neutral-950 transition-colors py-1"
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Bottom Details */}
              <div className="border-t border-neutral-100 pt-6 space-y-4">
                <a
                  href="https://www.instagram.com/blackandwhite_blida/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-3 text-neutral-600 hover:text-neutral-950 font-display text-xs uppercase tracking-wider"
                >
                  <Instagram size={16} />
                  <span>@blackandwhite_blida</span>
                </a>
                <a
                  href="tel:0556253102"
                  className="flex items-center space-x-3 text-neutral-600 hover:text-neutral-950 font-display text-xs uppercase tracking-wider"
                >
                  <Phone size={16} />
                  <span>0556253102</span>
                </a>
                <div className="text-[10px] text-neutral-400 font-display tracking-widest">
                  {t('location')}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
