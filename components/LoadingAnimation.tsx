'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingAnimation() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-luxury-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          {/* Decorative rings */}
          <motion.div
            className="absolute w-64 h-64 rounded-full border border-gold-500/10"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.div
            className="absolute w-48 h-48 rounded-full border border-gold-500/15"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
          />

          {/* Logo mark */}
          <motion.div
            className="relative flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            {/* Ornament */}
            <motion.div
              className="flex items-center gap-3 mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold-500" />
              <div className="w-2 h-2 rotate-45 bg-gold-500" />
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold-500" />
            </motion.div>

            <motion.h1
              className="font-serif text-4xl font-light tracking-[0.2em] gold-shimmer uppercase"
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.2em' }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Textile Name
            </motion.h1>

            <motion.p
              className="text-xs tracking-[0.3em] text-cream-700 uppercase font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Since 1924
            </motion.p>

            {/* Loading bar */}
            <motion.div className="mt-8 w-48 h-px bg-luxury-border overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.4 }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
