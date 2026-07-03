import React from 'react';
import { useLanguage } from './LanguageContext';
import { useCart } from './CartContext';
import { X, CheckCircle, MessageSquare, PhoneCall, Receipt, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OrderSuccessModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const { latestOrder, setLatestOrder } = useCart();

  if (!latestOrder) return null;

  const handleClose = () => {
    setLatestOrder(null);
  };

  // Build beautiful pre-filled WhatsApp message
  const buildWhatsAppMessage = () => {
    const orderId = latestOrder.id;
    const name = latestOrder.customerName;
    const phone = latestOrder.phone;
    const wilaya = latestOrder.wilaya;
    const commune = latestOrder.commune;
    
    let itemsText = '';
    latestOrder.items.forEach((item) => {
      itemsText += `• ${item.productTitle} (${item.size} / ${item.color}) x${item.quantity} - ${item.price.toLocaleString()} DZD\n`;
    });

    const message = 
`Salam, je souhaite confirmer ma commande sur le site ! 
🧾 Numéro de Commande: *${orderId}*

👤 Nom & Prénom: *${name}*
📞 Téléphone: *${phone}*
📍 Wilaya: *${wilaya}*
🏡 Commune: *${commune}*

📦 Articles commandés:
${itemsText}
💵 Sous-total: *${latestOrder.subtotal.toLocaleString()} DZD*
🚚 Frais de livraison: *${latestOrder.shippingFee === 0 ? 'Gratuit' : `${latestOrder.shippingFee.toLocaleString()} DZD`}*
💰 Total à payer à la livraison: *${latestOrder.total.toLocaleString()} DZD*

Merci d'accélérer l'expédition de mon colis !`;

    return encodeURIComponent(message);
  };

  const whatsappUrl = `https://wa.me/213556253102?text=${buildWhatsAppMessage()}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/75 z-[100] flex items-center justify-center p-4 overflow-y-auto"
      >
        <div className="absolute inset-0" onClick={handleClose} />

        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="relative bg-white w-full max-w-lg p-6 sm:p-8 rounded-none shadow-2xl z-10 overflow-hidden text-center"
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-neutral-950 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Success Check Icon */}
          <div className="flex justify-center mb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 180, delay: 0.1 }}
              className="p-3 bg-neutral-950 text-white rounded-full shadow-lg"
            >
              <CheckCircle size={36} fill="none" />
            </motion.div>
          </div>

          {/* Titles */}
          <h2 className="font-display font-black text-xl sm:text-2xl text-neutral-950 uppercase tracking-widest mb-3">
            {t('orderSuccess')}
          </h2>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto leading-relaxed mb-6">
            {t('orderSuccessDesc')}
          </p>

          {/* Order Details Receipt Box */}
          <div className="bg-neutral-50 border border-neutral-200 text-left p-4 sm:p-5 text-xs font-mono mb-8 space-y-4">
            
            <div className="flex justify-between items-center pb-2.5 border-b border-dashed border-neutral-300">
              <span className="flex items-center text-neutral-400">
                <Receipt size={13} className="mr-1.5" />
                <span>RECEIPT</span>
              </span>
              <span className="font-bold text-neutral-950">{latestOrder.id}</span>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] text-neutral-400 uppercase tracking-wider">Client Info</p>
              <p className="font-bold text-neutral-900">{latestOrder.customerName}</p>
              <p className="text-neutral-600">{latestOrder.phone}</p>
              <p className="text-neutral-500">
                {latestOrder.commune}, {latestOrder.wilaya}
              </p>
            </div>

            <div className="space-y-2 border-t border-dashed border-neutral-200 pt-3">
              <p className="text-[10px] text-neutral-400 uppercase tracking-wider">Items Ordered</p>
              {latestOrder.items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex justify-between text-[11px] leading-tight">
                  <span className="text-neutral-700 font-bold max-w-[200px] truncate">
                    • {item.productTitle} ({item.size} / {item.color}) x{item.quantity}
                  </span>
                  <span className="font-bold text-neutral-950">{(item.price * item.quantity).toLocaleString()} DZD</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 border-t border-dashed border-neutral-200 pt-3 text-[11px]">
              <div className="flex justify-between text-neutral-500">
                <span>Subtotal</span>
                <span>{latestOrder.subtotal.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Shipping</span>
                <span>{latestOrder.shippingFee === 0 ? 'FREE' : `${latestOrder.shippingFee.toLocaleString()} DZD`}</span>
              </div>
              <div className="flex justify-between text-neutral-950 font-black text-sm pt-1">
                <span>TOTAL DUE</span>
                <span>{latestOrder.total.toLocaleString()} DZD</span>
              </div>
            </div>

            <p className="text-[9px] text-neutral-400 text-center uppercase tracking-widest pt-2 border-t border-neutral-100">
              Paiement à la livraison 🚚
            </p>

          </div>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            
            {/* WhatsApp confirmation */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3.5 bg-neutral-950 hover:bg-neutral-900 text-white font-display text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
            >
              <MessageSquare size={14} fill="currentColor" />
              <span>{t('orderWhatsAppFast')}</span>
              <ExternalLink size={11} />
            </a>

            {/* Close / Return */}
            <button
              onClick={handleClose}
              className="py-3.5 px-6 border border-neutral-200 hover:bg-neutral-50 text-neutral-700 font-display text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
            >
              {lang === 'fr' ? 'Fermer' : 'إغلاق'}
            </button>

          </div>

          {/* Prompting detail */}
          <p className="text-[10px] text-neutral-400 mt-5 leading-normal max-w-xs mx-auto">
            {lang === 'fr'
              ? 'En cliquant sur le bouton ci-dessus, vous ouvrez WhatsApp pour nous envoyer un récapitulatif afin de valider instantanément votre colis.'
              : 'بالضغط على الزر أعلاه، ستفتح الواتساب لإرسال ملخص الطلبية وتأكيد شحنها فوراً.'}
          </p>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
