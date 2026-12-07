import React from 'react'

function Card({username,btntext}) {
   
  return (
    <div class="max-w-sm bg-inherit border-gray-200 rounded-xl shadow-lg overflow-hidden">

  <img
    src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
    class="w-full h-48 object-cover"
    alt="Card Image"
  />

  <div class="p-5">

    <h2 class="text-2xl font-bold text-white-800 mb-2">
      {username}
    </h2>

    <p class="text-white-600 mb-5">
      Card with Tailwind CSS.
    </p>

    <div class="flex gap-3">

      <button class="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
       {btntext}
      </button>

    </div>
  </div>
</div>
  )
}

export default Card