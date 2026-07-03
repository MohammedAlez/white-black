import React from 'react';
import { useLanguage } from './LanguageContext';
import { Truck, ShieldCheck, Clock } from 'lucide-react';

export const FeaturesBanner: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section className="bg-white border-y border-neutral-100 py-12 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-neutral-50 text-neutral-900 border border-neutral-100">
              <Truck size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                {lang === 'fr' ? 'LIVRAISON À DOMICILE' : 'التوصيل لباب المنزل'}
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {lang === 'fr' ? 'Expédition rapide sur 58 Wilayas d’Algérie' : 'شحن سريع ومضمون لجميع ولايات الجزائر الـ 58'}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 border-y md:border-y-0 md:border-x border-neutral-100 py-6 md:py-0 md:px-6">
            <div className="p-3 bg-neutral-50 text-neutral-900 border border-neutral-100">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                {lang === 'fr' ? 'QUALITÉ GARANTIE' : 'جودة مضمونة'}
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {lang === 'fr' ? 'Vêtements de haute qualité sélectionnés avec soin' : 'ملابس مستوردة عالية الجودة ومختارة بعناية فائقة'}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="p-3 bg-neutral-50 text-neutral-900 border border-neutral-100">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                {lang === 'fr' ? 'CONFIRMATION RAPIDE' : 'تأكيد سريع ومباشر'}
              </h3>
              <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                {lang === 'fr' ? 'Appel de confirmation sous 2 heures ouvrables' : 'اتصال هاتفي لتأكيد القياس والعنوان خلال ساعتين عمل'}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
