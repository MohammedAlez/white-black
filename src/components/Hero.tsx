import React from 'react';
import { useLanguage } from './LanguageContext';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="home" className="relative bg-neutral-950 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
      {/* Background Image with Black low opacity overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1600&q=80"
          alt="Black & White Minimal Menswear"
          className="w-full h-full object-cover opacity-45 grayscale filter contrast-125 brightness-75"
          referrerPolicy="no-referrer"
        />
        {/* Gradients and overlays for luxurious lighting */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-neutral-950/80" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1.5 rounded-full mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-neutral-100 animate-pulse mr-2 ml-1" />
          <span className="text-[10px] font-display font-black uppercase tracking-widest text-neutral-100">
            {t('newArrivals')} — Blida, Algérie
          </span>
        </motion.div>

        {/* Big Bold Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none uppercase mb-8"
        >
          {lang === 'fr' ? (
            <>
              L'élégance <br />
              <span className="font-serif italic font-light text-neutral-300 lowercase">en</span> noir & blanc
            </>
          ) : (
            <>
              الأناقة الفاخرة <br />
              <span className="font-serif italic font-light text-neutral-300">بالأبيض والأسود</span>
            </>
          )}
        </motion.h1>

        {/* Brand Bio Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-neutral-300 text-sm sm:text-base font-normal tracking-wide max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t('instagramBio')} {t('aboutText')}
        </motion.p>

        {/* Actions Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#products"
            className="w-full sm:w-auto px-10 py-4 bg-white hover:bg-neutral-100 text-neutral-950 font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:shadow-lg flex items-center justify-center space-x-2 group cursor-pointer"
          >
            <span>{t('allProducts')}</span>
            <ArrowRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#about"
            className="w-full sm:w-auto px-10 py-4 bg-transparent hover:bg-white/10 text-white border border-white/20 font-display text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center cursor-pointer"
          >
            {t('aboutTitle')}
          </a>
        </motion.div>

      </div>
    </section>
  );
};
