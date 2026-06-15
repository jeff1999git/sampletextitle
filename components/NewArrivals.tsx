'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Heart, ShoppingBag } from 'lucide-react';

const filters = ['All', 'Bridal', 'Silk', 'Cotton', 'Festive', 'Party Wear'];

const items = [
  { id: 1, name: 'Crimson Zari Bridal', category: 'Bridal', price: 28500, gradient: 'from-[#2A0505] to-[#5A1010]', accent: '#D4AF37', height: 'h-72' },
  { id: 2, name: 'Pearl Kanchipuram', category: 'Silk', price: 16800, gradient: 'from-[#0A0A0A] to-[#3A3020]', accent: '#E8C96A', height: 'h-52' },
  { id: 3, name: 'Sage Linen Drape', category: 'Cotton', price: 5200, gradient: 'from-[#080A08] to-[#182018]', accent: '#C9B896', height: 'h-64' },
  { id: 4, name: 'Saffron Festival', category: 'Festive', price: 12400, gradient: 'from-[#150800] to-[#3A1800]', accent: '#E87820', height: 'h-56' },
  { id: 5, name: 'Midnight Party Silk', category: 'Party Wear', price: 9600, gradient: 'from-[#080510] to-[#181040]', accent: '#9B7FD4', height: 'h-80' },
  { id: 6, name: 'Ivory Organza', category: 'Bridal', price: 22000, gradient: 'from-[#0A0A0A] to-[#202020]', accent: '#F0CC4E', height: 'h-60' },
  { id: 7, name: 'Coral Cotton Weave', category: 'Cotton', price: 3800, gradient: 'from-[#100808] to-[#251818]', accent: '#D4967A', height: 'h-48' },
  { id: 8, name: 'Sapphire Party Wear', category: 'Party Wear', price: 11200, gradient: 'from-[#050810] to-[#101830]', accent: '#7EB8D4', height: 'h-72' },
  { id: 9, name: 'Turmeric Festive Silk', category: 'Festive', price: 14500, gradient: 'from-[#100A00] to-[#302000]', accent: '#D4AF37', height: 'h-56' },
  { id: 10, name: 'Rose Gold Bridal', category: 'Bridal', price: 34000, gradient: 'from-[#180808] to-[#3A1A1A]', accent: '#E8A0A0', height: 'h-64' },
  { id: 11, name: 'Forest Green Linen', category: 'Cotton', price: 4600, gradient: 'from-[#060A06] to-[#142014]', accent: '#8FBF8F', height: 'h-52' },
  { id: 12, name: 'Pure Mysore Silk', category: 'Silk', price: 19800, gradient: 'from-[#0A0A05] to-[#252515]', accent: '#D4C87A', height: 'h-80' },
];

export default function NewArrivals() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('All');
  const [wishlisted, setWishlisted] = useState<Set<number>>(new Set());

  const filtered = activeFilter === 'All' ? items : items.filter((i) => i.category === activeFilter);

  return (
    <section ref={sectionRef} id="new-arrivals" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-luxury-dark" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Just Arrived</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-6">
            New <em>Arrivals</em>
          </h2>
          <span className="gold-line mx-auto block" />
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 text-xs font-sans tracking-[0.15em] uppercase rounded-sm transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gold-500 text-luxury-dark'
                  : 'border border-gold-500/15 text-cream-700 hover:border-gold-500/40 hover:text-cream-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4"
            layout
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className="break-inside-avoid mb-4 group relative rounded-sm overflow-hidden cursor-pointer"
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <div
                  className={`relative ${item.height} bg-gradient-to-br ${item.gradient} group-hover:scale-105 transition-transform duration-700`}
                >
                  {/* Pattern */}
                  <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                      backgroundImage: `repeating-linear-gradient(60deg, ${item.accent}30 0px, transparent 1px, transparent 7px)`,
                    }}
                  />

                  {/* Wishlist */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setWishlisted((prev) => {
                        const next = new Set(prev);
                        next.has(item.id) ? next.delete(item.id) : next.add(item.id);
                        return next;
                      });
                    }}
                    className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-cream-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Heart size={12} fill={wishlisted.has(item.id) ? '#f87171' : 'none'} className={wishlisted.has(item.id) ? 'text-red-400' : ''} />
                  </button>

                  {/* Category tag */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-[8px] font-sans tracking-[0.18em] uppercase px-2 py-0.5 rounded-full"
                      style={{ background: `${item.accent}18`, color: item.accent, border: `1px solid ${item.accent}25` }}
                    >
                      {item.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Hover content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="font-serif text-sm text-cream-100 mb-1">{item.name}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans text-gold-400">â‚¹{item.price.toLocaleString('en-IN')}</span>
                      <button className="w-7 h-7 rounded-full bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 hover:bg-gold-500 hover:text-luxury-dark transition-all duration-200">
                        <ShoppingBag size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <button className="btn-luxury btn-outline rounded-sm">
            Load More Arrivals
          </button>
        </motion.div>
      </div>
    </section>
  );
}

