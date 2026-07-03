export interface Product {
  id: string;
  title: {
    fr: string;
    ar: string;
  };
  price: number; // in DZD (Algerian Dinar)
  originalPrice?: number; // for showing discounts
  category: string; // e.g., 'chemises', 'pantalons', 'ensembles'
  images: string[];
  colors: { name: { fr: string; ar: string }; hex: string }[];
  sizes: string[];
  description: {
    fr: string;
    ar: string;
  };
  specs: {
    fr: string[];
    ar: string[];
  };
  isNewArrival?: boolean;
  isBestSeller?: boolean;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: { fr: string; ar: string }; hex: string };
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  city: {
    fr: string;
    ar: string;
  };
  comment: {
    fr: string;
    ar: string;
  };
}

export interface Wilaya {
  id: string; // e.g., "09"
  nameFr: string; // e.g., "Blida"
  nameAr: string; // e.g., "البليدة"
  shippingFee: number; // shipping fee to this wilaya in DZD
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  wilaya: string; // name
  commune: string;
  items: {
    productId: string;
    productTitle: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  shippingFee: number;
  total: number;
  date: string;
}

export type Language = 'fr' | 'ar';
