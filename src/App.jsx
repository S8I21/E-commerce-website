import React from 'react';
import Navbar from './Components/Layouts/Navbar';
import HeroSection from './Components/Layouts/Hero';
import Categories from './Components/Layouts/Categories';
import PromoBanner from './Components/Layouts/Promobanner';
import FeaturedProducts from './Components/Layouts/Featured';
import Footer from './Components/Layouts/Footer';
import { motion } from 'framer-motion';
import Contact from './Components/Layouts/Contact';


const App = () => {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* ✅ Animated Cosmic Background using Local Image */}
      <motion.div
        className="fixed inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/Cosmic.jpg')`, // This reads from public/cosmic-bg.jpg
        }}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.02, 1], y: [0, -10, 0] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-10 bg-opacity-80 backdrop-blur-sm scroll-smooth">
  <Navbar />

  <section id="home">
    <HeroSection />
  </section>

  <section id="categories">
    <Categories />
  </section>

  <section id="promo">
    <PromoBanner />
  </section>

  <section id="shop">
    <FeaturedProducts />
  </section>

  <section id="Contact">
    <Contact/>
  </section>
    <Footer />
</div>

    </div>
  );
};

export default App;
