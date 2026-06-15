'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { value: 100, suffix: '+', label: 'Years of Craftsmanship', sub: 'Est. 1924' },
  { value: 50000, suffix: '+', label: 'Happy Customers', sub: 'Across India' },
  { value: 10000, suffix: '+', label: 'Unique Designs', sub: 'Hand-curated' },
  { value: 28, suffix: '', label: 'States Delivered', sub: 'Pan-India' },
];

const timeline = [
  { year: '1924', title: 'The Beginning', text: 'Founded in Varanasi with a single loom and an unwavering passion for silk craftsmanship.' },
  { year: '1952', title: 'Royal Patronage', text: 'Earned the patronage of royal households, weaving the finest Banarasi silks for maharanis.' },
  { year: '1985', title: 'National Award', text: 'Received the National Award for Handloom Excellence, recognising 60 years of artisanal mastery.' },
  { year: '2001', title: 'Pan-India Reach', text: 'Expanded to 15 cities, bringing heritage textiles to brides across the country.' },
  { year: '2024', title: 'Centennial Legacy', text: 'Celebrating 100 years of weaving dreams — now serving 50,000+ families worldwide.' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  const display = target >= 1000 ? `${Math.floor(count / 1000)}K` : count.toString();

  return (
    <div ref={ref} className="font-serif text-4xl md:text-5xl font-light text-gold-500">
      {display}{suffix}
    </div>
  );
}

export default function Heritage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} id="heritage" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark via-luxury-surface to-luxury-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(139,26,26,0.06),transparent)]" />

      {/* Decorative vertical lines */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/10 to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/10 to-transparent" />

      <div className="relative max-w-[1300px] mx-auto px-6 lg:px-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-10 md:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Our Story</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-6">
            A Legacy of <em>Elegance</em>
          </h2>
          <span className="gold-line mx-auto block" />
          <p className="mt-6 text-base font-sans font-light text-cream-700 max-w-2xl mx-auto leading-relaxed">
            For over a century, Textile Name has been the guardian of India's most treasured weaving
            traditions — pairing age-old artisanal techniques with the refined tastes of modern brides.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-12 md:mb-20 lg:mb-28">
          {/* Centre spine — desktop only */}
          <motion.div
            className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/30 to-transparent hidden md:block"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, transformOrigin: 'top' }}
          />

          {/* Mobile left spine */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/20 to-transparent md:hidden" />

          <div className="space-y-4 md:space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className={`relative flex items-start gap-0 md:items-center md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              >
                {/* Mobile dot on left spine */}
                <div className="md:hidden flex-shrink-0 mt-6 ml-2.5 mr-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold-500 shadow-[0_0_8px_rgba(212,175,55,0.5)]" />
                </div>

                {/* Content */}
                <div className={`flex-1 min-w-0 md:w-[calc(50%-2rem)] md:flex-none ${i % 2 === 0 ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'}`}>
                  <div className="glass-card rounded-sm p-5 md:p-6 hover:border-gold-500/25 transition-colors duration-300 group">
                    <div className="font-serif text-xl md:text-2xl text-gold-500 font-light mb-1.5 italic">{item.year}</div>
                    <h3 className="font-serif text-base md:text-lg text-cream-100 mb-2">{item.title}</h3>
                    <p className="text-sm font-sans font-light text-cream-700 leading-relaxed">{item.text}</p>
                  </div>
                </div>

                {/* Centre dot — desktop only */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gold-500 ring-4 ring-luxury-dark shadow-[0_0_12px_rgba(212,175,55,0.5)]" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 glass-card rounded-sm group hover:border-gold-500/25 transition-colors duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="font-sans text-sm text-cream-200 mt-2">{stat.label}</p>
              <p className="font-sans text-xs text-luxury-muted mt-1 tracking-wider">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
