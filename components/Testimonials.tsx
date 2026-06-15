'use client';

import { motion, useInView, useAnimationFrame } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'My wedding saree from Textile Name was absolutely breathtaking. The quality of the Kanchipuram silk surpassed every expectation. I felt like royalty on my special day.',
    rating: 5,
    occasion: 'Bridal Saree',
    initials: 'PS',
    bgColor: '#2A1A0A',
  },
  {
    id: 2,
    name: 'Meera Krishnan',
    location: 'Chennai',
    text: 'The heritage and craftsmanship is evident in every thread. I\'ve bought three sarees from Textile Name and each one is a masterpiece. Delivery was prompt and packaging luxurious.',
    rating: 5,
    occasion: 'Kanchipuram Collection',
    initials: 'MK',
    bgColor: '#1A0A1A',
  },
  {
    id: 3,
    name: 'Anjali Patel',
    location: 'Ahmedabad',
    text: 'The festival collection is stunning. I purchased the Patola silk for Navratri and received compliments throughout. The customer service team was extremely helpful.',
    rating: 5,
    occasion: 'Festival Collection',
    initials: 'AP',
    bgColor: '#1A1A0A',
  },
  {
    id: 4,
    name: 'Kavitha Reddy',
    location: 'Hyderabad',
    text: 'I was nervous buying such an expensive saree online, but Textile Name completely won my trust. The Banarasi bridal saree is beyond beautiful â€” worth every rupee.',
    rating: 5,
    occasion: 'Bridal Banarasi',
    initials: 'KR',
    bgColor: '#0A1A1A',
  },
  {
    id: 5,
    name: 'Deepa Nair',
    location: 'Kochi',
    text: 'The linen collection is perfect for everyday luxury. Light, elegant, and incredibly well-crafted. I\'ve been recommending Textile Name to all my friends and family.',
    rating: 5,
    occasion: 'Linen Collection',
    initials: 'DN',
    bgColor: '#0A1510',
  },
  {
    id: 6,
    name: 'Sunita Verma',
    location: 'Delhi',
    text: 'Attended a destination wedding in their organza party wear. I was stopped countless times for where I bought it. The drape, the sheen, the zari work â€” flawless!',
    rating: 5,
    occasion: 'Organza Party Wear',
    initials: 'SV',
    bgColor: '#1A0A0A',
  },
];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="flex-shrink-0 w-[85vw] max-w-[320px] sm:w-80 md:w-96 glass-card rounded-sm p-5 sm:p-7 hover:border-gold-500/25 transition-colors duration-300 mx-2 sm:mx-3">
      {/* Quote icon */}
      <Quote size={24} className="text-gold-500/40 mb-4" />

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={12} fill="#D4AF37" className="text-gold-500" />
        ))}
      </div>

      {/* Text */}
      <p className="font-sans font-light text-sm text-cream-700 leading-relaxed mb-6">
        &ldquo;{t.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-sans font-medium text-gold-400"
          style={{ background: t.bgColor, border: '1px solid rgba(212,175,55,0.2)' }}
        >
          {t.initials}
        </div>
        <div>
          <p className="font-serif text-base text-cream-100">{t.name}</p>
          <p className="text-xs font-sans text-luxury-muted">
            {t.location} &nbsp;Â·&nbsp; {t.occasion}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const xOffset = useRef(0);
  const [paused, setPaused] = useState(false);

  useAnimationFrame((_, delta) => {
    if (!trackRef.current || paused) return;
    const speed = 0.04;
    xOffset.current -= delta * speed;
    const totalWidth = trackRef.current.scrollWidth / 2;
    if (Math.abs(xOffset.current) >= totalWidth) xOffset.current = 0;
    trackRef.current.style.transform = `translateX(${xOffset.current}px)`;
  });

  const doubled = [...testimonials, ...testimonials];

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark via-luxury-surface to-luxury-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(212,175,55,0.03),transparent)]" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 mb-14">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Voices of Trust</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-6">
            What Our <em>Customers</em> Say
          </h2>
          <span className="gold-line mx-auto block" />
        </motion.div>
      </div>

      {/* Auto-scroll track */}
      <motion.div
        className="relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div ref={trackRef} className="flex" style={{ willChange: 'transform' }}>
          {doubled.map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} t={t} />
          ))}
        </div>

        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-luxury-dark to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-luxury-dark to-transparent pointer-events-none" />
      </motion.div>

      {/* Trust badges */}
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10 mt-14">
        <motion.div
          className="grid grid-cols-3 gap-4 md:gap-6 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '50K+', label: 'Happy Customers' },
            { value: '99%', label: 'Recommend Us' },
          ].map((badge) => (
            <div key={badge.label} className="text-center">
              <div className="font-serif text-2xl text-gold-500 font-light">{badge.value}</div>
              <div className="text-xs font-sans text-luxury-muted mt-1 tracking-wider">{badge.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

