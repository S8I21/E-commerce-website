import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion } from 'framer-motion';

const Layout = () => {
  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Cosmic Background */}
      <motion.div
        className="fixed inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/cosmic-bg.jpg')`,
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
      <div className="relative z-10 bg-black bg-opacity-80 backdrop-blur-sm">
        <Navbar />
        <main className="pt-20 px-4">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
