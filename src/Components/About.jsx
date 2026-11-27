

import React from 'react'

const About = () => {
  return (
    <div>
          <h1 class="text-3xl font-bold text-center mb-6">
    Popular Categories
  </h1>

  <div class="flex flex-wrap justify-center gap-4">

    <div class="bg-pink-100 p-4 text-center">
     <img className='w-40 h-28 object-contain' src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300" alt="" />
      <h3>Sneakers</h3>
      <p>View All →</p>
    </div>

    <div class="bg-blue-100 p-4 text-center">
    <img className='w-40 h-28 object-contain' src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" alt="" />
      <h3>Sports Shoes</h3>
      <p>View All →</p>
    </div>

    <div class="bg-orange-100 p-4 text-center">
     <img className='w-40 h-28 objecnt-contai' src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300" alt="" />
      <h3>Casual Shoes</h3>
      <p>View All →</p>
    </div>

    <div class="bg-purple-100 p-4 text-center">
      <img className='w-40 h-28 object-contain' src="https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300" alt="" />
      <h3>Formal Shoes</h3>
      <p>View All →</p>
    </div>

    <div class="bg-green-100 p-4 text-center">
      <img className='w-40 h-28 object-contain' src="https://images.unsplash.com/photo-1603487742131-4160ec999306?w=300" alt="" />
      <h3>Sandals</h3>
      <p>View All →</p>
    </div>

  </div>

  <h1 class="text-3xl font-bold text-center mt-10 mb-6">
    Our Featured Shoes
  </h1>

  <div class="flex flex-wrap justify-center gap-5">

    <div class="relative border p-3 w-64">
      <span class="absolute right-3 top-3 bg-red-500 text-white p-1">
        New
      </span>
      
      <img className='w-full h-32 object-contain' src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" alt="" />
      <h3 class="font-bold mt-3">Nike Air Force 1</h3>
      <p>Sneakers</p>
      <p class="text-yellow-500">★ 4.5</p>
      <p class="text-red-600 font-bold mt-2">$120.00</p>
      <button class="bg-red-500 text-white p-2 mt-2">
        Add to Cart
      </button>
    </div>

    <div class="relative border p-3 w-64">
      <span class="absolute right-3 top-3 bg-red-500 text-white p-1">
        Sale
      </span>
      <img className='w-full h-32 object-contain' src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300" alt="" />
      <h3 class="font-bold mt-3">Adidas Ultraboost</h3>
      <p>Sports Shoes</p>
      <p class="text-yellow-500">★ 4.7</p>
      <p class="text-red-600 font-bold mt-2">$150.00</p>
      <button class="bg-red-500 text-white p-2 mt-2">
        Add to Cart
      </button>
    </div>

    <div class="relative border p-3 w-64">
      <span class="absolute right-3 top-3 bg-red-500 text-white p-1">
        New
      </span>
      <img className='w-full h-32 object-contain' src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300" alt="" />
      <h3 class="font-bold mt-3">Casual Shoes</h3>
      <p>Casual</p>
      <p class="text-yellow-500">★ 4.6</p>
      <p class="text-red-600 font-bold mt-2">$75.00</p>
      <button class="bg-red-500 text-white p-2 mt-2">
        Add to Cart
      </button>
    </div>

    <div class="relative border p-3 w-64">
      <span class="absolute right-3 top-3 bg-red-500 text-white p-1">
        New
      </span>
     <img className='w-full h-32 object-contain' src="https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300" alt="" />
      <h3 class="font-bold mt-3">Formal Shoes</h3>
      <p>Formal</p>
      <p class="text-yellow-500">★ 4.4</p>
      <p class="text-red-600 font-bold mt-2">$110.00</p>
      <button class="bg-red-500 text-white p-2 mt-2">
        Add to Cart
      </button>
    </div>

  </div>
      
    </div>
  )
}

export default About
