'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const suggestions = [
  'Bridal Sarees', 'Kanchipuram Silk', 'Wedding Collection',
  'Party Wear', 'Organza Sarees', 'Cotton Sarees',
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-start justify-center pt-20 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl glass-card rounded-sm overflow-hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Search input */}
            <div className="flex items-center gap-4 p-6 border-b border-gold-500/10">
              <Search size={20} className="text-gold-500 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search sarees, collections, fabrics..."
                className="flex-1 bg-transparent text-cream-100 placeholder-luxury-muted text-base font-sans focus:outline-none"
              />
              <button
                onClick={onClose}
                className="text-luxury-muted hover:text-cream-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Suggestions */}
            <div className="p-6">
              <p className="text-xs tracking-[0.2em] text-luxury-muted uppercase mb-4 font-sans">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    className="px-4 py-2 text-sm font-sans text-cream-700 border border-gold-500/15 hover:border-gold-500/50 hover:text-gold-500 transition-all duration-200 rounded-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
