'use client';

import { useState } from 'react';
import LoadingAnimation from '@/components/LoadingAnimation';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Heritage from '@/components/Heritage';
import FeaturedCollections from '@/components/FeaturedCollections';
import BestSellers from '@/components/BestSellers';
import WeddingEditorial from '@/components/WeddingEditorial';
import NewArrivals from '@/components/NewArrivals';
import Testimonials from '@/components/Testimonials';
import WhyChooseUs from '@/components/WhyChooseUs';
import InstagramGallery from '@/components/InstagramGallery';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import ScrollVideoSection from '@/components/ScrollVideoSection';
import SearchModal from '@/components/SearchModal';
import CartDrawer from '@/components/CartDrawer';
import MobileNav from '@/components/MobileNav';

export default function Home() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <LoadingAnimation />

      <Navbar
        onSearchOpen={() => setSearchOpen(true)}
        onCartOpen={() => setCartOpen(true)}
        onMenuOpen={() => setMenuOpen(true)}
        cartCount={2}
      />

      <main>
        <ScrollVideoSection />
        <Hero />
        <Heritage />
        <FeaturedCollections />
        <BestSellers />
        <WeddingEditorial />
        <NewArrivals />
        <Testimonials />
        <WhyChooseUs />
        <InstagramGallery />
        <Newsletter />
      </main>

      <Footer />

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <MobileNav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
