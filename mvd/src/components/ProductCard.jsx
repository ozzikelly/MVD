import React from 'react';
import { ShoppingBag, AlertCircle } from 'lucide-react';

// Use default values in the destructuring to prevent "undefined" errors
const ProductCard = ({ 
  name = "Premium Item", 
  price = 0, 
  discount = "New", 
  img = "" 
}) => {
  
  // Internal check: If there's no name or price, something is wrong with the data source
  if (!name && !price) {
    return (
      <div className="h-64 bg-red-900/10 border border-dashed border-red-500/30 rounded-2xl flex items-center justify-center flex-col p-4">
        <AlertCircle className="text-red-500 mb-2" />
        <span className="text-[10px] text-red-200 uppercase">Data Resolution Error</span>
      </div>
    );
  }

  return (
    <div className="group bg-[#111] border border-white/5 rounded-2xl overflow-hidden hover:border-[#FFD700]/30 transition-all duration-500">
      <div className="relative h-64 overflow-hidden bg-[#1a1a1a]">
        {img ? (
          <img 
            src={img} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            alt={name}
            onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=Lumina+Luxury"; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900 text-gray-700">No Image</div>
        )}
        
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-[#FFD700] border border-[#FFD700]/20">
          {discount}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-medium text-gray-200 group-hover:text-[#FFD700] transition-colors truncate">
          {name}
        </h3>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-white">
            ${typeof price === 'number' ? price.toLocaleString() : price}
          </span>
          <button className="p-2 rounded-lg bg-white/5 hover:bg-gradient-to-br hover:from-[#FFD700] hover:to-[#FFAA00] hover:text-black transition-all active:scale-90">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;