'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { useEffect } from 'react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  {
    label: 'Collections',
    children: ['Bridal Sarees', 'Kanchipuram Silk', 'Wedding Collection', 'Party Wear', 'Organza', 'Linen', 'Cotton', 'Festival'],
  },
  { label: 'New Arrivals' },
  { label: 'Best Sellers' },
  { label: 'Wedding Edit' },
  { label: 'About Us' },
  { label: 'Contact' },
];

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed left-0 top-0 h-full w-80 max-w-[85vw] z-[160] flex flex-col bg-luxury-card border-r border-gold-500/10 overflow-y-auto"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gold-500/10">
              <div>
                <p className="text-xs tracking-[0.2em] text-gold-500 uppercase font-sans mb-0.5">Since 1924</p>
                <h1 className="font-serif text-2xl font-light text-cream-100">Textile Name</h1>
              </div>
              <button onClick={onClose} className="text-luxury-muted hover:text-cream-100 transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 p-4">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <button className="w-full flex items-center justify-between px-4 py-3.5 text-left group">
                    <span className="font-serif text-lg font-light text-cream-100 group-hover:text-gold-500 transition-colors">
                      {item.label}
                    </span>
                    {item.children && (
                      <ChevronRight size={16} className="text-luxury-muted group-hover:text-gold-500 transition-colors" />
                    )}
                  </button>

                  {item.children && (
                    <div className="pl-4 pb-2">
                      {item.children.map((child) => (
                        <button
                          key={child}
                          className="w-full text-left px-4 py-2 text-sm font-sans text-luxury-muted hover:text-gold-500 transition-colors animated-underline"
                        >
                          {child}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="luxury-divider mx-4" />
                </motion.div>
              ))}
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-gold-500/10">
              <button className="btn-luxury btn-gold w-full justify-center rounded-sm mb-3">
                Shop Now
              </button>
              <div className="flex justify-center gap-4 mt-4">
                {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
                  <button key={social} className="text-xs font-sans text-luxury-muted hover:text-gold-500 transition-colors tracking-wider">
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
