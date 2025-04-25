import React, { useState } from 'react';

const categoryData = {
  Marvel: [
    { name: 'Iron Man Tee', image: '/images/marvel1.jpg' },
    { name: 'Spidey Tee', image: '/images/marvel2.png' },
    { name: 'Thor Tee', image: '/images/marvel3.jpg' },
    { name: 'Loki Tee', image: '/images/marvel4.jpg' },
    { name: 'Hulk Tee', image: '/images/marvel5.jpg' },
    { name: 'Cap Tee', image: '/images/marvel6.jpg' },
  ],
  DC: [
    { name: 'Batman Tee', image: '/images/dc1.jpg' },
    { name: 'Superman Tee', image: '/images/dc2.jpg' },
    { name: 'Flash Tee', image: '/images/dc3.jpg' },
    { name: 'Shazam', image: '/images/dc4.jpg' },
    { name: 'Aquaman Tee', image: '/images/dc5.jpg' },
    { name: 'Green Lantern Tee', image: '/images/dc6.jpg' },
  ],
  Anime: [
    { name: 'Naruto Tee', image: '/images/anime1.jpg' },
    { name: 'Goku Tee', image: '/images/anime2.jpg' },
    { name: 'Sasuke Tee', image: '/images/anime3.jpg' },
    { name: 'Luffy Tee', image: '/images/anime4.jpg' },
    { name: 'Zoro Tee', image: '/images/anime5.jpg' },
    { name: 'Deku Tee', image: '/images/anime6.jpg' },
  ],
  'Street Style': [
    { name: 'Urban Camo Tee', image: '/images/street1.jpg' },
    { name: 'Graffiti Tee', image: '/images/street2.jpg' },
    { name: 'Oversized Grunge Tee', image: '/images/street3.jpg' },
    { name: 'Neon Streets Tee', image: '/images/street4.jpg' },
    { name: 'Skater Core Tee', image: '/images/street5.jpg' },
    { name: 'Hip Hop Flow Tee', image: '/images/street6.jpg' },
  ]
 
};

const Categories = () => {
  const [activeTab, setActiveTab] = useState('Marvel');

  return (
    <section className="py-16 px-6" id="categories">
      <h2 className="text-3xl font-bold text-center mb-8">Shop by Universe</h2>

      {/* Tabs */}
      <div className="flex justify-center gap-6 mb-10">
        {Object.keys(categoryData).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              activeTab === tab ? 'bg-red-600' : 'bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {categoryData[activeTab].map((item, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <img src={item.image} alt={item.name} className="w-full h-64 object-cover rounded" />
            <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
