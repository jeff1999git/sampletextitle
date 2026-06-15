'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const floatingElements = [
  { top: '15%', left: '8%', size: 120, delay: 0, duration: 7 },
  { top: '70%', left: '5%', size: 80, delay: 1.5, duration: 9 },
  { top: '20%', right: '6%', size: 100, delay: 0.8, duration: 8 },
  { top: '60%', right: '8%', size: 60, delay: 2, duration: 6 },
  { top: '45%', left: '3%', size: 40, delay: 1, duration: 10 },
];

const headlineWords = ['Timeless', 'Elegance', 'Woven', 'Into', 'Every', 'Thread'];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 2.8 } },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -20 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section ref={containerRef} className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* Background layers */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        {/* Deep gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050205] via-[#0A0505] via-40% to-[#0A0A05]" />
        {/* Maroon radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(139,26,26,0.25),transparent)]" />
        {/* Gold top glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_-10%,rgba(212,175,55,0.08),transparent)]" />
        {/* Subtle noise texture via repeated gradient */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(212,175,55,0.3) 2px,rgba(212,175,55,0.3) 3px)',
            backgroundSize: '100% 6px',
          }}
        />
      </motion.div>

      {/* Floating decorative rings */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-gold-500/8 pointer-events-none"
          style={{
            width: el.size,
            height: el.size,
            top: el.top,
            left: 'left' in el ? el.left : 'auto',
            right: 'right' in el ? (el as { right: string }).right : 'auto',
          }}
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: el.duration * 5, repeat: Infinity, ease: 'linear', delay: el.delay }}
        />
      ))}

      {/* Floating fabric diamond shapes */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`diamond-${i}`}
          className="absolute w-3 h-3 rotate-45 bg-gold-500/20 rounded-sm pointer-events-none"
          style={{
            top: `${25 + i * 25}%`,
            left: `${10 + i * 5}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`diamond-r-${i}`}
          className="absolute w-2 h-2 rotate-45 bg-maroon-500/30 rounded-sm pointer-events-none"
          style={{
            top: `${30 + i * 20}%`,
            right: `${12 + i * 4}%`,
          }}
          animate={{ y: [0, -15, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 1.2 }}
        />
      ))}

      {/* Vertical gold line decorations */}
      <div className="absolute left-10 top-1/4 h-32 w-px bg-gradient-to-b from-transparent via-gold-500/30 to-transparent hidden lg:block" />
      <div className="absolute right-10 top-1/3 h-24 w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent hidden lg:block" />

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        style={{ y: textY, opacity }}
      >
        {/* Pre-headline badge */}
        <motion.div
          className="inline-flex items-center gap-2 sm:gap-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.8 }}
        >
          <div className="hidden sm:block w-8 h-px bg-gradient-to-r from-transparent to-gold-500" />
          <span className="text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.35em] text-gold-500 uppercase font-sans font-light whitespace-nowrap">
            Est. 1924 &nbsp;·&nbsp; Heritage of Excellence
          </span>
          <div className="hidden sm:block w-8 h-px bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Main headline — stagger words */}
        <motion.h1
          className="font-serif font-light text-cream-100 mb-6"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)', lineHeight: 1.05, letterSpacing: '-0.02em', perspective: '1000px' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {headlineWords.map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block mr-[0.25em] ${i === 1 || i === 5 ? 'italic text-gold-500' : ''}`}
              variants={wordVariants}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base md:text-lg font-sans font-light text-cream-700 max-w-xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 3.6 }}
        >
          Discover exquisite sarees and ethnic wear crafted for every celebration.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 3.8 }}
        >
          <a href="#collections" className="btn-luxury btn-gold rounded-sm group">
            Explore Collection
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#wedding" className="btn-luxury btn-outline rounded-sm">
            Shop Wedding Sarees
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="flex items-center justify-center gap-8 md:gap-12 mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4.2 }}
        >
          {[
            { value: '100+', label: 'Years' },
            { value: '50K+', label: 'Customers' },
            { value: '10K+', label: 'Designs' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-2xl md:text-3xl text-gold-500 font-light">{stat.value}</div>
              <div className="text-xs tracking-[0.15em] text-luxury-muted uppercase font-sans mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-luxury-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.5, duration: 0.8 }}
      >
        <span className="text-[10px] tracking-[0.25em] uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>

      {/* Bottom luxury divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
    </section>
  );
}
