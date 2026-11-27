import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav class="flex justify-between items-center m-4 p-4 ">

  <h1 class="text-xl font-bold">
    Shoe<span class="text-red-700">Style</span>
  </h1>

  <div class="flex gap-6">
    <h1>Home</h1>
    <h1>Shop</h1>
    <h1>Categories</h1>
    <h1>About</h1>
    <h1>Contact</h1>
  </div>

  <div class="flex gap-4">
    <h1>⌕</h1>
    <h1>🛒</h1>
    <h1>♙</h1>
  </div>

</nav>

      
    </div>
  )
}

export default Navbar
