import React from 'react';
import { useLanguage } from './LanguageContext';
import { TESTIMONIALS } from '../data/products';
import { Quote, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const Testimonials: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-neutral-50 scroll-mt-20">


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-display font-black tracking-widest text-neutral-400 uppercase">
            REVIEWS // FEEDBACK
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-neutral-950 uppercase tracking-widest mt-3">
            {t('testimonials')}
          </h2>
          <div className="h-[2px] w-12 bg-neutral-950 mx-auto mt-4 mb-3" />
          <p className="text-xs text-neutral-400 font-medium uppercase tracking-widest">
            {lang === 'fr' ? 'La satisfaction de nos clients est notre priorité absolue' : 'رضا عملائنا هو أولويتنا القصوى والأهم'}
          </p>
        </div>

        {/* Editorial Quote Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => {
            const comment = lang === 'fr' ? testimonial.comment.fr : testimonial.comment.ar;
            const city = lang === 'fr' ? testimonial.city.fr : testimonial.city.ar;

            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white border border-neutral-100 p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Decorative Giant Quote mark */}
                <div className="absolute top-6 right-6 text-neutral-100 mix-blend-multiply pointer-events-none">
                  <Quote size={40} className="transform rotate-180 opacity-60" />
                </div>

                <div>
                  
                  {/* Rating Stars */}
                  <div className="flex text-neutral-950 mb-5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" className="mr-0.5" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed italic mb-8 font-serif relative z-10">
                    "{comment}"
                  </p>

                </div>

                {/* Author Info */}
                <div className="border-t border-neutral-100 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase tracking-wide text-neutral-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-[10px] text-neutral-400 font-semibold uppercase tracking-widest mt-0.5">
                      {city}, Algérie
                    </p>
                  </div>

                  <span className="text-[9px] font-mono font-bold text-green-600 bg-green-50 px-2 py-0.5 border border-green-100 uppercase tracking-wider rounded-none">
                    Acheteur Vérifié ✔
                  </span>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Highlight trust factors */}
        <div className="mt-20 text-center">
          <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            {lang === 'fr' 
              ? 'Rejoignez plus de 10 000 clients satisfaits à travers les 58 Wilayas d’Algérie.'
              : 'انضم إلى أكثر من 10,000 عميل سعيد في جميع ولايات الجزائر الـ 58.'}
          </p>
          <div className="flex items-center justify-center space-x-2 mt-4 text-[10px] font-display font-bold uppercase tracking-widest text-neutral-950">
            <span>⭐ Rated 4.9/5 by active customers</span>
          </div>
        </div>

      </div>
    </section>
  );
};
