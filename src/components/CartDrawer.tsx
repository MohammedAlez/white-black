import React, { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { useCart } from './CartContext';
import { WILAYAS } from '../data/wilayas';
import { X, Trash2, Plus, Minus, CreditCard, Truck, User, Phone, MapPin, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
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
    subtotal,
    shippingFee,
    total,
    placeOrder,
  } = useCart();

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  if (!isCartOpen) return null;

  const handleQtyMinus = (idx: number, currentQty: number) => {
    updateQuantity(idx, currentQty - 1);
  };

  const handleQtyPlus = (idx: number, currentQty: number) => {
    updateQuantity(idx, currentQty + 1);
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!customerName.trim()) {
      errors.name = lang === 'fr' ? 'Nom et prénom requis' : 'الاسم واللقب مطلوب';
    }
    if (!customerPhone.trim()) {
      errors.phone = lang === 'fr' ? 'Numéro de téléphone requis' : 'رقم الهاتف مطلوب';
    } else if (!/^(05|06|07)\d{8}$/.test(customerPhone.trim().replace(/\s/g, ''))) {
      errors.phone = lang === 'fr' ? 'Numéro algérien invalide (ex: 0556253102)' : 'رقم هاتف جزائري غير صحيح';
    }
    if (!selectedWilaya) {
      errors.wilaya = lang === 'fr' ? 'Sélectionnez une wilaya' : 'يرجى اختيار الولاية';
    }
    if (!selectedCommune.trim()) {
      errors.commune = lang === 'fr' ? 'Commune requise' : 'البلدية مطلوبة';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const order = placeOrder();
      if (order) {
        setIsCartOpen(false); // Close drawer, success modal will trigger in main app!
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] overflow-hidden">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        />

        {/* Sliding Panel */}
        <div className={`absolute inset-y-0 ${lang === 'ar' ? 'left-0' : 'right-0'} max-w-full flex pl-10 sm:pl-16`}>
          <motion.div
            initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
          >
            
            {/* Header */}
            <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="font-display font-black text-base text-neutral-900 uppercase tracking-widest">
                  {t('cart')}
                </span>
                <span className="bg-neutral-100 text-neutral-800 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-neutral-950 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main scrollable body */}
            <div className="flex-grow overflow-y-auto px-6 py-4 space-y-8 scrollbar-thin">
              
              {/* Added Items List */}
              <div className="space-y-4">
                {cartItems.length > 0 ? (
                  cartItems.map((item, idx) => {
                    const title = lang === 'fr' ? item.product.title.fr : item.product.title.ar;
                    const colorName = lang === 'fr' ? item.selectedColor.name.fr : item.selectedColor.name.ar;

                    return (
                      <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.hex}`} className="flex items-start py-4 border-b border-neutral-100 last:border-0 group">
                        
                        {/* Thumb */}
                        <div className="w-16 h-20 bg-neutral-100 flex-shrink-0 border border-neutral-100 overflow-hidden relative">
                          <img
                            src={item.product.images[0]}
                            alt={title}
                            className="w-full h-full object-cover object-top"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Mid Meta */}
                        <div className="ml-4 flex-grow flex flex-col justify-between h-20">
                          <div>
                            <h4 className="text-xs font-bold text-neutral-950 uppercase tracking-wide line-clamp-1">
                              {title}
                            </h4>
                            <div className="flex items-center space-x-2 mt-1.5">
                              <span className="text-[10px] font-mono font-bold bg-neutral-100 px-1.5 py-0.5 text-neutral-600">
                                {item.selectedSize}
                              </span>
                              <span className="text-[10px] text-neutral-400 flex items-center">
                                <span
                                  className="w-2 h-2 rounded-full inline-block mr-1"
                                  style={{ backgroundColor: item.selectedColor.hex }}
                                />
                                {colorName}
                              </span>
                            </div>
                          </div>

                          {/* Qty & Price Row */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-neutral-200 bg-neutral-50 rounded-none overflow-hidden scale-90 -ml-2">
                              <button
                                onClick={() => handleQtyMinus(idx, item.quantity)}
                                className="p-1 hover:bg-neutral-200 transition-colors"
                              >
                                <Minus size={10} />
                              </button>
                              <span className="px-2.5 font-mono text-xs font-bold text-neutral-950">{item.quantity}</span>
                              <button
                                onClick={() => handleQtyPlus(idx, item.quantity)}
                                className="p-1 hover:bg-neutral-200 transition-colors"
                              >
                                <Plus size={10} />
                              </button>
                            </div>

                            <span className="font-mono text-xs font-bold text-neutral-950">
                              {(item.product.price * item.quantity).toLocaleString()} {t('dzd')}
                            </span>
                          </div>

                        </div>

                        {/* Delete button */}
                        <button
                          onClick={() => removeFromCart(idx)}
                          className="ml-2 text-neutral-300 hover:text-red-500 p-1 self-start transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>

                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-10">
                    <p className="text-neutral-400 text-xs uppercase tracking-widest">{t('emptyCart')}</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 px-6 py-2.5 border border-neutral-950 text-neutral-950 text-[10px] font-display font-bold uppercase tracking-widest hover:bg-neutral-950 hover:text-white transition-all cursor-pointer"
                    >
                      {lang === 'fr' ? 'Retour aux achats' : 'العودة للتسوق'}
                    </button>
                  </div>
                )}
              </div>

              {/* Shipping Checkout Form */}
              {cartItems.length > 0 && (
                <div className="border-t border-neutral-100 pt-6">
                  <h3 className="font-display font-black text-xs uppercase tracking-widest text-neutral-950 mb-5 flex items-center">
                    <CreditCard size={14} className="mr-2 text-neutral-500" />
                    <span>{t('checkout')}</span>
                  </h3>

                  <form onSubmit={handleSubmitOrder} className="space-y-4 text-xs">
                    
                    {/* Name */}
                    <div>
                      <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-neutral-500 mb-1.5">
                        {t('fullName')} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={t('fullNamePlaceholder')}
                          className={`w-full bg-neutral-50 border px-4 py-3 pl-10 focus:outline-none focus:border-neutral-950 transition-colors ${
                            formErrors.name ? 'border-red-300 bg-red-50/20' : 'border-neutral-200'
                          }`}
                        />
                        <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      </div>
                      {formErrors.name && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.name}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-neutral-500 mb-1.5">
                        {t('phone')} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder={t('phonePlaceholder')}
                          className={`w-full bg-neutral-50 border px-4 py-3 pl-10 focus:outline-none focus:border-neutral-950 transition-colors ${
                            formErrors.phone ? 'border-red-300 bg-red-50/20' : 'border-neutral-200'
                          }`}
                        />
                        <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                      </div>
                      {formErrors.phone && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.phone}</p>}
                    </div>

                    {/* Wilaya Dropdown */}
                    <div>
                      <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-neutral-500 mb-1.5">
                        {t('wilaya')} <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={selectedWilaya?.id || ''}
                          onChange={(e) => {
                            const selected = WILAYAS.find((w) => w.id === e.target.value);
                            setSelectedWilaya(selected || null);
                          }}
                          className={`w-full bg-neutral-50 border px-4 py-3 pl-10 focus:outline-none focus:border-neutral-950 transition-colors appearance-none ${
                            formErrors.wilaya ? 'border-red-300 bg-red-50/20' : 'border-neutral-200'
                          }`}
                        >
                          <option value="">{t('selectWilaya')}</option>
                          {WILAYAS.map((w) => (
                            <option key={w.id} value={w.id}>
                              {w.id} - {lang === 'fr' ? w.nameFr : w.nameAr} (+{w.shippingFee} DZD)
                            </option>
                          ))}
                        </select>
                        <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
                          ▼
                        </div>
                      </div>
                      {formErrors.wilaya && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.wilaya}</p>}
                    </div>

                    {/* Commune */}
                    <div>
                      <label className="block text-[10px] font-display font-bold uppercase tracking-widest text-neutral-500 mb-1.5">
                        {t('commune')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={selectedCommune}
                        onChange={(e) => setSelectedCommune(e.target.value)}
                        placeholder={t('communePlaceholder')}
                        className={`w-full bg-neutral-50 border px-4 py-3 focus:outline-none focus:border-neutral-950 transition-colors ${
                          formErrors.commune ? 'border-red-300 bg-red-50/20' : 'border-neutral-200'
                        }`}
                      />
                      {formErrors.commune && <p className="text-[10px] text-red-500 mt-1 font-medium">{formErrors.commune}</p>}
                    </div>

                    {/* Cash on delivery notification banner */}
                    <div className="bg-neutral-50 border border-neutral-200 p-3 flex items-start space-x-2.5 mt-2">
                      <Truck size={16} className="text-neutral-900 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-neutral-950 text-[11px] uppercase tracking-wide flex items-center">
                          <Check size={12} className="mr-1 text-green-600" />
                          {t('cod')}
                        </h4>
                        <p className="text-[10px] text-neutral-500 mt-1 leading-normal">
                          {t('codDescription')}
                        </p>
                      </div>
                    </div>

                  </form>
                </div>
              )}

            </div>

            {/* Bottom totals & Place Order button */}
            {cartItems.length > 0 && (
              <div className="px-6 py-6 border-t border-neutral-100 space-y-4 bg-neutral-50">
                <div className="space-y-1.5 text-xs">
                  
                  {/* Subtotal */}
                  <div className="flex justify-between text-neutral-500">
                    <span>{t('subtotal')}</span>
                    <span className="font-mono font-bold text-neutral-900">{subtotal.toLocaleString()} {t('dzd')}</span>
                  </div>

                  {/* Shipping */}
                  <div className="flex justify-between text-neutral-500">
                    <span className="flex items-center">
                      {t('shipping')}
                      {selectedWilaya && (
                        <span className="text-[10px] font-bold bg-neutral-200 text-neutral-700 px-1.5 py-0.2 ml-1">
                          {lang === 'fr' ? selectedWilaya.nameFr : selectedWilaya.nameAr}
                        </span>
                      )}
                    </span>
                    <span className="font-mono font-bold text-neutral-900">
                      {shippingFee === 0 ? (
                        <span className="text-green-600 font-bold uppercase text-[10px]">Gratuit</span>
                      ) : (
                        `+ ${shippingFee.toLocaleString()} ${t('dzd')}`
                      )}
                    </span>
                  </div>

                  {/* Blida Free Shipping offer alert */}
                  {selectedWilaya?.id === '09' && subtotal < 8000 && (
                    <div className="text-[9px] text-neutral-400 mt-1">
                      {lang === 'fr' 
                        ? `Ajoutez ${(8000 - subtotal).toLocaleString()} DZD de plus pour livraison GRATUITE à Blida.`
                        : `أضف ${(8000 - subtotal).toLocaleString()} دج للحصول على توصيل مجاني في البليدة.`}
                    </div>
                  )}

                  {/* Total */}
                  <div className="flex justify-between text-sm pt-3 border-t border-neutral-200 font-black text-neutral-950">
                    <span className="uppercase tracking-widest font-display text-xs">{t('total')}</span>
                    <span className="font-mono text-base">{total.toLocaleString()} {t('dzd')}</span>
                  </div>

                </div>

                {/* Submit button */}
                <button
                  onClick={handleSubmitOrder}
                  className="w-full py-4 bg-neutral-950 hover:bg-neutral-900 text-white font-display text-xs font-bold uppercase tracking-widest transition-all shadow-lg flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>{t('confirmOrder')}</span>
                  <Check size={14} />
                </button>
              </div>
            )}

          </motion.div>
        </div>

      </div>
    </AnimatePresence>
  );
};
