import React from 'react'

function Card({ image, title, subtitle }) {
  return (
   <div className="relative rounded-xl overflow-hidden shadow-md group border border-gray-300 bg-white">
      {/* Image */}
      <img src={image} alt={title} className="w-full h-[180px] object-cover pt-1" />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      {/* Hover Actions */}
      {/* <div className="absolute inset-0 bg-black/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
        <div className="p-4 w-full flex justify-around">
          <button className="text-white hover:text-blue-400"><Eye size={24} /></button>
          <button className="text-white hover:text-yellow-400"><Edit size={24} /></button>
          <button className="text-white hover:text-red-400"><Trash size={24} /></button>
        </div>
      </div> */}
    </div>
  )
}

export default Card
