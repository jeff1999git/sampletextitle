'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Shield, Gem, CreditCard, Truck, RotateCcw, Headphones
} from 'lucide-react';

const features = [
  {
    icon: Gem,
    title: 'Premium Quality',
    description: 'Every saree is hand-inspected by master weavers with 25+ years of expertise before reaching you.',
    gradient: 'from-[#1A1205] to-[#2A1E08]',
    iconColor: '#D4AF37',
  },
  {
    icon: Shield,
    title: 'Authentic Fabrics',
    description: 'GI-tagged, certified handlooms sourced directly from artisans in Varanasi, Kanchipuram, and Pochampally.',
    gradient: 'from-[#0A1A0A] to-[#102010]',
    iconColor: '#8FBF8F',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Bank-grade SSL encryption. Pay via UPI, net banking, cards, or EMI with zero additional charges.',
    gradient: 'from-[#08101A] to-[#101828]',
    iconColor: '#7EB8D4',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Express delivery in 2-4 days across India. Free shipping on orders above â‚¹5,000.',
    gradient: 'from-[#150A00] to-[#251500]',
    iconColor: '#E87820',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '15-day hassle-free return policy. If it\'s not perfect, we\'ll make it right â€” no questions asked.',
    gradient: 'from-[#1A0A0A] to-[#2A1010]',
    iconColor: '#E8A0A0',
  },
  {
    icon: Headphones,
    title: 'Expert Styling',
    description: 'Free one-on-one consultation with our fashion experts to find sarees that match your personality.',
    gradient: 'from-[#0A0A1A] to-[#10102A]',
    iconColor: '#B09FD4',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-luxury-dark" />

      {/* Gold grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(212,175,55,1) 1px, transparent 1px), linear-gradient(to right, rgba(212,175,55,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative max-w-[1300px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Our Promise</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-6">
            Why Choose <em>Textile Name</em>
          </h2>
          <span className="gold-line mx-auto block" />
        </motion.div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className={`relative rounded-sm overflow-hidden p-7 group cursor-default bg-gradient-to-br ${feature.gradient} border border-gold-500/8 hover:border-gold-500/20 transition-colors duration-400`}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -3 }}
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"
                  style={{ background: `radial-gradient(ellipse at 0% 100%, ${feature.iconColor}08, transparent 60%)` }}
                />

                {/* Icon */}
                <motion.div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-5"
                  style={{ background: `${feature.iconColor}12`, border: `1px solid ${feature.iconColor}20` }}
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  <Icon size={22} style={{ color: feature.iconColor }} />
                </motion.div>

                <h3 className="font-serif text-xl text-cream-100 font-light mb-3 group-hover:text-gold-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm font-sans font-light text-cream-700 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: `linear-gradient(to right, transparent, ${feature.iconColor}40, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p className="font-serif text-xl text-cream-700 font-light italic mb-6">
            "We don't just sell sarees. We preserve legacies."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Textile Name</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

