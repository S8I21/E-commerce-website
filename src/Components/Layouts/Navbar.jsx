import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-gray-950 text-white shadow-md sticky top-0 z-50">
      {/* Logo (optional) — you can keep it empty or insert a logo */}
      <div className="text-xl font-bold text-red-500"> {/* Logo Removed as per request */} </div>

      {/* Navigation Links */}
      <nav className="hidden md:flex gap-8 text-lg">
        <a href="#home" className="hover:text-red-400">Home</a>
        <a href="#shop" className="hover:text-red-400">Shop</a>
        <a href="#categories" className="hover:text-red-400">Categories</a>
        <a href="#promo" className="hover:text-red-400">Offers</a>
        <a href="#contact" className="hover:text-red-400">Contact</a>
      </nav>

    </header>
  );
};

export default Navbar;
