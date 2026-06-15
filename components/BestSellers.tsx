'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Heart, ShoppingBag, Eye, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Royal Kanchipuram Silk',
    category: 'Kanchipuram Silk',
    price: 18500,
    originalPrice: 24000,
    rating: 4.9,
    reviews: 284,
    gradient: 'from-[#2D0A0A] to-[#6B1A1A]',
    accentColor: '#D4AF37',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Banarasi Bridal Elegance',
    category: 'Bridal Sarees',
    price: 32000,
    originalPrice: 40000,
    rating: 5.0,
    reviews: 196,
    gradient: 'from-[#0A0820] to-[#1A1445]',
    accentColor: '#E8C96A',
    badge: 'New',
  },
  {
    id: 3,
    name: 'Midnight Organza Dream',
    category: 'Organza Collection',
    price: 9800,
    originalPrice: 12500,
    rating: 4.8,
    reviews: 342,
    gradient: 'from-[#0A0A0A] to-[#1E1E28]',
    accentColor: '#C9A84C',
    badge: 'Trending',
  },
  {
    id: 4,
    name: 'Heritage Linen Drape',
    category: 'Linen Collection',
    price: 6200,
    originalPrice: null,
    rating: 4.7,
    reviews: 158,
    gradient: 'from-[#0E0C08] to-[#201C14]',
    accentColor: '#C9B896',
    badge: null,
  },
  {
    id: 5,
    name: 'Festival Patola Silk',
    category: 'Festival Collection',
    price: 15800,
    originalPrice: 20000,
    rating: 4.9,
    reviews: 221,
    gradient: 'from-[#160800] to-[#3A1500]',
    accentColor: '#E87820',
    badge: 'Limited',
  },
  {
    id: 6,
    name: 'Pure Cotton Handloom',
    category: 'Cotton Sarees',
    price: 4500,
    originalPrice: null,
    rating: 4.6,
    reviews: 410,
    gradient: 'from-[#0A0A0A] to-[#1C1C1C]',
    accentColor: '#E8E0D0',
    badge: null,
  },
];

export default function BestSellers() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [wishlisted, setWishlisted] = useState<Set<number>>(new Set());

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="best-sellers" className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-dark via-[#0D0D0D] to-luxury-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(212,175,55,0.03),transparent)]" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs tracking-[0.3em] text-gold-500 uppercase font-sans">Most Loved</span>
            <h2 className="heading-lg text-cream-100 mt-3">
              Best <em>Sellers</em>
            </h2>
          </motion.div>

          {/* Arrow controls */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-gold-500/20 flex items-center justify-center text-cream-700 hover:text-gold-500 hover:border-gold-500/50 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-gold-500/20 flex items-center justify-center text-cream-700 hover:text-gold-500 hover:border-gold-500/50 transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* Carousel */}
        <div className="fade-mask-x">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                className="flex-shrink-0 w-[72vw] max-w-[288px] sm:w-72 md:w-80 group"
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              >
                {/* Product image area */}
                <div
                  className="relative rounded-sm overflow-hidden mb-4"
                  style={{ aspectRatio: '3/4' }}
                >
                  {/* Gradient bg */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} group-hover:scale-105 transition-transform duration-700`} />

                  {/* Pattern */}
                  <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, ${product.accentColor}30 0px, ${product.accentColor}30 1px, transparent 1px, transparent 10px)`,
                    }}
                  />

                  {/* Decorative */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border opacity-10" style={{ borderColor: product.accentColor }} />
                    <div className="absolute w-20 h-20 rotate-45 border opacity-8" style={{ borderColor: product.accentColor }} />
                  </div>

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className="text-[9px] font-sans tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
                        style={{ background: `${product.accentColor}22`, color: product.accentColor, border: `1px solid ${product.accentColor}35` }}
                      >
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Wishlist */}
                  <button
                    onClick={() => setWishlisted((prev) => {
                      const next = new Set(prev);
                      next.has(product.id) ? next.delete(product.id) : next.add(product.id);
                      return next;
                    })}
                    className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-cream-700 hover:text-red-400 transition-colors"
                  >
                    <Heart size={14} fill={wishlisted.has(product.id) ? '#f87171' : 'none'} className={wishlisted.has(product.id) ? 'text-red-400' : ''} />
                  </button>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 product-overlay opacity-0 group-hover:opacity-100" />

                  {/* Quick action buttons */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 py-2.5 text-[11px] font-sans tracking-[0.1em] uppercase bg-black/70 backdrop-blur-sm border border-gold-500/30 text-cream-100 hover:bg-gold-500 hover:text-luxury-dark hover:border-gold-500 transition-all duration-200 rounded-sm">
                        <ShoppingBag size={12} />
                        Add to Cart
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center bg-black/70 backdrop-blur-sm border border-gold-500/30 text-cream-200 hover:text-gold-500 hover:border-gold-500/60 transition-all duration-200 rounded-sm">
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product info */}
                <div className="min-w-0">
                  <p className="text-xs font-sans text-luxury-muted tracking-[0.12em] uppercase mb-1 truncate">{product.category}</p>
                  <h3 className="font-serif text-base md:text-lg text-cream-100 font-light mb-2 group-hover:text-gold-400 transition-colors leading-snug">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={10} fill="#D4AF37" className="text-gold-500" />
                      ))}
                    </div>
                    <span className="text-xs font-sans text-luxury-muted">({product.reviews})</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3">
                    <span className="font-sans font-medium text-cream-100">
                      â‚¹{product.price.toLocaleString('en-IN')}
                    </span>
                    {product.originalPrice && (
                      <span className="font-sans text-sm text-luxury-muted line-through">
                        â‚¹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

