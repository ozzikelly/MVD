import React from 'react';

const CategoryCard = ({ name, img, onClick }) => (
  <div onClick={onClick} className="flex-shrink-0 group cursor-pointer">
    <div className="relative w-40 h-40 rounded-2xl overflow-hidden border border-white/10 group-hover:border-[#FFD700]/50 transition-all">
      <img 
        src={img} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-3 left-0 right-0 text-center">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-200 group-hover:text-[#FFD700] transition-colors">
          {name}
        </span>
      </div>
    </div>
  </div>
);

export default CategoryCard;