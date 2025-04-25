import React from 'react';
import { FaPhone, FaEnvelope, FaInstagram, FaXTwitter } from 'react-icons/fa6';

const Contact = () => {
  return (
    <section className="py-16 px-6 bg-black bg-opacity-90 text-white" id="contact">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Contact Us</h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-lg">
          <div className="flex items-center gap-3">
            <FaPhone className="text-red-500" />
            <span>+91 9999999999</span>
          </div>

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-red-500" />
            <span>support@cosimcexplore.com</span>
          </div>

          <div className="flex items-center gap-3">
            <FaInstagram className="text-red-500" />
            <span>@cosmicexplore.in</span>
          </div>

          <div className="flex items-center gap-3">
            <FaXTwitter className="text-red-500" />
            <span>@cosmicexplore</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
