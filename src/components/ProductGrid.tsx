import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useCart } from './CartContext';
import { PRODUCTS } from '../data/products';
import dataJson from '../data/data.json';
import { Product } from '../types';
import { Search, Plus, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductGrid: React.FC = () => {
  const { lang, t } = useLanguage();
  const { setActiveProduct, addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterType, setFilterType] = useState<'all' | 'new' | 'best'>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: lang === 'fr' ? 'TOUT' : 'الكل' },
    ...dataJson.categories.map((cat) => ({
      id: cat.id,
      label: lang === 'fr' ? cat.frenchLabel : cat.arabicLabel,
    }))
  ];

  // Filtering logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // Category check
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    
    // Search query check (search both French and Arabic titles)
    const titleFr = product.title.fr.toLowerCase();
    const titleAr = product.title.ar.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch = titleFr.includes(query) || titleAr.includes(query);

    // Filter type (New Arrivals vs Best Sellers)
    const matchesType =
      filterType === 'all' ||
      (filterType === 'new' && product.isNewArrival) ||
      (filterType === 'best' && product.isBestSeller);

    return matchesCategory && matchesSearch && matchesType;
  });

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // Avoid triggering open modal
    addToCart({
      product,
      selectedSize: product.sizes[0], // pick first available size
      selectedColor: product.colors[0], // pick first available color
      quantity: 1
    });
  };

  return (
    <section id="products" className="py-16 sm:py-24 bg-neutral-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-neutral-950 uppercase tracking-widest">
            {t('allProducts')}
          </h2>
          <div className="h-[2px] w-12 bg-neutral-950 mx-auto mt-4 mb-3" />
          <p className="text-xs sm:text-sm text-neutral-400 font-medium uppercase tracking-widest">
            {lang === 'fr' ? 'La simplicité comme ultime sophistication' : 'البساطة هي قمة الأناقة والرقي'}
          </p>
        </div>

        {/* Toolbar: Search, Filters, Tabs */}
        <div className="space-y-6 mb-12">
          
          {/* Tabs & Search Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-neutral-200 pb-6">
            
            {/* Category Tabs */}
            <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 text-xs font-display font-bold uppercase tracking-widest rounded-none border transition-all flex-shrink-0 cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-neutral-950 text-white border-neutral-950 shadow-md'
                      : 'bg-white text-neutral-500 border-neutral-200 hover:text-neutral-950 hover:border-neutral-400'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Elegant Search Bar */}
            <div className="relative w-full md:max-w-xs">
              <input
                type="text"
                placeholder={lang === 'fr' ? 'Rechercher un modèle...' : 'ابحث عن موديل...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-neutral-200 text-xs px-4 py-3.5 pl-10 pr-4 focus:outline-none focus:border-neutral-950 transition-colors placeholder-neutral-400 font-medium rounded-none"
              />
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
            </div>

          </div>

        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8"
            >
              {filteredProducts.map((product) => {
                const title = lang === 'fr' ? product.title.fr : product.title.ar;
                const isHovered = hoveredCard === product.id;

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    onMouseEnter={() => setHoveredCard(product.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => setActiveProduct(product)}
                    className="group flex flex-col bg-white border border-neutral-100 hover:border-neutral-200 transition-all duration-300 p-4 shadow-sm hover:shadow-md cursor-pointer"
                  >
                    
                    {/* Portrait Image Stage (3:4 Ratio) */}
                    <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden mb-6">
                      
                      {/* Status Badges */}
                      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
                        {product.isNewArrival && (
                          <span className="bg-white text-neutral-950 border border-neutral-200 text-[9px] font-display font-bold uppercase tracking-widest px-2.5 py-1">
                            {t('newArrivals')}
                          </span>
                        )}
                        {product.isBestSeller && (
                          <span className="bg-neutral-950 text-white text-[9px] font-display font-bold uppercase tracking-widest px-2.5 py-1">
                            {t('bestSellers')}
                          </span>
                        )}
                      </div>

                      {/* Image swap / transitions */}
                      <div className="w-full h-full relative">
                        <img
                          src={product.images[0]}
                          alt={title}
                          className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
                            isHovered && product.images[1] ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                        {product.images[1] && (
                          <img
                            src={product.images[1]}
                            alt={title}
                            className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out ${
                              isHovered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                            }`}
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>

                      {/* Overlay CTA Triggers */}
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between">
                        <button
                          onClick={(e) => handleQuickAdd(e, product)}
                          className="px-4 py-2 bg-white text-neutral-950 font-display font-bold text-[10px] uppercase tracking-widest flex items-center space-x-1.5 hover:bg-neutral-100 shadow-lg cursor-pointer"
                        >
                          <Plus size={12} />
                          <span>{t('addToCart')}</span>
                        </button>
                        <div className="p-2 bg-white/20 hover:bg-white text-white hover:text-neutral-900 rounded-full backdrop-blur-sm transition-all shadow-md">
                          <Eye size={14} />
                        </div>
                      </div>

                    </div>

                    {/* Metadata */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        
                        {/* Categories and details */}
                        <div className="text-[10px] font-display font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                          {t(product.category as any)}
                        </div>

                        {/* Title */}
                        <h3 className="font-display font-bold text-sm tracking-wide text-neutral-900 uppercase line-clamp-1 group-hover:text-neutral-700 transition-colors">
                          {title}
                        </h3>

                        {/* Sizes list preview */}
                        <div className="flex items-center space-x-1.5 mt-2 overflow-x-auto scrollbar-none">
                          {product.sizes.map((size) => (
                            <span key={size} className="text-[9px] font-mono font-medium text-neutral-400 px-1 py-0.5 border border-neutral-100 bg-neutral-50">
                              {size}
                            </span>
                          ))}
                        </div>

                      </div>

                      {/* Pricing and Colors */}
                      <div className="flex items-center justify-between border-t border-neutral-100 mt-4 pt-3">
                        
                        {/* Price DZD */}
                        <div className="flex items-baseline space-x-2">
                          <span className="font-display font-black text-sm text-neutral-900">
                            {product.price.toLocaleString()} {t('dzd')}
                          </span>
                          {product.originalPrice && (
                            <span className="font-display text-xs text-neutral-400 line-through">
                              {product.originalPrice.toLocaleString()} {t('dzd')}
                            </span>
                          )}
                        </div>

                        {/* Color Dots */}
                        <div className="flex items-center space-x-1.5">
                          {product.colors.map((color) => (
                            <span
                              key={color.hex}
                              style={{ backgroundColor: color.hex }}
                              className={`w-2.5 h-2.5 rounded-full border border-neutral-300 ring-offset-1 group-hover:ring-1 group-hover:ring-neutral-200 transition-all`}
                              title={lang === 'fr' ? color.name.fr : color.name.ar}
                            />
                          ))}
                        </div>

                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white border border-neutral-100"
            >
              <p className="text-neutral-400 text-sm font-medium uppercase tracking-widest">
                {lang === 'fr' ? 'Aucun produit ne correspond à vos critères.' : 'لا توجد منتجات تطابق معايير البحث الخاصة بك.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
