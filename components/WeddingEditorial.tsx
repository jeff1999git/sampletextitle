'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const editorialPieces = [
  {
    title: 'The Bride\'s Silhouette',
    subtitle: 'Banarasi Bridal',
    description: 'Draped in heirloom Banarasi silk, every fold tells a story of devotion and grace.',
    gradient: 'from-[#0A0205] via-[#2A0808] to-[#4A1010]',
    span: 'md:row-span-2',
    accentColor: '#D4AF37',
  },
  {
    title: 'Golden Hour',
    subtitle: 'Kanchipuram Collection',
    description: 'Pure silk woven with zari threads that catch the evening light.',
    gradient: 'from-[#0A0800] via-[#2A1A00] to-[#5A3800]',
    span: '',
    accentColor: '#E8C96A',
  },
  {
    title: 'Ceremony Edit',
    subtitle: 'Wedding Sarees',
    description: 'Curated for your most sacred moments.',
    gradient: 'from-[#080510] via-[#1A1035] to-[#2A1A55]',
    span: '',
    accentColor: '#C9A84C',
  },
];

export default function WeddingEditorial() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section ref={sectionRef} id="wedding" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#050205] via-[#0A0505] to-[#0A0A05]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_80%,rgba(139,26,26,0.12),transparent)]" />
      </motion.div>

      {/* Decorative horizontal lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          className="mb-14 max-w-xl"
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Wedding Edit</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-4 leading-tight">
            Curated for Your Most{' '}
            <em className="text-gold-500">Memorable</em>{' '}
            Moments
          </h2>
          <span className="gold-line ml-0 block" />
        </motion.div>

        {/* Editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 auto-rows-[260px] md:auto-rows-[300px]">
          {editorialPieces.map((piece, i) => (
            <motion.a
              key={piece.title}
              href="#"
              className={`relative rounded-sm overflow-hidden cursor-pointer group ${piece.span}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
            >
              {/* Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${piece.gradient} group-hover:scale-105 transition-transform duration-700`} />

              {/* Textured overlay */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: `repeating-linear-gradient(135deg, ${piece.accentColor}40 0px, transparent 1px, transparent 8px)`,
                }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse at 30% 100%, ${piece.accentColor}12, transparent 60%)` }}
              />

              {/* Magazine-style content */}
              <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-8">
                {/* Top label */}
                <div>
                  <span
                    className="text-[9px] font-sans tracking-[0.3em] uppercase"
                    style={{ color: piece.accentColor }}
                  >
                    {piece.subtitle}
                  </span>
                </div>

                {/* Bottom content */}
                <div>
                  <h3
                    className="font-serif text-2xl md:text-3xl font-light text-cream-100 mb-3 leading-tight"
                    style={i === 0 ? { fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' } : {}}
                  >
                    {piece.title}
                  </h3>
                  <p className="text-sm font-sans font-light text-cream-700 mb-4 leading-relaxed max-w-xs">
                    {piece.description}
                  </p>

                  <div
                    className="flex items-center gap-2 text-xs font-sans uppercase tracking-wider opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300"
                    style={{ color: piece.accentColor }}
                  >
                    <span>Discover</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </div>

              {/* Corner ornament — desktop only to avoid CSS artefact on mobile */}
              <div
                className="hidden md:block absolute top-5 right-5 w-8 h-8 opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                style={{
                  backgroundImage: `linear-gradient(45deg, ${piece.accentColor} 1px, transparent 1px, transparent calc(50% - 0.5px), ${piece.accentColor} calc(50% - 0.5px), ${piece.accentColor} calc(50% + 0.5px), transparent calc(50% + 0.5px), transparent calc(100% - 1px), ${piece.accentColor} calc(100% - 1px)), linear-gradient(-45deg, ${piece.accentColor} 1px, transparent 1px, transparent calc(50% - 0.5px), ${piece.accentColor} calc(50% - 0.5px), ${piece.accentColor} calc(50% + 0.5px), transparent calc(50% + 0.5px), transparent calc(100% - 1px), ${piece.accentColor} calc(100% - 1px))`,
                }}
              />

              {/* Border */}
              <div
                className="absolute inset-0 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ boxShadow: `inset 0 0 0 1px ${piece.accentColor}20` }}
              />
            </motion.a>
          ))}
        </div>

        {/* Editorial CTA */}
        <motion.div
          className="mt-8 md:mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 p-6 md:p-8 glass-card rounded-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div>
            <p className="font-serif text-2xl text-cream-100 font-light mb-1">
              Personalised Bridal Consultation
            </p>
            <p className="text-sm font-sans text-cream-700">
              Let our stylists help you find the perfect wedding saree — complimentary for all brides.
            </p>
          </div>
          <a href="#" className="btn-luxury btn-gold rounded-sm whitespace-nowrap group flex-shrink-0">
            Book Appointment
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
