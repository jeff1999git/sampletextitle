'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Facebook, Youtube, Twitter, ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

const footerLinks = {
  Shop: ['New Arrivals', 'Best Sellers', 'Bridal Sarees', 'Party Wear', 'Sale'],
  Collections: ['Kanchipuram Silk', 'Banarasi', 'Organza', 'Linen', 'Cotton', 'Festival'],
  Support: ['Track Order', 'Returns & Exchange', 'Shipping Policy', 'Size Guide', 'FAQs'],
  Company: ['About Us', 'Our Artisans', 'Sustainability', 'Careers', 'Press'],
};

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <footer ref={ref} className="relative bg-[#050505] border-t border-gold-500/10 overflow-hidden">
      {/* Top gradient glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05),transparent)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Top CTA strip */}
        <motion.div
          className="py-10 border-b border-gold-500/8 flex flex-col md:flex-row items-center justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="font-serif text-2xl text-cream-100 font-light mb-1">
              Free Shipping on Orders above ₹5,000
            </p>
            <p className="text-sm font-sans text-luxury-muted">
              Nationwide delivery · Trusted by 50,000+ families
            </p>
          </div>
          <a href="#" className="btn-luxury btn-gold rounded-sm group flex-shrink-0">
            Shop Now
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Main footer columns */}
        <motion.div
          className="py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Brand column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="mb-5">
              <span className="block text-[0.6rem] tracking-[0.35em] text-gold-500 uppercase font-sans mb-1">Est. 1924</span>
              <span className="font-serif text-2xl font-light tracking-[0.12em] text-cream-100 uppercase">Textile Name</span>
            </div>
            <p className="text-sm font-sans font-light text-luxury-muted leading-relaxed mb-6">
              Weaving traditions of a century into every thread. Premium sarees and ethnic wear for every celebration.
            </p>

            {/* Contact */}
            <div className="space-y-3 mb-6">
              {[
                { icon: MapPin, text: '12, Silk Bazaar Road, Varanasi — 221001' },
                { icon: Phone, text: '+91 98765 43210' },
                { icon: Mail, text: 'care@textilename.in' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <Icon size={13} className="text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs font-sans text-luxury-muted">{text}</span>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-gold-500/15 flex items-center justify-center text-luxury-muted hover:text-gold-500 hover:border-gold-500/40 transition-all duration-200"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-sans tracking-[0.2em] uppercase text-gold-500 mb-5">{heading}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm font-sans font-light text-luxury-muted hover:text-cream-200 transition-colors animated-underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-gold-500/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-sans text-luxury-muted">
            © 2024 Textile Name. All rights reserved. Crafted with love in India.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs font-sans text-luxury-muted hover:text-cream-200 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
