import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { ChevronLeft, ChevronRight, X, Play, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Story {
  id: string;
  image: string;
  tag: { fr: string; ar: string };
  location: { fr: string; ar: string };
}

const STORIES_DATA: Story[] = [
  {
    id: 's1',
    image: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop',
    tag: { fr: 'Matinée Café à Blida', ar: 'صباح القهوة في البليدة' },
    location: { fr: 'Showroom Blida', ar: 'صالة العرض بالبليدة' }
  },
  {
    id: 's2',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
    tag: { fr: 'Tricot Minimal', ar: 'تريكو كلاسيكي بسيط' },
    location: { fr: 'Alger Centre', ar: 'وسط الجزائر العاصمة' }
  },
  {
    id: 's3',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=800&auto=format&fit=crop',
    tag: { fr: 'Style Costume', ar: 'مظهر البدلة الفاخرة' },
    location: { fr: 'Bab El Sebt, Blida', ar: 'باب السبت، البليدة' }
  },
  {
    id: 's4',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=800&auto=format&fit=crop',
    tag: { fr: 'Surchemise de Saison', ar: 'قميص خارجي للموسم' },
    location: { fr: 'Chréa National Park', ar: 'الحديقة الوطنية الشريعة' }
  },
  {
    id: 's5',
    image: 'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=800&auto=format&fit=crop',
    tag: { fr: 'Détails de Lin', ar: 'تفاصيل نسيج الكتان' },
    location: { fr: 'Showroom Blida', ar: 'البليدة' }
  }
];

export const Stories: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);

  const openStory = (idx: number) => {
    setActiveStoryIdx(idx);
  };

  const closeStory = () => {
    setActiveStoryIdx(null);
  };

  const nextStory = () => {
    if (activeStoryIdx !== null) {
      setActiveStoryIdx((activeStoryIdx + 1) % STORIES_DATA.length);
    }
  };

  const prevStory = () => {
    if (activeStoryIdx !== null) {
      setActiveStoryIdx((activeStoryIdx - 1 + STORIES_DATA.length) % STORIES_DATA.length);
    }
  };

  const currentStory = activeStoryIdx !== null ? STORIES_DATA[activeStoryIdx] : null;

  return (
    <>
      <section id="stories" className="py-16 sm:py-20 bg-white border-y border-neutral-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-neutral-950 uppercase tracking-widest leading-none">
              {t('stories')}
            </h2>
            <div className="h-[2px] w-8 bg-neutral-950 mt-3 mb-2" />
            <p className="text-[10px] sm:text-xs text-neutral-400 font-medium uppercase tracking-widest">
              {t('storiesSub')}
            </p>
          </div>
          
          <div className="hidden sm:flex items-center space-x-2">
            <span className="text-[10px] font-display font-black tracking-widest text-neutral-900 border-b border-neutral-950 uppercase">
              @blackandwhite_blida
            </span>
          </div>
        </div>

        {/* Stories Strip Horizontal */}
        <div className="flex items-center space-x-4 overflow-x-auto scrollbar-none pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          {STORIES_DATA.map((story, idx) => (
            <motion.div
              key={story.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => openStory(idx)}
              className="relative w-44 sm:w-52 aspect-[9/16] bg-neutral-100 overflow-hidden cursor-pointer flex-shrink-0 group shadow-sm hover:shadow-md border border-neutral-100"
            >
              <img
                src={story.image}
                alt={lang === 'fr' ? story.tag.fr : story.tag.ar}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              
              {/* Instagram Story Ring Accent */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-neutral-950/20 transition-colors" />

              {/* Bottom tag details */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
                <span className="text-[9px] font-display font-bold uppercase tracking-widest opacity-75">
                  {lang === 'fr' ? story.location.fr : story.location.ar}
                </span>
                <span className="text-xs font-semibold mt-1 tracking-wide line-clamp-1">
                  {lang === 'fr' ? story.tag.fr : story.tag.ar}
                </span>
              </div>

              {/* Central play circle icon for design feel */}
              <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm p-1.5 rounded-full text-white">
                <Play size={10} fill="white" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>

    {/* Story Lightbox / Mobile Instagram Viewer Modal */}
      <AnimatePresence>
        {currentStory !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
          >
            {/* Backdrop Tap Closes */}
            <div className="absolute inset-0" onClick={closeStory} />

            {/* Desktop Control Buttons */}
            <button
              onClick={prevStory}
              className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors hidden md:block z-50 cursor-pointer"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextStory}
              className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors hidden md:block z-50 cursor-pointer"
            >
              <ChevronRight size={24} />
            </button>

            {/* Story Phone Stage Container */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-[400px] aspect-[9/16] bg-neutral-900 shadow-2xl overflow-hidden rounded-xl border border-neutral-800 z-10"
            >
              
              {/* Top Instagram story line indicators */}
              <div className="absolute top-3 inset-x-3 flex items-center space-x-1 z-30">
                {STORIES_DATA.map((_, i) => {
                  const isActive = activeStoryIdx !== null && activeStoryIdx === i;
                  const isPassed = activeStoryIdx !== null && activeStoryIdx > i;
                  return (
                    <div key={i} className="h-0.5 flex-1 bg-white/30 overflow-hidden">
                      <div
                        className={`h-full bg-white transition-all duration-[5000ms] ease-linear ${
                          isPassed
                            ? 'w-full'
                            : isActive
                            ? 'w-full'
                            : 'w-0'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              {/* User Bar Top */}
              <div className="absolute top-6 inset-x-4 flex items-center justify-between z-30 text-white">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full border border-white/60 p-0.5 overflow-hidden flex items-center justify-center bg-black">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="47" fill="none" stroke="#ffffff" strokeWidth="2"/>
                      <path d="M 8,50 A 42,42 0 0,1 92,50 Z" fill="#ffffff" />
                      <path d="M 8,50 A 42,42 0 0,0 92,50 Z" fill="#000000" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-display tracking-widest uppercase">
                      BLACK & WHITE
                    </h4>
                    <p className="text-[9px] text-white/70">
                      {lang === 'fr'
                        ? currentStory.location.fr
                        : currentStory.location.ar}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Volume2 size={16} className="text-white/80" />
                  <button onClick={closeStory} className="text-white/80 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Main Image */}
              <img
                src={currentStory.image}
                alt="Active Story"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Bottom overlays with tags */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 text-white z-30 flex flex-col justify-end">
                <span className="self-start text-[9px] font-display font-semibold uppercase bg-white/20 backdrop-blur-sm px-2.5 py-1 mb-2 tracking-widest rounded-full">
                  @blackandwhite_blida
                </span>
                <h3 className="font-display font-bold text-lg leading-tight uppercase tracking-wider">
                  {lang === 'fr'
                    ? currentStory.tag.fr
                    : currentStory.tag.ar}
                </h3>
                <p className="text-xs text-white/60 mt-2 leading-relaxed">
                  {lang === 'fr'
                    ? 'Découvrez ce look exclusif dans notre showroom à Blida.'
                    : 'اكتشف هذه الإطلالة الحصرية في صالة عرضنا بالبليدة.'}
                </p>

                {/* Simulated Swipe Up Link */}
                <a
                  href="#products"
                  onClick={closeStory}
                  className="mt-6 flex flex-col items-center justify-center text-white/80 hover:text-white space-y-1 group"
                >
                  <span className="text-[10px] font-display font-bold uppercase tracking-widest">
                    {lang === 'fr' ? 'Swipe Up pour Acheter' : 'اسحب للأعلى للشراء'}
                  </span>
                  <ChevronLeft size={16} className="transform rotate-90 transition-transform duration-300 group-hover:-translate-y-1" />
                </a>

              </div>

              {/* Split Screen Mobile Click regions (Left vs Right tap zones) */}
              <div className="absolute inset-y-0 left-0 w-1/3 z-20" onClick={(e) => { e.stopPropagation(); prevStory(); }} />
              <div className="absolute inset-y-0 right-0 w-1/3 z-20" onClick={(e) => { e.stopPropagation(); nextStory(); }} />

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
