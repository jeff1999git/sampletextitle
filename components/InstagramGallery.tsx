'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

const posts = [
  { id: 1, gradient: 'from-[#2A0808] to-[#5A1010]', likes: '2.4K', comments: '89', accent: '#D4AF37', span: 'sm:col-span-1 sm:row-span-2' },
  { id: 2, gradient: 'from-[#0A0800] to-[#3A2000]', likes: '1.8K', comments: '64', accent: '#E8C96A', span: '' },
  { id: 3, gradient: 'from-[#080510] to-[#181040]', likes: '3.1K', comments: '112', accent: '#9B7FD4', span: '' },
  { id: 4, gradient: 'from-[#0A1A0A] to-[#182818]', likes: '987', comments: '43', accent: '#8FBF8F', span: '' },
  { id: 5, gradient: 'from-[#150800] to-[#3A1500]', likes: '2.7K', comments: '98', accent: '#E87820', span: 'sm:col-span-1 sm:row-span-2' },
  { id: 6, gradient: 'from-[#0A0A05] to-[#202015]', likes: '1.4K', comments: '56', accent: '#D4C87A', span: '' },
  { id: 7, gradient: 'from-[#1A0808] to-[#2A1010]', likes: '4.2K', comments: '167', accent: '#E8A0A0', span: '' },
  { id: 8, gradient: 'from-[#080A1A] to-[#10182A]', likes: '1.1K', comments: '41', accent: '#7EB8D4', span: '' },
  { id: 9, gradient: 'from-[#100A00] to-[#302000]', likes: '2.9K', comments: '103', accent: '#D4AF37', span: '' },
];

export default function InstagramGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark via-luxury-surface to-luxury-dark" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Follow the Journey</span>
          <h2 className="heading-lg text-cream-100 mt-4 mb-4">
            <em>@textilename</em> on Instagram
          </h2>
          <p className="text-sm font-sans text-luxury-muted mb-6">
            Join 280K+ saree lovers celebrating elegance every day
          </p>
          <span className="gold-line mx-auto block" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 auto-rows-[150px] sm:auto-rows-[180px] md:auto-rows-[200px]">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              className={`relative rounded-sm overflow-hidden group cursor-pointer ${post.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              {/* Image bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} group-hover:scale-110 transition-transform duration-700`} />

              {/* Pattern */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, ${post.accent}40 0px, transparent 1px, transparent 7px)`,
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300" />

              {/* Content on hover */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Instagram size={20} className="text-cream-100" />
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <Heart size={14} fill="white" className="text-cream-100" />
                    <span className="text-xs font-sans text-cream-100 font-medium">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageCircle size={14} className="text-cream-100" />
                    <span className="text-xs font-sans text-cream-100 font-medium">{post.comments}</span>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div
                className="absolute bottom-3 right-3 w-5 h-5 rounded-full opacity-20"
                style={{ background: post.accent }}
              />
            </motion.div>
          ))}
        </div>

        {/* Follow CTA */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 btn-luxury btn-outline rounded-sm group"
          >
            <Instagram size={16} className="group-hover:text-gold-500 transition-colors" />
            Follow @TextileName
          </a>
        </motion.div>
      </div>
    </section>
  );
}
