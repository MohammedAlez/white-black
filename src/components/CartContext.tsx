import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, Wilaya, Order } from '../types';
import { WILAYAS } from '../data/wilayas';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  selectedWilaya: Wilaya | null;
  setSelectedWilaya: (wilaya: Wilaya | null) => void;
  selectedCommune: string;
  setSelectedCommune: (commune: string) => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  activeProduct: Product | null;
  setActiveProduct: (product: Product | null) => void;
  subtotal: number;
  shippingFee: number;
  total: number;
  latestOrder: Order | null;
  setLatestOrder: (order: Order | null) => void;
  placeOrder: () => Order | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bw_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedWilaya, setSelectedWilaya] = useState<Wilaya | null>(() => {
    // Default to Blida (the store home town)
    return WILAYAS.find(w => w.id === '09') || null;
  });
  const [selectedCommune, setSelectedCommune] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  useEffect(() => {
    localStorage.setItem('bw_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item: CartItem) => {
    setCartItems((prev) => {
      // Check if product with same size and color is already in cart
      const existingIdx = prev.findIndex(
        (i) =>
          i.product.id === item.product.id &&
          i.selectedSize === item.selectedSize &&
          i.selectedColor.hex === item.selectedColor.hex
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += item.quantity;
        return updated;
      }
      return [...prev, item];
    });
    setIsCartOpen(true); // Open cart immediately to show addition
  };

  const removeFromCart = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setCustomerName('');
    setCustomerPhone('');
    setSelectedCommune('');
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingFee = selectedWilaya ? selectedWilaya.shippingFee : 0;
  
  // Free shipping in Blida (Wilaya 09) for orders over 8000 DZD
  const finalShippingFee = (selectedWilaya?.id === '09' && subtotal >= 8000) ? 0 : shippingFee;
  const total = subtotal + finalShippingFee;

  const placeOrder = (): Order | null => {
    if (cartItems.length === 0 || !customerName || !customerPhone || !selectedWilaya) {
      return null;
    }

    const newOrder: Order = {
      id: 'BW-' + Math.floor(100000 + Math.random() * 90000).toString(),
      customerName,
      phone: customerPhone,
      wilaya: selectedWilaya.nameFr,
      commune: selectedCommune,
      items: cartItems.map((item) => ({
        productId: item.product.id,
        productTitle: item.product.title.fr,
        size: item.selectedSize,
        color: item.selectedColor.name.fr,
        quantity: item.quantity,
        price: item.product.price,
      })),
      subtotal,
      shippingFee: finalShippingFee,
      total,
      date: new Date().toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setLatestOrder(newOrder);
    clearCart();
    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        selectedWilaya,
        setSelectedWilaya,
        selectedCommune,
        setSelectedCommune,
        customerName,
        setCustomerName,
        customerPhone,
        setCustomerPhone,
        activeProduct,
        setActiveProduct,
        subtotal,
        shippingFee: finalShippingFee,
        total,
        latestOrder,
        setLatestOrder,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
