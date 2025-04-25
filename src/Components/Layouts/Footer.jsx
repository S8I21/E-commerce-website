import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 text-center text-sm">
      &copy; {new Date().getFullYear()} Zidio. All rights reserved.
    </footer>
  );
};

export default Footer;
