import React from 'react';

const products = [
  {
    name: 'Iron Man Comic Tee',
    price: '₹799',
    image: 'https://images-cdn.ubuy.co.in/67d6b304f7915642593d010a-marvel-avengers-endgame-iron-man.jpg',
  },
  {
    name: 'Uchiha Clan Shirt',
    price: '₹749',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX21Th_C6vQMKm1t5xGVDgA7YbCAKEmytcGQ&s',
  },
  {
    name: 'Spidey Street Style',
    price: '₹699',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGvcCvrtgMoZ6VfztOSEE7bqWLPRZkMYSB_w&s',
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-12 bg-gray-900 text-white px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Tees</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div key={product.name} className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-80 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-red-400 mt-2 font-bold">{product.price}</p>
              <button className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
