import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useCart } from './CartContext';
import dataJson from '../data/data.json';
import { X, Plus, Minus, ChevronDown, Star, ShieldCheck, Truck, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const { activeProduct, setActiveProduct, addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorIdx, setSelectedColorIdx] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  if (!activeProduct) return null;

  // Set default size once on load
  if (!selectedSize && activeProduct.sizes.length > 0) {
    setSelectedSize(activeProduct.sizes[0]);
  }

  const title = lang === 'fr' ? activeProduct.title.fr : activeProduct.title.ar;
  const description = lang === 'fr' ? activeProduct.description.fr : activeProduct.description.ar;
  const selectedColor = activeProduct.colors[selectedColorIdx];

  const matchedCat = dataJson.categories.find(c => c.id === activeProduct.category);
  const categoryLabel = matchedCat ? (lang === 'fr' ? matchedCat.frenchLabel : matchedCat.arabicLabel) : activeProduct.category;

  const handleClose = () => {
    setActiveProduct(null);
    setSelectedSize('');
    setSelectedColorIdx(0);
    setQuantity(1);
    setActiveAccordion(null);
    setActiveImageIdx(0);
  };

  const handleAddToCart = () => {
    addToCart({
      product: activeProduct,
      selectedSize,
      selectedColor,
      quantity,
    });
    handleClose();
  };

  const toggleAccordion = (key: string) => {
    setActiveAccordion(activeAccordion === key ? null : key);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] flex items-center justify-center p-4 overflow-y-auto"
      >
        {/* Click backdrop to close */}
        <div className="absolute inset-0" onClick={handleClose} />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-5xl rounded-none shadow-2xl z-10 overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[95vh] md:max-h-[85vh]"
        >
          {/* Close button top right */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-50 p-2 bg-white/80 hover:bg-neutral-900 hover:text-white rounded-full shadow-md transition-all cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          {/* Left Block: Image Gallery (md:col-span-6) */}
          <div className="md:col-span-6 bg-neutral-50 p-4 md:p-6 flex flex-col justify-between overflow-y-auto max-h-[55vh] md:max-h-full">
            
            {/* Breadcrumbs (Desktop) */}
            <div className="hidden md:flex items-center space-x-1.5 text-[10px] font-display font-bold uppercase tracking-wider text-neutral-400 mb-4">
              <span className="hover:text-neutral-900 cursor-pointer" onClick={handleClose}>{t('home')}</span>
              <span>/</span>
              <span className="hover:text-neutral-900 cursor-pointer" onClick={handleClose}>{t('products')}</span>
              <span>/</span>
              <span className="text-neutral-950 font-black">{t(activeProduct.category as any)}</span>
            </div>

            {/* Main Stage Image */}
            <div className="relative aspect-[3/4] w-full max-w-[280px] md:max-w-full mx-auto bg-white border border-neutral-100 shadow-sm overflow-hidden mb-3">
              <img
                src={activeProduct.images[activeImageIdx] || activeProduct.images[0]}
                alt={title}
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Thumbnails Row */}
            {activeProduct.images.length > 1 && (
              <div className="flex items-center justify-center md:justify-start space-x-2 mt-1">
                {activeProduct.images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImageIdx(i)}
                    className={`relative w-12 h-16 md:w-16 md:h-20 border-2 overflow-hidden bg-white transition-all cursor-pointer ${
                      activeImageIdx === i ? 'border-neutral-950 scale-102 shadow-sm' : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Right Block: Content & Controls (md:col-span-6) */}
          <div className="md:col-span-6 p-6 md:p-8 overflow-y-auto max-h-[40vh] md:max-h-full flex flex-col justify-between border-t md:border-t-0 md:border-l border-neutral-100">
            <div>
              
              {/* Category */}
              <div className="text-[10px] font-display font-semibold uppercase tracking-widest text-neutral-400 mb-2">
                <span>{categoryLabel}</span>
              </div>

              {/* Title */}
              <h1 className="font-display font-black text-xl sm:text-2xl text-neutral-950 uppercase tracking-widest leading-snug mb-3">
                {title}
              </h1>

              {/* Rating Star Preview */}
              <div className="flex items-center space-x-1.5 mb-5 pb-4 border-b border-neutral-100">
                <div className="flex text-neutral-950">
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                  <Star size={13} fill="currentColor" />
                </div>
                <span className="text-[10px] text-neutral-500 font-bold font-mono">4.9 (24 avis)</span>
              </div>

              {/* Price Tag */}
              <div className="flex items-baseline space-x-3 mb-6">
                <span className="font-display font-black text-2xl text-neutral-950">
                  {activeProduct.price.toLocaleString()} {t('dzd')}
                </span>
                {activeProduct.originalPrice && (
                  <span className="font-display text-base text-neutral-400 line-through">
                    {activeProduct.originalPrice.toLocaleString()} {t('dzd')}
                  </span>
                )}
                {activeProduct.originalPrice && (
                  <span className="text-[9px] font-display font-black uppercase tracking-widest bg-red-100 text-red-700 px-2 py-0.5">
                    SALE -{Math.round(((activeProduct.originalPrice - activeProduct.price) / activeProduct.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Colors selection */}
              <div className="mb-6">
                <span className="text-[10px] font-display font-bold uppercase tracking-widest text-neutral-400 block mb-2.5">
                  {t('color')} : <span className="text-neutral-950">{lang === 'fr' ? selectedColor.name.fr : selectedColor.name.ar}</span>
                </span>
                <div className="flex items-center space-x-3">
                  {activeProduct.colors.map((color, idx) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColorIdx(idx)}
                      style={{ backgroundColor: color.hex }}
                      className={`w-7 h-7 rounded-full border border-neutral-300 ring-2 ring-offset-2 transition-all cursor-pointer ${
                        selectedColorIdx === idx ? 'ring-neutral-900 scale-110 shadow-md' : 'ring-transparent hover:ring-neutral-200'
                      }`}
                      title={lang === 'fr' ? color.name.fr : color.name.ar}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[10px] font-display font-bold uppercase tracking-widest text-neutral-400">
                    {t('size')} : <span className="text-neutral-950">{selectedSize}</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-neutral-950 text-white border-neutral-950 shadow-md'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Counter & Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 mb-8">
                
                {/* Quantity adjustments */}
                <div className="flex items-center justify-between border border-neutral-200 bg-neutral-50 px-3 py-1 sm:w-32">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1.5 text-neutral-500 hover:text-neutral-950 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-mono text-sm font-bold text-neutral-950 px-4">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1.5 text-neutral-500 hover:text-neutral-950 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-neutral-950 hover:bg-neutral-900 text-white font-display text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <ShoppingBag size={14} />
                  <span>{t('addToCart')}</span>
                </button>

              </div>

              {/* Product description paragraph */}
              <div className="text-xs text-neutral-500 leading-relaxed tracking-wide mb-8">
                <p className="font-medium text-neutral-800 mb-2 uppercase text-[10px] tracking-widest">Description</p>
                {description}
              </div>

              {/* Accordions Stage (Composition, Availability) */}
              <div className="border-t border-neutral-100 pt-2 space-y-2">

                {/* Composition */}
                <div className="border-b border-neutral-100 pb-2">
                  <button
                    onClick={() => toggleAccordion('composition')}
                    className="w-full py-3 flex items-center justify-between text-left text-xs font-display font-bold uppercase tracking-widest text-neutral-900"
                  >
                    <span>{t('composition')}</span>
                    <ChevronDown size={14} className={`transform transition-transform ${activeAccordion === 'composition' ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeAccordion === 'composition' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden text-neutral-500 text-xs py-2 leading-relaxed"
                      >
                        <p className="mb-2">{t('compositionContent')}</p>
                        <ul className="list-disc pl-4 space-y-1">
                          {activeProduct.specs[lang].map((spec) => (
                            <li key={spec}>{spec}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Availability info */}
                <div className="border-b border-neutral-100 pb-2">
                  <button
                    onClick={() => toggleAccordion('availability')}
                    className="w-full py-3 flex items-center justify-between text-left text-xs font-display font-bold uppercase tracking-widest text-neutral-900"
                  >
                    <span>{t('availability')}</span>
                    <ChevronDown size={14} className={`transform transition-transform ${activeAccordion === 'availability' ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeAccordion === 'availability' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden text-neutral-500 text-xs py-2 space-y-3 leading-relaxed"
                      >
                        <p>{t('availabilityContent')}</p>
                        <div className="grid grid-cols-2 gap-4 mt-2 bg-neutral-50 p-3 text-[11px]">
                          <div className="flex items-center space-x-2">
                            <Truck size={14} className="text-neutral-950 flex-shrink-0" />
                            <span><strong>Alger, Blida:</strong> 1-2 jours</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Truck size={14} className="text-neutral-950 flex-shrink-0" />
                            <span><strong>Autres Wilayas:</strong> 2-4 jours</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>

            </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
