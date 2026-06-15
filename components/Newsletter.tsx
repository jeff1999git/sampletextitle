'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      {/* Rich background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0505] via-[#0F0808] to-[#0A0A05]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(139,26,26,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_50%,rgba(212,175,55,0.06),transparent)]" />

      {/* Horizontal top and bottom accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/25 to-transparent" />

      {/* Ornamental corners */}
      {['top-6 left-6', 'top-6 right-6', 'bottom-6 left-6', 'bottom-6 right-6'].map((pos) => (
        <div
          key={pos}
          className={`absolute ${pos} w-12 h-12 opacity-20 pointer-events-none hidden md:block`}
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.6) 1px, transparent 1px), linear-gradient(to right, rgba(212,175,55,0.6) 1px, transparent 1px)',
            backgroundSize: '12px 12px',
          }}
        />
      ))}

      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-6 h-px bg-gold-500" />
            <span className="text-xs tracking-[0.35em] text-gold-500 uppercase font-sans">Exclusive Access</span>
            <div className="w-6 h-px bg-gold-500" />
          </div>

          <h2 className="heading-lg text-cream-100 mb-4">
            Join the <em>Inner Circle</em>
          </h2>
          <p className="text-base font-sans font-light text-cream-700 mb-10 leading-relaxed">
            Be the first to explore new collections, receive styling inspiration,
            and unlock member-only discounts â€” delivered with the elegance you deserve.
          </p>

          {/* Perks */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            {['Early Access to Collections', '10% Welcome Discount', 'Styling Lookbooks', 'Private Sale Invites'].map((perk) => (
              <div key={perk} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                  <Check size={9} className="text-gold-400" />
                </div>
                <span className="text-xs font-sans text-cream-700">{perk}</span>
              </div>
            ))}
          </div>

          {/* Form */}
          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-luxury-card border border-gold-500/20 rounded-sm px-5 py-4 text-sm font-sans text-cream-100 placeholder-luxury-muted focus:outline-none focus:border-gold-500/50 transition-colors"
              />
              <button
                type="submit"
                className="btn-luxury btn-gold rounded-sm whitespace-nowrap group flex-shrink-0"
              >
                Subscribe
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.form>
          ) : (
            <motion.div
              className="flex flex-col items-center gap-4 py-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                <Check size={24} className="text-gold-400" />
              </div>
              <p className="font-serif text-xl text-cream-100">Welcome to the Inner Circle</p>
              <p className="text-sm font-sans text-cream-700">
                Your 10% welcome discount is on its way to {email}
              </p>
            </motion.div>
          )}

          <p className="text-xs font-sans text-luxury-muted mt-5">
            No spam, ever. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

