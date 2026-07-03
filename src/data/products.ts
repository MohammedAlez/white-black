import { Product, Testimonial } from '../types';
import dataJson from './data.json';

export const PRODUCTS: Product[] = dataJson.products.map((p) => {
  return {
    id: p.id,
    title: {
      fr: p.frenchName,
      ar: p.arabicName,
    },
    price: p.price,
    category: p.category,
    images: p.images,
    colors: p.colors.map((c) => ({
      name: {
        fr: c.frenchName,
        ar: c.arabicName,
      },
      hex: c.value,
    })),
    sizes: p.sizes,
    description: {
      fr: p.description,
      ar: p.arabicDescription,
    },
    specs: {
      fr: p.details,
      ar: p.arabicDetails,
    },
    isNewArrival: p.isNewArrival,
    isBestSeller: p.isBestSeller,
  };
});

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Karim Benchikh',
    rating: 5,
    city: { fr: 'Blida', ar: 'البليدة' },
    comment: {
      fr: 'La qualité des ensembles en lin est incroyable ! La livraison a été super rapide ici à Blida (reçu le jour même). Je recommande fortement Black & White.',
      ar: 'جودة أطقم الكتان لا تصدق! التوصيل كان سريعًا جدًا هنا في البليدة (استلمتها في نفس اليوم). أنصح بشدة بـ بلاك آند وايت.'
    }
  },
  {
    id: 't2',
    name: 'Sofiane Meddour',
    rating: 5,
    city: { fr: 'Alger', ar: 'الجزائر' },
    comment: {
      fr: 'Très satisfait de ma commande. Les coupes sont modernes et minimalistes, exactement ce qui manque sur le marché algérien. Le tissu lourd des t-shirts est top.',
      ar: 'سعيد جدًا بطلبيتي. القصات عصرية وبسيطة، وهذا تمامًا ما ينقص السوق الجزائري. النسيج الثقيل للتيشيرتات ممتاز.'
    }
  },
  {
    id: 't3',
    name: 'Yacine Belkacem',
    rating: 5,
    city: { fr: 'Oran', ar: 'وهران' },
    comment: {
      fr: 'Service client excellent au téléphone pour confirmer la taille. J’ai payé à la livraison à Oran en 48 heures. Le costume décontracté taille parfaitement.',
      ar: 'خدمة عملاء ممتازة عبر الهاتف لتأكيد القياس. دفعت عند الاستلام في وهران في غضون 48 ساعة. الطقم الكاجوال مقاسه ممتاز.'
    }
  }
];
