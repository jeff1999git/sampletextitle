'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu } from 'lucide-react';

interface NavbarProps {
  onSearchOpen: () => void;
  onCartOpen: () => void;
  onMenuOpen: () => void;
  cartCount?: number;
}

const collections = [
  { label: 'Bridal Sarees', tag: 'New' },
  { label: 'Kanchipuram Silk', tag: '' },
  { label: 'Wedding Collection', tag: 'Hot' },
  { label: 'Party Wear', tag: '' },
  { label: 'Organza', tag: '' },
  { label: 'Linen', tag: '' },
  { label: 'Cotton Sarees', tag: '' },
  { label: 'Festival Collection', tag: 'New' },
];

const navLinks = ['New Arrivals', 'Best Sellers', 'Wedding Edit', 'About'];

export default function Navbar({ onSearchOpen, onCartOpen, onMenuOpen, cartCount = 2 }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setScrolled(y > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? 'bg-luxury-dark/95 backdrop-blur-xl border-b border-gold-500/10 py-3'
          : 'bg-transparent py-5'
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 2.5 }}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Mobile menu button */}
        <button
          onClick={onMenuOpen}
          className="lg:hidden text-cream-100 hover:text-gold-500 transition-colors"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        {/* Logo */}
        <a href="#" className="flex flex-col items-center">
          <span className="block text-[0.6rem] tracking-[0.35em] text-gold-500 uppercase font-sans mb-0.5">
            Est. 1924
          </span>
          <span className="font-serif text-xl md:text-2xl font-light tracking-[0.12em] text-cream-100 uppercase">
            Textile Name
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Collections with mega menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button className="text-sm font-sans font-light tracking-[0.1em] uppercase text-cream-200 hover:text-gold-500 transition-colors animated-underline">
              Collections
            </button>

            <AnimatedMegaMenu isOpen={megaOpen} collections={collections} />
          </div>

          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(' ', '-')}`}
              className="text-sm font-sans font-light tracking-[0.1em] uppercase text-cream-200 hover:text-gold-500 transition-colors animated-underline"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4 md:gap-5">
          <button
            onClick={onSearchOpen}
            aria-label="Search"
            className="text-cream-200 hover:text-gold-500 transition-colors"
          >
            <Search size={18} />
          </button>
          <button
            aria-label="Wishlist"
            className="hidden md:block text-cream-200 hover:text-gold-500 transition-colors"
          >
            <Heart size={18} />
          </button>
          <button
            onClick={onCartOpen}
            aria-label={`Cart (${cartCount})`}
            className="relative text-cream-200 hover:text-gold-500 transition-colors"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-gold-500 text-luxury-dark text-[9px] font-sans font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.header>
  );
}

function AnimatedMegaMenu({
  isOpen,
  collections,
}: {
  isOpen: boolean;
  collections: { label: string; tag: string }[];
}) {
  return (
    <motion.div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[480px] glass-card border border-gold-500/10 rounded-sm overflow-hidden"
      initial={{ opacity: 0, y: -8, pointerEvents: 'none' }}
      animate={isOpen ? { opacity: 1, y: 0, pointerEvents: 'auto' } : { opacity: 0, y: -8, pointerEvents: 'none' }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-2 grid grid-cols-2">
        {collections.map((c) => (
          <a
            key={c.label}
            href="#collections"
            className="flex items-center justify-between px-4 py-3 group hover:bg-gold-500/5 transition-colors rounded-sm"
          >
            <span className="text-sm font-sans text-cream-200 group-hover:text-gold-500 transition-colors">
              {c.label}
            </span>
            {c.tag && (
              <span className="text-[9px] font-sans tracking-[0.15em] uppercase bg-gold-500/20 text-gold-400 px-2 py-0.5 rounded-full">
                {c.tag}
              </span>
            )}
          </a>
        ))}
      </div>
      <div className="border-t border-gold-500/10 px-4 py-3 flex items-center justify-between">
        <span className="text-xs font-sans text-luxury-muted">View All Collections</span>
        <span className="text-xs text-gold-500">→</span>
      </div>
    </motion.div>
  );
}
