'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2 } from 'lucide-react';
import { useEffect } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const cartItems = [
  { id: 1, name: 'Royal Kanchipuram Silk', subtitle: 'Deep Maroon — 6 yards', price: 18500 },
  { id: 2, name: 'Bridal Banarasi', subtitle: 'Gold Zari — 6.5 yards', price: 24000 },
];

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-md z-[160] flex flex-col bg-luxury-card border-l border-gold-500/10"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gold-500/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-gold-500" />
                <h2 className="font-serif text-xl font-light tracking-wide text-cream-100">
                  Your Cart
                </h2>
                <span className="text-xs font-sans text-luxury-muted">
                  ({cartItems.length} items)
                </span>
              </div>
              <button
                onClick={onClose}
                className="text-luxury-muted hover:text-cream-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="flex gap-4 p-4 border border-gold-500/10 rounded-sm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  {/* Image placeholder */}
                  <div className="w-20 h-24 bg-gradient-to-br from-maroon-700 to-maroon-900 rounded-sm flex-shrink-0" />

                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-base text-cream-100 mb-1">{item.name}</h3>
                    <p className="text-xs text-luxury-muted font-sans mb-3">{item.subtitle}</p>
                    <p className="text-gold-500 font-sans font-medium">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2 border border-gold-500/20 rounded-sm">
                        <button className="p-1.5 text-cream-700 hover:text-gold-500 transition-colors">
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-sans text-cream-100 px-1">1</span>
                        <button className="p-1.5 text-cream-700 hover:text-gold-500 transition-colors">
                          <Plus size={12} />
                        </button>
                      </div>
                      <button className="text-luxury-muted hover:text-red-400 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gold-500/10 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-luxury-muted font-sans text-sm">Subtotal</span>
                <span className="font-serif text-xl text-cream-100">₹42,500</span>
              </div>
              <div className="luxury-divider" />
              <button className="btn-luxury btn-gold w-full justify-center rounded-sm">
                Proceed to Checkout
              </button>
              <button
                onClick={onClose}
                className="btn-luxury btn-outline w-full justify-center rounded-sm text-xs"
              >
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
