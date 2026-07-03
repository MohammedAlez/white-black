import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations['fr']) => string;
}

const translations = {
  fr: {
    brandName: 'BLACK & WHITE',
    brandSubtitle: 'Vêtements Homme Haute Qualité',
    location: 'Blida, Algérie',
    home: 'Accueil',
    products: 'Produits',
    categories: 'Catégories',
    testimonials: 'Testimonial',
    newArrivals: 'Nouveautés',
    bestSellers: 'Meilleures Ventes',
    allProducts: 'Tous les Articles',
    cart: 'Panier',
    item: 'Article',
    items: 'Articles',
    emptyCart: 'Votre panier est vide',
    checkout: 'Caisse',
    subtotal: 'Sous-total',
    shipping: 'Livraison',
    total: 'Total',
    fullName: 'Nom & Prénom',
    fullNamePlaceholder: 'Entrez votre nom complet',
    phone: 'Téléphone',
    phonePlaceholder: 'Ex: 0556253102',
    wilaya: 'Wilaya',
    selectWilaya: 'Sélectionnez votre Wilaya',
    commune: 'Commune',
    communePlaceholder: 'Entrez votre commune',
    cod: 'Paiement à la livraison (COD)',
    codDescription: 'Payez en espèces dès que vous recevez votre colis à domicile.',
    confirmOrder: 'Confirmer la Commande',
    orderSuccess: 'Commande reçue avec succès !',
    orderSuccessDesc: 'Merci pour votre confiance. Notre équipe va vous appeler par téléphone sous peu au numéro indiqué pour confirmer votre adresse et valider la taille.',
    orderWhatsAppFast: 'Accélérer la confirmation via WhatsApp',
    orderId: 'Numéro de commande',
    size: 'Taille',
    color: 'Couleur',
    quantity: 'Quantité',
    addToCart: 'Ajouter au panier',
    addedToCart: 'Ajouté !',
    buyNow: 'Commander Immédiatement',
    sizeGuide: 'Guide des tailles & mesures',
    composition: 'Composition et entretien',
    availability: 'Disponibilité en magasin',
    reviews: 'Avis vérifiés',
    all: 'Tout',
    shirts: 'Chemises',
    knitwear: 'Tricots & Pulls',
    pants: 'Pantalons',
    sets: 'Ensembles',
    seeAll: 'Voir tout',
    stories: 'STORIES',
    storiesSub: 'Découvrez les looks minimalistes de notre communauté.',
    instagramBio: 'Boutique haut de gamme pour hommes. Vente en ligne avec livraison sécurisée à domicile sur 58 Wilayas.',
    footerCredits: '© 2026 Black & White Blida. Conçu pour un style minimaliste exceptionnel.',
    callUs: 'Appelez-nous',
    visitUs: 'Visitez-nous',
    viewOnMap: 'Ouvrir dans Google Maps',
    aboutTitle: 'À propos de Black & White',
    aboutText: 'Basée à Blida, Black & White est une marque algérienne dédiée aux hommes qui apprécient la simplicité moderne, la sobriété des couleurs et la haute qualité de confection.',
    sizeGuideContent: 'Nos modèles taillent normalement. Si vous préférez un effet oversize, nous vous recommandons de choisir une taille au-dessus de votre taille habituelle.',
    compositionContent: '100% Coton biologique ou Lin Premium selon le modèle. Lavage délicat à l’envers à 30°C pour préserver les fibres et les couleurs.',
    availabilityContent: 'Disponible en livraison express à domicile dans les 58 Wilayas et en retrait physique dans notre showroom de Blida.',
    viewDetails: 'Détails du produit',
    whatsappFastTrack: 'Cliquez ici pour envoyer votre commande directement par WhatsApp',
    dzd: 'DZD'
  },
  ar: {
    brandName: 'BLACK & WHITE',
    brandSubtitle: 'ملابس رجالية عالية الجودة',
    location: 'البليدة، الجزائر',
    home: 'الرئيسية',
    products: 'المنتجات',
    categories: 'الأقسام',
    testimonials: 'آراء العملاء',
    newArrivals: 'وصلنا حديثًا',
    bestSellers: 'الأكثر مبيعًا',
    allProducts: 'كل المعروضات',
    cart: 'حقيبة التسوق',
    item: 'قطعة',
    items: 'قطع',
    emptyCart: 'حقيبة التسوق الخاصة بك فارغة',
    checkout: 'الدفع والطلب',
    subtotal: 'المجموع الفرعي',
    shipping: 'الشحن والتوصيل',
    total: 'الإجمالي',
    fullName: 'الاسم واللقب',
    fullNamePlaceholder: 'أدخل اسمك الكامل هنا',
    phone: 'رقم الهاتف',
    phonePlaceholder: 'مثال: 0556253102',
    wilaya: 'الولاية',
    selectWilaya: 'اختر ولايتك',
    commune: 'البلدية',
    communePlaceholder: 'أدخل اسم البلدية',
    cod: 'الدفع عند الاستلام',
    codDescription: 'ادفع نقدًا فور استلام طلبيتك عند باب منزلك.',
    confirmOrder: 'تأكيد الطلب الآن',
    orderSuccess: 'تم استلام طلبك بنجاح!',
    orderSuccessDesc: 'شكرًا لثقتكم بنا. سيتصل بكم فريقنا عبر الهاتف قريبًا جدًا لتأكيد العنوان والقياس المطلوب.',
    orderWhatsAppFast: 'تسريع التأكيد عبر الواتساب',
    orderId: 'رقم الطلب',
    size: 'المقاس',
    color: 'اللون',
    quantity: 'الكمية',
    addToCart: 'إضافة إلى السلة',
    addedToCart: 'تمت الإضافة!',
    buyNow: 'شراء فوري مباشر',
    sizeGuide: 'دليل المقاسات والقياسات',
    composition: 'المكونات والعناية بالغسيل',
    availability: 'التوفر في المتجر',
    reviews: 'آراء موثقة',
    all: 'الكل',
    shirts: 'قمصان',
    knitwear: 'كنزات وتريكو',
    pants: 'سراويل',
    sets: 'أطقم كاملة',
    seeAll: 'عرض الكل',
    stories: 'قصص ومظاهر',
    storiesSub: 'اكتشف الإطلالات البسيطة والأنيقة لزبائننا.',
    instagramBio: 'متجر راقٍ للملابس الرجالية. بيع عبر الإنترنت مع توصيل آمن ومضمون لباب المنزل في 58 ولاية.',
    footerCredits: '© 2026 بلاك آند وايت البليدة. صُمم لإطلالة استثنائية وبسيطة.',
    callUs: 'اتصل بنا',
    visitUs: 'تفضل بزيارتنا',
    viewOnMap: 'فتح في خرائط جوجل',
    aboutTitle: 'حول بلاك آند وايت',
    aboutText: 'يقع مقرنا في مدينة البليدة، ونحن علامة تجارية جزائرية مخصصة للرجال الذين يقدرون البساطة العصرية، تناسق الألوان الهادئة، والجودة العالية للتفصيل والخياطة.',
    sizeGuideContent: 'مقاساتنا قياسية ومناسبة تمامًا. إذا كنت تفضل المظهر الفضفاض (Oversize)، فنحن ننصحك باختيار مقاس أكبر من مقاسك المعتاد.',
    compositionContent: '100% قطن عضوي أو كتان فاخر حسب الموديل. يُغسل مقلوبًا برفق عند درجة حرارة 30 مئوية للحفاظ على الألياف وثبات الألوان.',
    availabilityContent: 'متوفر للتوصيل السريع إلى باب المنزل في جميع الولايات الـ 58، أو للاستلام المباشر من صالة عرضنا في البليدة.',
    viewDetails: 'تفاصيل المنتج',
    whatsappFastTrack: 'اضغط هنا لإرسال طلبك مباشرة عبر الواتساب وتسريع عملية الشحن',
    dzd: 'دج'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('bw_lang');
    return (saved === 'fr' || saved === 'ar') ? saved : 'fr';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('bw_lang', newLang);
  };

  useEffect(() => {
    // Set text direction on root HTML tag
    const html = document.documentElement;
    if (lang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
      html.classList.add('font-arabic');
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', 'fr');
      html.classList.remove('font-arabic');
    }
  }, [lang]);

  const t = (key: keyof typeof translations['fr']): string => {
    return translations[lang][key] || translations['fr'][key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
