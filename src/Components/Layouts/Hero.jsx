import React from 'react';
import { motion } from 'framer-motion'; // Optional but smooth animation

const HeroSection = () => {
  return (
    <div
      className="h-[90vh] w-full bg-cover bg-center flex items-center justify-center text-white px-4"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1580820297762-7fe2e395ddd1?auto=format&fit=crop&w=1400&q=80')`,
        perspective: '1000px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 50, rotateY: -10 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center max-w-2xl transform-gpu"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-orange drop-shadow-[0_5px_10px_rgba(255,255,255,0.3)]">
          <span className="inline-block transform rotateX-6 rotateY-3">
            Explore the Cosmos of Style
          </span>
        </h1>
        <p className="text-lg md:text-xl mb-6 text-gray-200 drop-shadow-md backdrop-blur-sm">
          Discover your unique space in fashion. Trendy. Timeless. Truly cosmic.
        </p>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(255,0,128,0.5)]"
        >
          Shop Now
        </motion.button>
      </motion.div>
    </div>
  );
};

export default HeroSection;
