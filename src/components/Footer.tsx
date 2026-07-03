import React from 'react';
import { useLanguage } from './LanguageContext';
import { Instagram, Phone, MapPin, ExternalLink, Clock, Mail, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapUrl = 'https://maps.app.goo.gl/rzbCrds6n9DkaEdT8?g_st=com.google.maps.preview.copy';

  return (
    <footer id="about" className="bg-neutral-950 text-white pt-16 pb-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top: Showroom & Map section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-neutral-800">
          
          {/* Brand Bio */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-col">
              <span className="font-display font-black tracking-widest text-2xl text-white leading-none">
                {t('brandName')}
              </span>
            </div>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed tracking-wide font-light max-w-md">
              {t('aboutText')}
            </p>

            {/* Quick Instagram Bio replica */}
            <div className="bg-neutral-900 border border-neutral-800 p-4 rounded-none max-w-sm">
              <div className="flex items-center space-x-3 mb-2.5">
                <div className="w-9 h-9 rounded-full border border-neutral-700 overflow-hidden bg-black flex items-center justify-center p-0.5">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="47" fill="none" stroke="#ffffff" strokeWidth="2"/>
                    <path d="M 8,50 A 42,42 0 0,1 92,50 Z" fill="#ffffff" />
                    <path d="M 8,50 A 42,42 0 0,0 92,50 Z" fill="#000000" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">@blackandwhite_blida</h4>
                  <p className="text-[9px] text-neutral-500 font-semibold">46.5K Followers • 1.6K Posts</p>
                </div>
              </div>
              <p className="text-[10px] text-neutral-400 font-mono leading-relaxed italic">
                "بسم الله الرحمن الرحيم 👉Nouvelle page ☎️0556253102 📍Blida Vendre des vêtements hommes haute qualité 🇨🇳"
              </p>
            </div>

          </div>

          {/* Contact Details & Showroom */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              {lang === 'fr' ? 'COORDONNÉES' : 'معلومات الاتصال'}
            </h3>
            
            <div className="space-y-4 text-xs text-neutral-400">
              
              <a href="tel:0556253102" className="flex items-center space-x-3 hover:text-white transition-colors">
                <Phone size={16} className="text-neutral-500 flex-shrink-0" />
                <span>0556253102</span>
              </a>

              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-neutral-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Showroom Blida:</strong> <br />
                  Bab El Sebt, Blida, Algérie
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-neutral-500 flex-shrink-0" />
                <span>
                  Chaque jour: 09:00 - 20:00 <br />
                  Vendredi: 14:30 - 20:00
                </span>
              </div>

              <a
                href="https://www.instagram.com/blackandwhite_blida/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-3 hover:text-white transition-colors"
              >
                <Instagram size={16} className="text-neutral-500 flex-shrink-0" />
                <span>blackandwhite_blida</span>
              </a>

            </div>
          </div>

          {/* Google Maps tactile Card */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              {lang === 'fr' ? 'NOTRE EMPLACEMENT' : 'موقعنا على الخريطة'}
            </h3>

            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="block group relative aspect-[2/1] sm:aspect-[2.5/1] lg:aspect-[2/1] bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all overflow-hidden p-4 flex flex-col justify-between"
            >
              
              {/* Minimalist vector grid simulating map lines for a beautiful tech-fashion vibe */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/5 animate-ping" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow-lg">
                <div className="w-2 h-2 bg-neutral-950 rounded-full" />
              </div>

              <div className="relative z-10">
                <span className="text-[8px] font-display font-semibold uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded-full text-white">
                  Google Maps Location
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[11px] uppercase tracking-wide text-white leading-tight">
                    {lang === 'fr' ? 'Showroom Blida' : 'صالة عرض البليدة'}
                  </h4>
                  <p className="text-[9px] text-neutral-500 mt-0.5">
                    {lang === 'fr' ? 'Cliquez pour ouvrir l’itinéraire' : 'اضغط لفتح مسار الخريطة'}
                  </p>
                </div>
                <div className="p-2 bg-white text-neutral-950 rounded-full group-hover:scale-110 transition-transform">
                  <ExternalLink size={12} />
                </div>
              </div>

            </a>
          </div>

        </div>

        {/* Bottom Credits / Navigation links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-xs gap-4">
          
          <p className="text-[10px] tracking-wide text-center sm:text-left font-display">
            {t('footerCredits')}
          </p>

          {/* Social icons row */}
          <div className="flex items-center space-x-6">
            <a
              href="https://www.instagram.com/blackandwhite_blida/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a href="tel:0556253102" className="hover:text-white transition-colors">
              <Phone size={16} />
            </a>
            <button
              onClick={handleScrollToTop}
              className="p-2 border border-neutral-800 hover:border-neutral-600 text-neutral-400 hover:text-white transition-all rounded-none cursor-pointer"
              title="Retour en haut"
            >
              <ChevronUp size={14} />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
