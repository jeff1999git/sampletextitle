'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    id: 1,
    name: 'Bridal Sarees',
    count: '240+ Styles',
    gradient: 'from-[#1A0505] via-[#4A0A0A] to-[#6B1A1A]',
    accent: '#D4AF37',
    tag: 'New Season',
  },
  {
    id: 2,
    name: 'Kanchipuram Silk',
    count: '185+ Styles',
    gradient: 'from-[#0A0800] via-[#3A2200] to-[#6B4500]',
    accent: '#E8C96A',
    tag: 'Heritage',
  },
  {
    id: 3,
    name: 'Wedding Collection',
    count: '320+ Styles',
    gradient: 'from-[#0A0505] via-[#3A0A0A] to-[#5A1010]',
    accent: '#C9A84C',
    tag: 'Bestseller',
  },
  {
    id: 4,
    name: 'Party Wear',
    count: '160+ Styles',
    gradient: 'from-[#08080F] via-[#181830] to-[#242448]',
    accent: '#D4AF37',
    tag: 'Trending',
  },
  {
    id: 5,
    name: 'Organza',
    count: '95+ Styles',
    gradient: 'from-[#0A0A0A] via-[#181818] to-[#252520]',
    accent: '#F0CC4E',
    tag: 'Lightweight',
  },
  {
    id: 6,
    name: 'Linen Collection',
    count: '110+ Styles',
    gradient: 'from-[#08080A] via-[#151410] to-[#221E14]',
    accent: '#C9B896',
    tag: 'Everyday',
  },
  {
    id: 7,
    name: 'Cotton Sarees',
    count: '200+ Styles',
    gradient: 'from-[#0A0A0A] via-[#141414] to-[#1E1C18]',
    accent: '#E8E0D0',
    tag: 'Comfort',
  },
  {
    id: 8,
    name: 'Festival Collection',
    count: '145+ Styles',
    gradient: 'from-[#0A0500] via-[#2A0F00] to-[#4A1800]',
    accent: '#E87820',
    tag: 'Festive',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function FeaturedCollections() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} id="collections" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-luxury-dark" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Curated For You</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-6">
            Featured <em>Collections</em>
          </h2>
          <span className="gold-line mx-auto block" />
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {collections.map((col) => (
            <motion.a
              key={col.id}
              href="#"
              className="group relative rounded-sm overflow-hidden cursor-pointer"
              variants={cardVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              style={{ aspectRatio: '3/4' }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${col.gradient} transition-transform duration-700 group-hover:scale-105`} />

              {/* Woven pattern overlay */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, ${col.accent}20 0px, ${col.accent}20 1px, transparent 1px, transparent 8px), repeating-linear-gradient(-45deg, ${col.accent}20 0px, ${col.accent}20 1px, transparent 1px, transparent 8px)`,
                }}
              />

              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at 50% 100%, ${col.accent}15, transparent 60%)` }}
              />

              {/* Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  className="text-[9px] font-sans tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
                  style={{ background: `${col.accent}20`, color: col.accent, border: `1px solid ${col.accent}30` }}
                >
                  {col.tag}
                </span>
              </div>

              {/* Decorative element */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                style={{ borderColor: col.accent }}
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rotate-45 border opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                style={{ borderColor: col.accent }}
              />

              {/* Content reveal */}
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="text-[10px] font-sans tracking-[0.2em] uppercase mb-1.5" style={{ color: col.accent }}>
                    {col.count}
                  </p>
                  <h3 className="font-serif text-lg md:text-xl font-light text-cream-100 leading-tight mb-3">
                    {col.name}
                  </h3>
                  <div
                    className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300 delay-75"
                    style={{ color: col.accent }}
                  >
                    <span>Explore</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>

              {/* Border glow on hover */}
              <div
                className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ boxShadow: `inset 0 0 0 1px ${col.accent}25` }}
              />
            </motion.a>
          ))}
        </motion.div>

        {/* View all button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <a href="#" className="btn-luxury btn-outline rounded-sm group">
            View All Collections
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

